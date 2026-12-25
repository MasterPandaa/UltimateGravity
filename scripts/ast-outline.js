#!/usr/bin/env node
/**
 * AST Outline Extractor & Cross-File Ranked Repo-Map
 * (Zed-Inspired Structural Outline + Aider-Inspired Ranked Repo-Map)
 *
 * Extracts structural signatures (classes, functions, interfaces, types, exports)
 * from single large files or builds a cross-file reference-ranked repository map
 * within a token budget using pure Node.js (zero dependencies).
 *
 * Usage:
 *   node C:\Users\Luthfi\.gemini\scripts\ast-outline.js <file-path>
 *   node C:\Users\Luthfi\.gemini\scripts\ast-outline.js --repo-map <dir> [--budget 1500]
 */

const fs = require('fs');
const path = require('path');

const REPO_MAP_EXTS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.py', '.go', '.rs']);
const SKIP_DIRS = new Set([
  'node_modules', '.git', 'dist', 'build', '.next', '__pycache__',
  'target', '.venv', 'venv', 'coverage', '.antigravity', 'vendor',
]);
const GENERIC_IDS = new Set([
  'get', 'set', 'run', 'init', 'main', 'data', 'test', 'item', 'type', 'name',
  'value', 'index', 'error', 'result', 'config', 'utils', 'default', 'export',
  'return', 'async', 'const', 'function', 'class',
]);
const MAX_FILE_BYTES = 512 * 1024;

function extractSymbols(content, ext) {
  const lines = content.split(/\r?\n/);
  const results = [];

  const controlKeywords = new Set(['if', 'for', 'while', 'switch', 'catch', 'finally', 'with', 'return']);
  const tsJsPatterns = [
    { type: 'class', nameIdx: 3, regex: /^\s*(export\s+)?(abstract\s+)?class\s+([A-Za-z0-9_$]+)/ },
    { type: 'interface', nameIdx: 2, regex: /^\s*(export\s+)?interface\s+([A-Za-z0-9_$]+)/ },
    { type: 'type', nameIdx: 2, regex: /^\s*(export\s+)?type\s+([A-Za-z0-9_$]+)\s*=/ },
    { type: 'enum', nameIdx: 2, regex: /^\s*(export\s+)?enum\s+([A-Za-z0-9_$]+)/ },
    { type: 'function', nameIdx: 3, regex: /^\s*(export\s+)?(async\s+)?function\s+([A-Za-z0-9_$]+)/ },
    { type: 'arrow-const', nameIdx: 2, regex: /^\s*(export\s+)?const\s+([A-Za-z0-9_$]+)\s*=\s*(async\s*)?\([^)]*\)\s*(=>|:)/ },
    {
      type: 'method',
      nameIdx: 2,
      regex: /^\s*(public|private|protected|static|async|\*)*\s*([A-Za-z0-9_$]+)\s*\([^)]*\)\s*(:\s*[^;{]+)?\s*\{/,
      validate: (match) => {
        const id = match[2];
        return id && !controlKeywords.has(id);
      },
    },
  ];

  const pyPatterns = [
    { type: 'class', nameIdx: 2, regex: /^(\s*)class\s+([A-Za-z0-9_]+)(\([^)]*\))?:/ },
    { type: 'def', nameIdx: 3, regex: /^(\s*)(async\s+)?def\s+([A-Za-z0-9_]+)\s*\([^)]*\)(\s*->\s*[^:]+)?:/ },
    { type: 'decorator', nameIdx: 2, regex: /^(\s*)@([A-Za-z0-9_.]+)/ },
  ];

  const goRustPatterns = [
    { type: 'go-type', nameIdx: 1, regex: /^\s*type\s+([A-Za-z0-9_]+)\s+(struct|interface)/ },
    { type: 'go-func', nameIdx: 2, regex: /^\s*func\s+(\([^)]+\)\s+)?([A-Za-z0-9_]+)\s*\([^)]*\)/ },
    { type: 'rust-struct', nameIdx: 3, regex: /^\s*(pub\s+)?(struct|enum|trait)\s+([A-Za-z0-9_]+)/ },
    { type: 'rust-impl', nameIdx: 2, regex: /^\s*impl(\s*<[^>]+>)?\s+([A-Za-z0-9_]+)/ },
    { type: 'rust-fn', nameIdx: 3, regex: /^\s*(pub\s+)?(async\s+)?fn\s+([A-Za-z0-9_]+)/ },
  ];

  let activePatterns = tsJsPatterns;
  if (ext === '.py') {
    activePatterns = pyPatterns;
  } else if (ext === '.go' || ext === '.rs') {
    activePatterns = goRustPatterns;
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('#') || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
      continue;
    }

    for (const p of activePatterns) {
      const match = line.match(p.regex);
      if (match) {
        if (p.validate && !p.validate(match)) {
          continue;
        }
        let displayLine = trimmed;
        if (displayLine.length > 100) {
          displayLine = displayLine.slice(0, 97) + '...';
        }
        displayLine = displayLine.replace(/\s*\{?\s*$/, '');
        const rawName = match[p.nameIdx] || '';
        const name = rawName.split('.').pop();
        results.push({ lineNum: i + 1, text: displayLine, name, type: p.type });
        break;
      }
    }
  }

  return { results, totalLines: lines.length };
}

function getOutline(filePath) {
  if (!fs.existsSync(filePath)) {
    console.error(`[ERROR] File not found: ${filePath}`);
    process.exit(1);
  }

  const stat = fs.statSync(filePath);
  if (!stat.isFile()) {
    console.error(`[ERROR] Target is not a file: ${filePath}`);
    process.exit(1);
  }

  const ext = path.extname(filePath).toLowerCase();
  const content = fs.readFileSync(filePath, 'utf-8');
  const { results, totalLines } = extractSymbols(content, ext);

  console.log(`\n📄 [AST OUTLINE] ${path.resolve(filePath)}`);
  console.log(`📊 Total Lines: ${totalLines} | Size: ${(stat.size / 1024).toFixed(1)} KB`);
  console.log(`----------------------------------------------------------------------`);

  if (results.length === 0) {
    console.log(`[INFO] No top-level structural signatures detected. File may be declarative or data-only.`);
  } else {
    results.forEach(r => {
      const lineStr = String(r.lineNum).padStart(5, ' ');
      console.log(`L${lineStr} | ${r.text}`);
    });
  }

  console.log(`----------------------------------------------------------------------`);
  console.log(`💡 Found ${results.length} structural symbols. Use \`read_file\` with StartLine/EndLine for targeted inspection.\n`);
}

function collectSourceFiles(dir, acc) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch (e) {
    return;
  }
  for (const ent of entries) {
    if (SKIP_DIRS.has(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      collectSourceFiles(full, acc);
    } else if (ent.isFile() && REPO_MAP_EXTS.has(path.extname(ent.name).toLowerCase())) {
      try {
        const st = fs.statSync(full);
        if (st.size <= MAX_FILE_BYTES) {
          acc.push(full);
        }
      } catch (e) {}
    }
  }
}

function generateRepoMap(targetDir, budgetTokens) {
  const rootDir = path.resolve(targetDir);
  if (!fs.existsSync(rootDir) || !fs.statSync(rootDir).isDirectory()) {
    console.error(`[ERROR] Directory not found: ${targetDir}`);
    process.exit(1);
  }

  const files = [];
  collectSourceFiles(rootDir, files);
  const idRegex = /[A-Za-z_][A-Za-z0-9_$]{2,}/g;
  const identifierFileCounts = new Map();
  const fileRecords = [];

  for (const fullPath of files) {
    let content;
    try {
      content = fs.readFileSync(fullPath, 'utf-8');
    } catch (e) {
      continue;
    }
    const ext = path.extname(fullPath).toLowerCase();
    const { results } = extractSymbols(content, ext);
    if (results.length === 0) continue;

    const tokens = new Set();
    let m;
    idRegex.lastIndex = 0;
    while ((m = idRegex.exec(content)) !== null) {
      const tok = m[0];
      if (!GENERIC_IDS.has(tok) && !tokens.has(tok)) {
        tokens.add(tok);
        identifierFileCounts.set(tok, (identifierFileCounts.get(tok) || 0) + 1);
      }
    }

    const relPath = path.relative(rootDir, fullPath).replace(/\\/g, '/');
    fileRecords.push({ relPath, results, tokens });
  }

  for (const rec of fileRecords) {
    let fileRefs = 0;
    const seenNames = new Set();
    for (const sym of rec.results) {
      let refs = 0;
      if (sym.name && sym.name.length >= 3 && !GENERIC_IDS.has(sym.name)) {
        const totalFilesWithToken = identifierFileCounts.get(sym.name) || 0;
        const inSelf = rec.tokens.has(sym.name) ? 1 : 0;
        refs = Math.max(0, totalFilesWithToken - inSelf);
        if (!seenNames.has(sym.name)) {
          fileRefs += refs;
          seenNames.add(sym.name);
        }
      }
      sym.refs = refs;
    }
    rec.crossRefs = fileRefs;
    rec.results.sort((a, b) => (b.refs - a.refs) || (a.lineNum - b.lineNum));
  }

  fileRecords.sort((a, b) => (b.crossRefs - a.crossRefs) || (b.results.length - a.results.length) || a.relPath.localeCompare(b.relPath));

  const charBudget = Math.max(200, budgetTokens * 4);
  const header = `🗺️ [REPO MAP] ${rootDir} (budget: ~${budgetTokens} tokens)\n----------------------------------------------------------------------`;
  const linesOut = [header];
  let usedChars = header.length + 1;
  let includedFiles = 0;

  for (const rec of fileRecords) {
    const fileHeader = `${rec.relPath} (cross-refs: ${rec.crossRefs})`;
    const blockLines = [fileHeader];
    for (const sym of rec.results) {
      blockLines.push(`  L${String(sym.lineNum).padStart(4, ' ')} | ${sym.text}`);
    }

    const minFileBytes = fileHeader.length + 1 + (blockLines[1] ? blockLines[1].length + 1 : 0);
    if (usedChars + minFileBytes > charBudget) {
      if (includedFiles === 0) {
        linesOut.push(fileHeader);
        includedFiles++;
      }
      break;
    }

    linesOut.push(fileHeader);
    usedChars += fileHeader.length + 1;
    includedFiles++;

    for (let i = 1; i < blockLines.length; i++) {
      const symLine = blockLines[i];
      if (usedChars + symLine.length + 1 > charBudget) break;
      linesOut.push(symLine);
      usedChars += symLine.length + 1;
    }
  }

  const footer = `----------------------------------------------------------------------\n📊 Included ${includedFiles}/${fileRecords.length} symbol files (scanned ${files.length} files, ~${Math.ceil(usedChars / 4)} tokens).`;
  linesOut.push(footer);
  console.log(linesOut.join('\n'));
}

const args = process.argv.slice(2);
if (args.length === 0) {
  console.log(`Usage:\n  node C:\\Users\\Luthfi\\.gemini\\scripts\\ast-outline.js <file-path>\n  node C:\\Users\\Luthfi\\.gemini\\scripts\\ast-outline.js --repo-map <dir> [--budget 1500]`);
  process.exit(1);
}

if (args[0] === '--repo-map') {
  const dirArg = args[1] || process.cwd();
  let budget = 1500;
  const bIdx = args.indexOf('--budget');
  if (bIdx !== -1 && args[bIdx + 1]) {
    const parsed = parseInt(args[bIdx + 1], 10);
    if (!Number.isNaN(parsed) && parsed > 0) budget = parsed;
  }
  generateRepoMap(dirArg, budget);
} else {
  getOutline(args[0]);
}
