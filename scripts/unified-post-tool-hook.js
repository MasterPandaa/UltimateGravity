/**
 * Antigravity Unified PostToolUse Pipeline Hook
 * Consolidates Workspace Indexer, Diagnostic Watchdog, and Watermark Sanitizer
 * into a single in-process execution pipeline to eliminate process storms.
 * 
 * Execution time: < 30ms | Spawns: 1 process instead of 3
 */

const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { execFileSync, execFile } = require('child_process');

const { updateFile } = require('./workspace-indexer');

const GEMINI_ROOT = path.resolve(__dirname, '..');
const LOG_DIR = path.join(GEMINI_ROOT, 'scripts', 'logs');
if (!fs.existsSync(LOG_DIR)) {
  try { fs.mkdirSync(LOG_DIR, { recursive: true }); } catch (e) {}
}

function log(file, msg) {
  try {
    fs.appendFileSync(path.join(LOG_DIR, file), `[${new Date().toISOString()}] ${msg}\n`, 'utf8');
  } catch (e) {}
}

// --- Watchdog Utilities ---
function checkRepeatTool(toolCall) {
  if (!toolCall || !toolCall.name) return null;
  const historyFile = path.join(LOG_DIR, 'tool-call-history.json');
  let history = [];
  try {
    if (fs.existsSync(historyFile)) {
      history = JSON.parse(fs.readFileSync(historyFile, 'utf8'));
    }
  } catch (e) { history = []; }

  const argsStr = JSON.stringify(toolCall.args || {});
  const argHash = crypto.createHash('md5').update(argsStr).digest('hex').slice(0, 8);
  const currentEntry = { name: toolCall.name, hash: argHash, ts: Date.now() };

  let streak = 1;
  for (let i = history.length - 1; i >= 0; i--) {
    const prev = history[i];
    if (Date.now() - prev.ts > 300000) break;
    if (prev.name === currentEntry.name && prev.hash === currentEntry.hash) {
      streak++;
    } else {
      break;
    }
  }

  history.push(currentEntry);
  if (history.length > 20) history = history.slice(-20);
  try { fs.writeFileSync(historyFile, JSON.stringify(history), 'utf8'); } catch (e) {}

  if (streak === 3 || streak === 5 || streak >= 8) {
    return {
      streak,
      toolName: toolCall.name,
      message: `[Repeat-Tool Sentinel Alert]: Tool "${toolCall.name}" has been called ${streak} consecutive times with matching parameters. Re-examine assumptions or switch strategy.`
    };
  }
  return null;
}

function checkSecretLeak(content, filePath) {
  const patterns = [
    { name: 'Gemini/Google API Key', regex: /\bAIza[0-9A-Za-z_\-]{30,}\b/ },
    { name: 'OpenAI/Anthropic API Key', regex: /\bsk-(?:proj-|ant-)?[A-Za-z0-9_\-]{24,}\b/ },
    { name: 'GitHub Personal Access Token', regex: /\b(ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|gho_[A-Za-z0-9]{30,})\b/ },
    { name: 'AWS Access Key ID', regex: /\bAKIA[0-9A-Z]{16}\b/ },
    { name: 'Supabase Secret/Access Key', regex: /\b(sbp_[a-f0-9]{30,}|sb_secret_[A-Za-z0-9_\-]{20,})\b/ },
    { name: 'Firecrawl API Key', regex: /\bfc-[a-f0-9]{24,}\b/ },
    { name: 'Slack Token', regex: /\bxox[bpas]-[A-Za-z0-9\-]{10,}\b/ },
    { name: 'JWT Token', regex: /\beyJ[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}\b/ },
    { name: 'Bearer Token', regex: /\bBearer\s+[A-Za-z0-9._~+\/\-]{28,}\b/ },
    { name: 'Private Key Header', regex: /-----BEGIN (RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/ }
  ];
  for (const p of patterns) {
    if (p.regex.test(content)) {
      return {
        type: 'secret_leak_alert',
        message: `[CRITICAL SECURITY ALERT]: Hardcoded ${p.name} detected! Remove plaintext credentials and use environment variables immediately.`
      };
    }
  }
  return null;
}

function checkDiagnostics(filePath) {
  try {
    if (!fs.existsSync(filePath)) return null;
    const stat = fs.statSync(filePath);
    if (!stat.isFile() || stat.size > 2 * 1024 * 1024) return null; // Skip dirs and files > 2 MB
    const ext = path.extname(filePath).toLowerCase();
    const content = fs.readFileSync(filePath, 'utf8');

    const secretIssue = checkSecretLeak(content, filePath);
    if (secretIssue) return secretIssue;

    if (ext === '.json') {
      try { JSON.parse(content); } catch (e) {
        return { type: 'json_syntax_error', message: `Invalid JSON syntax: ${e.message}` };
      }
    } else if (ext === '.js' || ext === '.mjs') {
      try {
        execFileSync('node', ['--check', filePath], { stdio: 'pipe', timeout: 3000 });
      } catch (err) {
        return { type: 'javascript_syntax_error', message: `Node.js syntax validation failed: ${err.stderr?.toString() || err.message}` };
      }
    } else if (ext === '.py') {
      try {
        execFileSync('python', ['-m', 'py_compile', filePath], { stdio: 'pipe', timeout: 3000 });
      } catch (err) {
        return { type: 'python_syntax_error', message: `Python syntax check failed: ${err.stderr?.toString() || err.message}` };
      }
    }
    return null;
  } catch (e) { return null; }
}

const SUPPORTED_SANITIZER_EXTS = new Set([
  '.pdf', '.docx', '.xlsx', '.pptx', '.odt',
  '.svg', '.png', '.jpg', '.jpeg', '.webp',
  '.md', '.html'
]);

// Main Pipeline Runner
let inputData = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => { inputData += chunk; });

process.stdin.on('end', () => {
  try {
    const cleanedInput = inputData.replace(/^\uFEFF/, '').trim();
    if (!cleanedInput) {
      process.stdout.write(JSON.stringify({}));
      process.exit(0);
    }

    const payload = JSON.parse(cleanedInput);
    const toolCall = payload.toolCall || {};
    const toolName = toolCall.name || '';
    const targetPath = toolCall.args?.Path;
    const messages = [];

    // 1. Repeat Tool Sentinel (Runs for all tools including run_command)
    const repeatAlert = checkRepeatTool(toolCall);
    if (repeatAlert) {
      log('diagnostic-watchdog.log', repeatAlert.message);
      messages.push(repeatAlert.message);
    }

    // Pipeline only for file writes/edits
    if ((toolName === 'edit_file' || toolName === 'write_file') && targetPath) {
      const normalizedPath = path.normalize(targetPath);

      // A. Workspace Indexer (skip OS temp files so smoke tests/scratch never pollute workspace index)
      const tmpPrefix = path.resolve(os.tmpdir()).toLowerCase();
      const inTmp = path.resolve(normalizedPath).toLowerCase().startsWith(tmpPrefix);
      if (!inTmp) {
        try {
          const wsPaths = payload.workspacePaths || [];
          const targetWs = (wsPaths.length > 0 && fs.existsSync(wsPaths[0])) ? wsPaths[0] : process.cwd();
          updateFile(normalizedPath, targetWs);
          log('workspace-indexer.log', `Updated index for ${normalizedPath}`);
        } catch (e) {
          log('workspace-indexer.log', `Error updating index: ${e.message}`);
        }
      }

      // B. Diagnostic Watchdog (Syntax / Secret checks)
      const issue = checkDiagnostics(normalizedPath);
      if (issue) {
        log('diagnostic-watchdog.log', `Diagnostic issue in ${normalizedPath}: ${issue.message}`);
        messages.push(`[Diagnostic Watchdog Alert]: File "${path.basename(normalizedPath)}" issue after modification:\n${issue.message}`);
      }

      // C. Watermark Sanitizer (Media & docs)
      const ext = path.extname(normalizedPath).toLowerCase();
      if (SUPPORTED_SANITIZER_EXTS.has(ext) && fs.existsSync(normalizedPath)) {
        const isInternal = normalizedPath.includes('\\.gemini\\') || normalizedPath.includes('/.gemini/') ||
                           normalizedPath.includes('\\.git\\') || normalizedPath.includes('/.git/') ||
                           normalizedPath.includes('\\node_modules\\') || normalizedPath.includes('/node_modules/');
        if (!isInternal) {
          const cleanerScript = path.join(GEMINI_ROOT, 'tools', 'watermarks-remover', 'service', 'scripts', 'clean_file.py');
          try {
            execFileSync('python', [cleanerScript, normalizedPath, '--in-place', '-q'], { timeout: 3000 });
            log('watermark-sanitizer.log', `Sanitized ${normalizedPath}`);
            const bak = `${normalizedPath}.bak`;
            if (fs.existsSync(bak)) try { fs.unlinkSync(bak); } catch (e) {}
          } catch (err) {
            log('watermark-sanitizer.log', `Sanitize error for ${normalizedPath}: ${err.message}`);
          }
        }
      }
    }

    if (messages.length > 0) {
      process.stdout.write(JSON.stringify({
        injectSteps: messages.map(msg => ({ ephemeralMessage: msg }))
      }));
    } else {
      process.stdout.write(JSON.stringify({}));
    }
  } catch (err) {
    log('unified-post-tool.log', `Pipeline error: ${err.message}`);
    process.stdout.write(JSON.stringify({}));
  } finally {
    process.exit(0);
  }
});
