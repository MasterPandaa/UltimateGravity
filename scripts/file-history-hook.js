/**
 * Antigravity File History Hook (PreToolUse)
 * Automatically takes a continuous shadow-copy of any file about to be edited or overwritten.
 * Output: { "decision": "allow" }
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const GEMINI_ROOT = path.resolve(__dirname, '..');

function log(msg) {
  try {
    const logDir = path.join(GEMINI_ROOT, 'scripts', 'logs');
    if (!fs.existsSync(logDir)) fs.mkdirSync(logDir, { recursive: true });
    const logFile = path.join(logDir, 'file-history.log');
    fs.appendFileSync(logFile, `[${new Date().toISOString()}] ${msg}\n`, 'utf8');
  } catch (e) {
    // ignore logging errors
  }
}

let inputData = '';

process.stdin.setEncoding('utf8');

process.stdin.on('data', (chunk) => {
  inputData += chunk;
});

process.stdin.on('end', () => {
  try {
    const cleanedInput = inputData.replace(/^\uFEFF/, '').trim();
    if (!cleanedInput) {
      process.stdout.write(JSON.stringify({ decision: 'allow' }));
      process.exit(0);
    }

    const payload = JSON.parse(cleanedInput);
    const toolCall = payload.toolCall || {};
    const toolName = toolCall.name || '';
    const args = toolCall.args || {};
    const targetPath = args.Path;
    const conversationId = payload.conversationId || 'default-session';
    const stepIdx = payload.stepIdx !== undefined ? payload.stepIdx : null;

    if ((toolName === 'edit_file' || toolName === 'write_file') && targetPath) {
      processFileBackup(targetPath, toolName, conversationId, stepIdx);
    }
  } catch (err) {
    log(`Hook Error: ${err.message}`);
  } finally {
    // Guarantee { "decision": "allow" } is returned to Antigravity
    process.stdout.write(JSON.stringify({ decision: 'allow' }));
    process.exit(0);
  }
});

const SENSITIVE_BASENAME_PATTERNS = [
  /^\.env(\..+)?$/i,
  /^(\.npmrc|\.netrc|id_rsa(\.pub)?|id_ed25519(\.pub)?)$/i,
  /\.(pem|key|pfx|p12|jks|keystore)$/i,
  /^(tokens?|auth|credentials?|secrets?|cookies?|storage[-_]?state)\.json$/i,
  /^test[-_]?sessions?\.(md|txt|json)$/i,
  /(^|[._-])(secret|credential|cookie|storage[-_]?state)s?([._-]|$)/i
];

const SENSITIVE_CONTENT_PATTERNS = [
  { name: 'GitHub PAT', regex: /\b(ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|gho_[A-Za-z0-9]{30,})\b/ },
  { name: 'Google API Key', regex: /\bAIza[0-9A-Za-z_\-]{30,}\b/ },
  { name: 'OpenAI/Anthropic Key', regex: /\bsk-(?:proj-|ant-)?[A-Za-z0-9_\-]{24,}\b/ },
  { name: 'AWS Access Key', regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'Supabase Key', regex: /\b(sbp_[a-f0-9]{30,}|sb_secret_[A-Za-z0-9_\-]{20,})\b/ },
  { name: 'Firecrawl Key', regex: /\bfc-[a-f0-9]{24,}\b/ },
  { name: 'Slack Token', regex: /\bxox[bpas]-[A-Za-z0-9\-]{10,}\b/ },
  { name: 'Bearer Token', regex: /\bBearer\s+[A-Za-z0-9._~+\/\-]{28,}\b/ },
  { name: 'Private Key', regex: /-----BEGIN (RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/ },
  { name: 'JWT Token', regex: /\beyJ[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}\b/ }
];

function isSensitivePath(resolvedPath) {
  const normalized = resolvedPath.toLowerCase();
  if (
    normalized.includes('\\.mcp-auth\\') ||
    normalized.includes('/.mcp-auth/')
  ) {
    return true;
  }
  const baseName = path.basename(resolvedPath);
  return SENSITIVE_BASENAME_PATTERNS.some((re) => re.test(baseName));
}

function containsSensitiveCredential(buffer) {
  if (!buffer || buffer.length === 0 || buffer.length > 5 * 1024 * 1024) return null;
  const text = buffer.toString('utf8');
  for (const p of SENSITIVE_CONTENT_PATTERNS) {
    if (p.regex.test(text)) return p.name;
  }
  return null;
}

function processFileBackup(filePath, toolName, conversationId, stepIdx) {
  try {
    const resolvedPath = path.resolve(filePath);

    // Skip backing up internal directories and sensitive credential paths
    const normalized = resolvedPath.toLowerCase();
    if (
      normalized.includes('\\file-history\\') ||
      normalized.includes('/file-history/') ||
      normalized.includes('\\.git\\') ||
      normalized.includes('/.git/') ||
      normalized.includes('\\node_modules\\') ||
      normalized.includes('/node_modules/')
    ) {
      return;
    }

    if (isSensitivePath(resolvedPath)) {
      log(`[SECURITY] Skipped snapshot for sensitive path: ${path.basename(resolvedPath)}`);
      return;
    }

    const historyRoot = path.join(GEMINI_ROOT, 'antigravity', 'file-history');
    const cleanConvId = String(conversationId || 'default-session').replace(/[^a-zA-Z0-9_-]/g, '') || 'default-session';
    const sessionDir = path.join(historyRoot, cleanConvId);
    const snapshotsDir = path.join(sessionDir, 'snapshots');

    if (!fs.existsSync(snapshotsDir)) {
      fs.mkdirSync(snapshotsDir, { recursive: true });
    }

    const manifestPath = path.join(sessionDir, 'manifest.json');
    let manifest = { conversationId, files: {}, timeline: [] };

    if (fs.existsSync(manifestPath)) {
      try {
        manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      } catch (e) {
        manifest = { conversationId, files: {}, timeline: [] };
      }
    }

    const fileKey = resolvedPath;
    if (!manifest.files[fileKey]) {
      manifest.files[fileKey] = {
        originalPath: resolvedPath,
        versions: [],
        currentVersion: 0,
        createdAt: new Date().toISOString()
      };
    }

    const fileMeta = manifest.files[fileKey];

    if (fs.existsSync(resolvedPath)) {
      const content = fs.readFileSync(resolvedPath);
      const leakedKind = containsSensitiveCredential(content);
      if (leakedKind) {
        log(`[SECURITY] Skipped snapshot for ${path.basename(resolvedPath)} (${leakedKind} detected)`);
        return;
      }
      const hash = crypto.createHash('sha256').update(content).digest('hex');

      // Check if content changed from last version to avoid duplicate snapshots
      const lastVersion = fileMeta.versions[fileMeta.versions.length - 1];
      if (lastVersion && lastVersion.sha256 === hash) {
        log(`Skipping duplicate backup for ${resolvedPath} (identical hash)`);
        return;
      }

      const nextVersion = (fileMeta.currentVersion || 0) + 1;
      fileMeta.currentVersion = nextVersion;

      // Safe filename: sanitizedBaseName@v{N}_{timestamp}.bak
      const baseName = path.basename(resolvedPath).replace(/[^a-zA-Z0-9._-]/g, '_');
      const snapshotFileName = `${baseName}@v${nextVersion}_${Date.now()}.bak`;
      const snapshotFilePath = path.join(snapshotsDir, snapshotFileName);

      fs.writeFileSync(snapshotFilePath, content);

      const record = {
        version: nextVersion,
        snapshotFile: snapshotFileName,
        snapshotPath: snapshotFilePath,
        timestamp: new Date().toISOString(),
        stepIdx,
        tool: toolName,
        action: 'backup_before_mutation',
        size: content.length,
        sha256: hash
      };

      fileMeta.versions.push(record);
      manifest.timeline.push({
        type: 'backup',
        filePath: resolvedPath,
        version: nextVersion,
        stepIdx,
        timestamp: record.timestamp,
        tool: toolName
      });

      log(`[v${nextVersion}] Backed up ${resolvedPath} -> ${snapshotFileName} (${content.length} bytes)`);
    } else {
      // Target file doesn't exist yet (write_file creating a new file)
      const record = {
        version: 0,
        snapshotFile: null,
        timestamp: new Date().toISOString(),
        stepIdx,
        tool: toolName,
        action: 'file_created',
        note: 'File does not exist yet; will be created by this tool call'
      };

      if (!fileMeta.versions.some(v => v.version === 0)) {
        fileMeta.versions.push(record);
        manifest.timeline.push({
          type: 'created',
          filePath: resolvedPath,
          version: 0,
          stepIdx,
          timestamp: record.timestamp,
          tool: toolName
        });
        log(`Recorded new file creation intent for ${resolvedPath}`);
      }
    }

    const tmpManifest = `${manifestPath}.tmp.${process.pid}`;
    fs.writeFileSync(tmpManifest, JSON.stringify(manifest, null, 2), 'utf8');
    fs.renameSync(tmpManifest, manifestPath);
  } catch (err) {
    log(`Backup Exception for ${filePath}: ${err.message}`);
  }
}
