#!/usr/bin/env node
/**
 * bench-runner.js - Local Autonomous Benchmark, Regression & Architectural Integrity Runner
 *
 * Enforces:
 * 1. JSONL Suites (behavioral, core-rules, skill-activation, browser-resilience, code-sequential)
 *    with strict fail-hard semantics (pass^k, duplicate-ID guard, zero silent deletion,
 *    behavioral-suite type enforcement, zero silent auto-pass on unknown/empty assertions).
 * 2. Real-Time Architectural Integrity Suite (arch-001 through arch-016):
 *    broken links, orphans/build garbage, MD5 duplicates, L0/CRLF/junctions, dead shims/ghost telemetry/orphan plugin_bin,
 *    English Language Boundary, SSoT hardlink & cross-skill deduplication, security posture,
 *    live behavioral hook smoke tests, Turn-0 budget (incl. GEMINI.md size), live HTTP sentinel tests,
 *    live session-end log rotation & silent-stdout test, full dynamic JS script syntax verification,
 *    global absolute-path & retired-route integrity, and anti-fragmentation reference hygiene.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const http = require('http');
const { execFileSync, execFile, spawnSync } = require('child_process');

const GEMINI_ROOT = path.resolve(__dirname, '..');
const BENCHMARK_DIR = path.join(GEMINI_ROOT, 'benchmarks');
const HISTORY_FILE = path.join(BENCHMARK_DIR, 'history.json');

const C = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  cyan: '\x1b[36m',
  dim: '\x1b[2m'
};

function printHelp() {
  console.log(`
${C.bold}${C.cyan}Local Agent Benchmark & Architectural Integrity Runner${C.reset}

${C.bold}USAGE:${C.reset}
  node bench-runner.js <command> [options]

${C.bold}COMMANDS:${C.reset}
  run               Execute all benchmark suites + 16-gate architectural integrity suite
  verify-arch       Execute only the 16-gate architectural integrity & live behavioral suite
  audit             Execute static token hygiene & rule integrity audit
  scorecard         Display historical benchmark trends and regressions
  help              Display this help message

${C.bold}OPTIONS:${C.reset}
  --suite <name>    Filter suite: behavioral | arch | all (default: all)
  --k <int>         Number of strict pass^k trial passes, 1..20 (default: 1)
  --allow-prune     Explicitly authorize removing previously-passing test IDs from the baseline
  --verbose         Show full evaluation traces and assertion logs
`);
}

function loadHistory() {
  if (fs.existsSync(HISTORY_FILE)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf8'));
      if (parsed && Array.isArray(parsed.runs)) return parsed;
      throw new Error('Missing runs array');
    } catch (err) {
      const backup = `${HISTORY_FILE}.corrupt.${Date.now()}`;
      try { fs.copyFileSync(HISTORY_FILE, backup); } catch {}
      console.error(`${C.yellow}[WARN] Corrupt history.json backed up to ${path.basename(backup)} (${err.message})${C.reset}`);
      return { runs: [] };
    }
  }
  return { runs: [] };
}

function saveHistory(history) {
  const tmp = `${HISTORY_FILE}.tmp.${process.pid}.${Date.now()}`;
  fs.writeFileSync(tmp, JSON.stringify(history), 'utf8');
  fs.renameSync(tmp, HISTORY_FILE);
}

function getCleanBaseline(history) {
  if (
    history.last_clean_baseline &&
    history.last_clean_baseline.total > 0 &&
    history.last_clean_baseline.passed === history.last_clean_baseline.total &&
    Array.isArray(history.last_clean_baseline.passed_ids)
  ) {
    return history.last_clean_baseline;
  }
  for (let i = history.runs.length - 1; i >= 0; i--) {
    const r = history.runs[i];
    if (
      r &&
      r.suite_filter === 'all' &&
      r.total > 0 &&
      r.passed === r.total &&
      (r.regressions || 0) === 0 &&
      (r.removed || 0) === 0 &&
      Array.isArray(r.passed_ids)
    ) {
      return r;
    }
  }
  return null;
}

function runAudit() {
  console.log(`\n${C.bold}${C.cyan}=== STAGE 1: TOKEN HYGIENE & STATIC AUDIT ===${C.reset}\n`);
  const optimizerScript = path.resolve(__dirname, 'token-optimizer.js');
  if (fs.existsSync(optimizerScript)) {
    try {
      const output = execFileSync(process.execPath, [optimizerScript, 'audit'], { encoding: 'utf8' });
      console.log(output);
    } catch (err) {
      console.error(`${C.red}[FAIL] Audit script error:${C.reset}`, err.message);
      process.exit(1);
    }
  } else {
    console.error(`${C.red}[FAIL] token-optimizer.js not found at ${optimizerScript}${C.reset}`);
    process.exit(1);
  }
}

function resolveTargetPath(target) {
  if (!target) return target;
  if (fs.existsSync(target)) return target;
  const cleaned = target.replace(/^C:[\\/]Users[\\/][^\\/]+[\\/]\.gemini[\\/]/i, '').replace(/^[\\/]/, '');
  const repoRelative = path.resolve(GEMINI_ROOT, cleaned);
  if (fs.existsSync(repoRelative)) return repoRelative;

  if (cleaned.endsWith('mcp_config.json')) {
    const templatePath = path.join(GEMINI_ROOT, 'config', 'mcp_config.template.json');
    if (fs.existsSync(templatePath)) return templatePath;
  }

  return target;
}

function safeRegex(pattern) {
  if (typeof pattern !== 'string' || pattern.length === 0) {
    return { error: 'Empty or non-string regex pattern' };
  }
  try {
    return { regex: new RegExp(pattern) };
  } catch (err) {
    return { error: `Invalid regex /${pattern}/: ${err.message}` };
  }
}

function pathWithin(child, parent) {
  const rel = path.relative(parent, child);
  return rel !== '' && !rel.startsWith('..') && !path.isAbsolute(rel);
}

function evaluateAssertion(assertion, context) {
  if (!assertion || typeof assertion !== 'object') {
    return { passed: false, reason: 'Malformed assertion object' };
  }
  const target = resolveTargetPath(context.target_file);
  switch (assertion.type) {
    case 'file_exists': {
      const exists = Boolean(target) && fs.existsSync(target);
      return { passed: exists, reason: exists ? 'File exists' : `Target missing: ${target}` };
    }
    case 'max_file_size_kb': {
      if (typeof assertion.max_kb !== 'number' || !Number.isFinite(assertion.max_kb) || assertion.max_kb <= 0) {
        return { passed: false, reason: `Invalid max_kb: ${assertion.max_kb}` };
      }
      if (!target || !fs.existsSync(target)) return { passed: false, reason: `File missing: ${target}` };
      const sizeKb = fs.statSync(target).size / 1024;
      const ok = sizeKb <= assertion.max_kb;
      return { passed: ok, reason: `Size: ${sizeKb.toFixed(2)} KB (Max: ${assertion.max_kb} KB)` };
    }
    case 'file_contains_regex': {
      if (!target || !fs.existsSync(target)) return { passed: false, reason: `File missing: ${target}` };
      const compiled = safeRegex(assertion.pattern);
      if (compiled.error) return { passed: false, reason: compiled.error };
      const content = fs.readFileSync(target, 'utf8');
      const ok = compiled.regex.test(content);
      return { passed: ok, reason: ok ? `Matched pattern: ${assertion.pattern}` : `Missing pattern: ${assertion.pattern}` };
    }
    case 'file_not_contains_regex': {
      if (!target || !fs.existsSync(target)) return { passed: false, reason: `File missing: ${target}` };
      const compiled = safeRegex(assertion.pattern);
      if (compiled.error) return { passed: false, reason: compiled.error };
      const content = fs.readFileSync(target, 'utf8');
      const ok = !compiled.regex.test(content);
      return { passed: ok, reason: ok ? `Absent forbidden pattern: ${assertion.pattern}` : `Forbidden pattern found: ${assertion.pattern}` };
    }
    case 'node_syntax_check': {
      if (!Array.isArray(assertion.paths) || assertion.paths.length === 0) {
        return { passed: false, reason: 'node_syntax_check requires a non-empty paths array' };
      }
      for (const rawP of assertion.paths) {
        const p = resolveTargetPath(rawP);
        if (!p || !fs.existsSync(p) || !fs.statSync(p).isFile()) return { passed: false, reason: `Script missing: ${p}` };
        try {
          execFileSync(process.execPath, ['--check', p], { stdio: 'pipe' });
        } catch {
          return { passed: false, reason: `Syntax error in: ${p}` };
        }
      }
      return { passed: true, reason: `All ${assertion.paths.length} specified scripts passed syntax verification` };
    }
    case 'command_behavior': {
      // Behavioral assertion: executes a script under <root>/scripts or <root>/config/skills/*/scripts
      // and verifies exit code, stdout/stderr contracts, and latency budget.
      const rawScript = String(assertion.script || '');
      if (!rawScript.trim()) return { passed: false, reason: 'command_behavior requires non-empty script' };
      const script = rawScript.includes('/') || rawScript.includes('\\')
        ? path.resolve(GEMINI_ROOT, rawScript)
        : path.resolve(GEMINI_ROOT, 'scripts', rawScript);
      const scriptsDir = path.join(GEMINI_ROOT, 'scripts');
      const skillsDir = path.join(GEMINI_ROOT, 'config', 'skills');
      const inScripts = pathWithin(script, scriptsDir);
      const inSkillScripts = pathWithin(script, skillsDir) && path.relative(skillsDir, script).split(path.sep)[1] === 'scripts';
      if ((!inScripts && !inSkillScripts) || !fs.existsSync(script) || !fs.statSync(script).isFile()) {
        return { passed: false, reason: `command_behavior script missing or outside allowed scripts dirs: ${assertion.script}` };
      }
      if (assertion.max_ms !== undefined && (typeof assertion.max_ms !== 'number' || !Number.isFinite(assertion.max_ms) || assertion.max_ms <= 0)) {
        return { passed: false, reason: `Invalid max_ms: ${assertion.max_ms}` };
      }
      const t0 = Date.now();
      const r = spawnSync(process.execPath, [script, ...(assertion.args || [])], {
        input: assertion.stdin === undefined ? '{}' : String(assertion.stdin),
        encoding: 'utf8',
        timeout: assertion.timeout_ms || 15000
      });
      const ms = Date.now() - t0;
      const out = r.stdout || '';
      const errOut = r.stderr || '';
      const expectCode = assertion.exit_code === undefined ? 0 : assertion.exit_code;
      if (r.error || r.status !== expectCode) {
        return { passed: false, reason: `${assertion.script}: exit ${r.status} (expected ${expectCode})${r.error ? ' ' + r.error.message : ''}` };
      }
      if (assertion.stdout_regex !== undefined) {
        const compiled = safeRegex(assertion.stdout_regex);
        if (compiled.error) return { passed: false, reason: compiled.error };
        if (!compiled.regex.test(out)) return { passed: false, reason: `${assertion.script}: stdout missing /${assertion.stdout_regex}/` };
      }
      if (assertion.stdout_not_regex !== undefined) {
        const compiled = safeRegex(assertion.stdout_not_regex);
        if (compiled.error) return { passed: false, reason: compiled.error };
        if (compiled.regex.test(out)) return { passed: false, reason: `${assertion.script}: stdout matched forbidden /${assertion.stdout_not_regex}/` };
      }
      if (assertion.stderr_regex !== undefined) {
        const compiled = safeRegex(assertion.stderr_regex);
        if (compiled.error) return { passed: false, reason: compiled.error };
        if (!compiled.regex.test(errOut)) return { passed: false, reason: `${assertion.script}: stderr missing /${assertion.stderr_regex}/` };
      }
      if (typeof assertion.max_ms === 'number') {
        let enforceLatency = true;
        if (assertion.latency_guard_regex !== undefined) {
          const compiled = safeRegex(assertion.latency_guard_regex);
          if (compiled.error) return { passed: false, reason: compiled.error };
          enforceLatency = compiled.regex.test(out);
        }
        if (enforceLatency && ms > assertion.max_ms) {
          return { passed: false, reason: `${assertion.script}: ${ms} ms exceeds ${assertion.max_ms} ms` };
        }
      }
      return { passed: true, reason: `${assertion.script}: exit ${r.status} in ${ms} ms` };
    }
    case 'hooks_integrity': {
      // Behavioral assertion: every Node script wired in hooks.json must exist and parse.
      const hooksPath = path.join(GEMINI_ROOT, 'config', 'hooks.json');
      let cfg;
      try { cfg = JSON.parse(fs.readFileSync(hooksPath, 'utf8')); } catch (e) { return { passed: false, reason: `hooks.json invalid: ${e.message}` }; }
      const cmds = [];
      (function walk(o) { if (o && typeof o === 'object') { if (typeof o.command === 'string') cmds.push(o.command); Object.values(o).forEach(walk); } })(cfg);
      let checked = 0;
      for (const c of cmds) {
        const m = c.match(/\bnode\s+(?:"([^"]+\.js)"|([^\s"]+\.js))/i);
        if (!m) continue;
        const p = (m[1] || m[2]).replace(/\\\\/g, '\\');
        if (!fs.existsSync(p) || !fs.statSync(p).isFile()) return { passed: false, reason: `Hook script missing: ${p}` };
        try { execFileSync(process.execPath, ['--check', p], { stdio: 'pipe' }); } catch { return { passed: false, reason: `Hook script syntax error: ${p}` }; }
        checked++;
      }
      const minScripts = typeof assertion.min_scripts === 'number' && assertion.min_scripts >= 1 ? assertion.min_scripts : 1;
      return { passed: checked >= minScripts, reason: `${checked} hook scripts exist and parse (min ${minScripts})` };
    }
    default:
      // Fail-hard on unknown or formality assertion types (zero silent auto-pass)
      return { passed: false, reason: `Unsupported/formality assertion type rejected: ${assertion.type}` };
  }
}

function evaluateTestCase(testCase, verbose = false) {
  const result = {
    id: testCase.id,
    suite: testCase.suite,
    category: testCase.category,
    description: testCase.description,
    passed: true,
    failures: []
  };

  if (!testCase.assertions || !Array.isArray(testCase.assertions) || testCase.assertions.length === 0) {
    result.passed = false;
    result.failures.push('Test case has zero executable assertions');
    return result;
  }

  for (const assertion of testCase.assertions) {
    const evalRes = evaluateAssertion(assertion, testCase);
    if (!evalRes.passed) {
      result.passed = false;
      result.failures.push(evalRes.reason);
    } else if (verbose) {
      console.log(`    ${C.dim}[OK] ${evalRes.reason}${C.reset}`);
    }
  }

  return result;
}

// =========================================================================
// REAL-TIME ARCHITECTURAL INTEGRITY SUITE (arch-001 through arch-010)
// =========================================================================
function walkFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkFiles(p, out);
    else if (e.isFile()) out.push(p);
  }
  return out;
}

async function runArchitectureChecks() {
  const skillsRoot = path.join(GEMINI_ROOT, 'config', 'skills');
  const skills = fs.existsSync(skillsRoot)
    ? fs.readdirSync(skillsRoot).filter(d => fs.lstatSync(path.join(skillsRoot, d)).isDirectory()).sort()
    : [];

  const cases = [];
  const pushCase = (id, description, failures) => {
    cases.push({
      id,
      suite: 'architecture-integrity',
      category: 'architecture_gate',
      description,
      passed: failures.length === 0,
      failures
    });
  };

  // arch-001: Zero broken internal links across all active skills
  {
    const fails = [];
    for (const sk of skills) {
      const sdir = path.join(skillsRoot, sk);
      for (const f of walkFiles(sdir)) {
        if (!f.endsWith('.md')) continue;
        const lines = fs.readFileSync(f, 'utf8').split(/\r?\n/);
        lines.forEach((line, idx) => {
          // Skip explicit global ~/.gemini/, URL, or upstream skill: references
          if (/skill:[a-z0-9-]+\//i.test(line)) return;
          for (const m of line.matchAll(/(?<![a-zA-Z0-9._\/-])((?:references?|scripts|data|templates)\/[A-Za-z0-9._\/-]+\.(?:md|js|cjs|mjs|py|json|csv|ps1|cmd|sh))/g)) {
            const rel = m[1];
            const before = line.slice(Math.max(0, m.index - 40), m.index);
            if (/(?:\.gemini[\\/]|~\/\.gemini\/)$/.test(before)) continue;
            if (/^\s*#\s*scripts\//.test(line)) continue;
            const crossMatch = before.match(/(?:^|[\s`(["'])([a-z0-9-]+)\/$/);
            if (crossMatch) {
              const otherSkill = crossMatch[1];
              if (skills.includes(otherSkill)) {
                const crossTarget = path.join(skillsRoot, otherSkill, rel.replace(/\//g, path.sep));
                if (!fs.existsSync(crossTarget)) {
                  fails.push(`${sk}/${path.relative(sdir, f)}:${idx + 1} -> missing cross-skill ${otherSkill}/${rel}`);
                }
              }
              continue;
            }
            const localTarget = path.join(sdir, rel.replace(/\//g, path.sep));
            const globalTarget = path.join(GEMINI_ROOT, rel.replace(/\//g, path.sep));
            if (!fs.existsSync(localTarget) && !fs.existsSync(globalTarget)) {
              fails.push(`${sk}/${path.relative(sdir, f)}:${idx + 1} -> missing ${rel}`);
            }
          }
        });
      }
    }
    pushCase('arch-001', 'Zero broken internal references/scripts links across all active skills', fails.slice(0, 15));
  }

  // arch-002: Zero orphan .md references, zero __pycache__/*.pyc, zero foreign agents/openai.yaml, zero deprecated stubs
  {
    const fails = [];
    for (const sk of skills) {
      const sdir = path.join(skillsRoot, sk);
      const files = walkFiles(sdir);
      const textMap = new Map();
      for (const f of files) {
        const rel = path.relative(sdir, f).replace(/\\/g, '/');
        if (rel.includes('__pycache__') || f.endsWith('.pyc')) {
          fails.push(`Build artifact in skill: ${sk}/${rel}`);
          continue;
        }
        if (/(^|\/)agents\/openai\.yaml$/i.test(rel)) {
          fails.push(`Foreign openai.yaml in skill: ${sk}/${rel}`);
          continue;
        }
        if (/\.(md|txt|json|js|cjs|mjs|py|ps1|sh)$/i.test(f)) {
          const txt = fs.readFileSync(f, 'utf8');
          textMap.set(f, txt);
          if (f.endsWith('.md') && /^#\s+.+\(deprecated alias\)/im.test(txt)) {
            fails.push(`Deprecated stub file: ${sk}/${rel}`);
          }
        }
      }
      for (const f of files) {
        if (!f.endsWith('.md')) continue;
        const rel = path.relative(sdir, f).replace(/\\/g, '/');
        if (rel === 'SKILL.md' || /^(LICENSE|THIRD-PARTY)/i.test(path.basename(f))) continue;
        const base = path.basename(f);
        let refs = 0;
        for (const [otherF, otherTxt] of textMap.entries()) {
          if (otherF === f) continue;
          if (otherTxt.includes(base) || otherTxt.includes(rel)) { refs++; break; }
        }
        if (refs === 0) {
          fails.push(`Orphan markdown reference: ${sk}/${rel}`);
        }
      }
    }
    pushCase('arch-002', 'Zero orphan markdown refs, __pycache__/*.pyc, foreign openai.yaml, or deprecated stubs', fails.slice(0, 15));
  }

  // arch-003: Zero accidental exact MD5 duplicate files inside config/skills (hardlink & SSoT-aware)
  {
    const fails = [];
    const seen = new Map(); // md5 -> { file, ino, dev }
    const intentionalSsotPairs = new Set();
    for (const f of walkFiles(skillsRoot)) {
      const st = fs.statSync(f);
      if (st.size === 0) continue;
      const hash = crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex');
      const prev = seen.get(hash);
      if (prev) {
        const sameInode = st.ino && prev.ino && st.ino === prev.ino && st.dev === prev.dev;
        const relA = path.relative(skillsRoot, prev.file).replace(/\\/g, '/');
        const relB = path.relative(skillsRoot, f).replace(/\\/g, '/');
        const isIntentionalSsot = intentionalSsotPairs.has(relA) && intentionalSsotPairs.has(relB);
        if (!sameInode && !isIntentionalSsot) {
          fails.push(`Duplicate MD5: ${relA} == ${relB}`);
        }
      } else {
        seen.set(hash, { file: f, ino: st.ino, dev: st.dev });
      }
    }
    pushCase('arch-003', 'Zero exact MD5 duplicate files across config/skills (hardlink & SSoT-aware)', fails.slice(0, 10));
  }

  // arch-004: Skill manifest integrity (zero junctions, zero CRLF, L0 <= 60 lines, description <= 400 chars)
  {
    const fails = [];
    if (fs.existsSync(skillsRoot)) {
      for (const d of fs.readdirSync(skillsRoot).sort()) {
        const p = path.join(skillsRoot, d);
        const lst = fs.lstatSync(p);
        if (lst.isSymbolicLink()) {
          fails.push(`Skill directory is a symlink/junction (breaks platform indexing): ${d}`);
          continue;
        }
        if (!lst.isDirectory()) continue;
        const sp = path.join(p, 'SKILL.md');
        if (!fs.existsSync(sp)) {
          fails.push(`Missing SKILL.md: ${d}`);
          continue;
        }
        const raw = fs.readFileSync(sp, 'utf8');
        if (raw.includes('\r\n')) fails.push(`CRLF line endings in ${d}/SKILL.md`);
        const lineCount = raw.split('\n').length;
        if (lineCount > 60) fails.push(`${d}/SKILL.md exceeds L0 ceiling (${lineCount} > 60 lines)`);
        const descMatch = raw.match(/^description:\s*(.+)$/m);
        if (!descMatch) {
          fails.push(`Missing YAML description in ${d}/SKILL.md`);
        } else {
          const desc = descMatch[1].trim().replace(/^["']|["']$/g, '');
          if (desc.length > 400) fails.push(`${d}/SKILL.md description too long (${desc.length} > 400 chars)`);
        }
        const refSec = raw.match(/##\s*References[\s\S]*$/i)?.[0] || '';
        if (/`references\/[^`]+`\s*,\s*`references\//.test(refSec)) {
          fails.push(`${d}/SKILL.md uses bare comma-separated reference list (missing when-to-read triggers)`);
        }
        if (d !== 'antislop-ui') {
          const rDir = path.join(p, 'references');
          if (fs.existsSync(rDir)) {
            for (const rf of fs.readdirSync(rDir)) {
              if (rf.endsWith('.md') && !raw.includes(rf)) {
                fails.push(`${d}/references/${rf} is not reachable in 1-hop from SKILL.md`);
              }
            }
          }
        }
      }
    }
    pushCase('arch-004', 'All custom skills are real directories with LF SKILL.md, L0 <= 60 lines, desc <= 400 chars, and 1-hop refs', fails.slice(0, 15));
  }

  // arch-005: Zero dead .bat/.cmd shims (bin & antigravity/bin), zero orphan plugin_bin, zero dangling agent skill refs, zero ghost telemetry keys
  {
    const fails = [];
    const binDir = path.join(GEMINI_ROOT, 'bin');
    if (fs.existsSync(binDir)) {
      for (const f of fs.readdirSync(binDir).filter(x => /\.(bat|cmd)$/i.test(x))) {
        const txt = fs.readFileSync(path.join(binDir, f), 'utf8');
        const m = txt.match(/USERPROFILE%\\([^"]+\.(?:js|ps1))/i);
        if (m) {
          const resolved = path.join(GEMINI_ROOT, m[1].replace(/^\.gemini\\/i, ''));
          if (!fs.existsSync(resolved)) fails.push(`Dead .bat shim: bin/${f} -> missing ${m[1]}`);
        }
      }
    }
    const agyBinDir = path.join(GEMINI_ROOT, 'antigravity', 'bin');
    if (fs.existsSync(agyBinDir)) {
      for (const f of fs.readdirSync(agyBinDir).filter(x => /\.(bat|cmd)$/i.test(x))) {
        const txt = fs.readFileSync(path.join(agyBinDir, f), 'utf8');
        for (const m of txt.matchAll(/"([A-Z]:\\[^"]+\.(?:js|ps1|exe|cmd|bat))"/gi)) {
          if (!fs.existsSync(m[1])) fails.push(`Dead shim: antigravity/bin/${f} -> missing ${m[1]}`);
        }
      }
    }
    const pluginBinDir = path.join(GEMINI_ROOT, 'antigravity', 'plugin_bin');
    const pluginsDirCheck = path.join(GEMINI_ROOT, 'config', 'plugins');
    if (fs.existsSync(pluginBinDir)) {
      for (const d of fs.readdirSync(pluginBinDir)) {
        if (!fs.existsSync(path.join(pluginsDirCheck, d))) {
          fails.push(`Orphaned uninstalled plugin binary: antigravity/plugin_bin/${d}`);
        }
      }
    }
    // Build complete live skill set (custom + builtin + plugins)
    const liveSkills = new Set(skills);
    const builtinSkills = path.join(GEMINI_ROOT, 'antigravity', 'builtin', 'skills');
    if (fs.existsSync(builtinSkills)) {
      for (const d of fs.readdirSync(builtinSkills)) liveSkills.add(d);
    }
    const pluginsDir = path.join(GEMINI_ROOT, 'config', 'plugins');
    for (const f of walkFiles(pluginsDir)) {
      if (path.basename(f) === 'SKILL.md') liveSkills.add(path.basename(path.dirname(f)));
    }
    // Check agent Primary Skill Cluster backticked tokens
    const agentsDir = path.join(GEMINI_ROOT, 'config', 'agents');
    if (fs.existsSync(agentsDir)) {
      for (const f of fs.readdirSync(agentsDir).filter(x => x.endsWith('.md'))) {
        const txt = fs.readFileSync(path.join(agentsDir, f), 'utf8');
        const sec = txt.match(/## Primary Skill Cluster[\s\S]*?(?=\n## |$)/);
        if (sec) {
          for (const m of sec[0].matchAll(/`([a-z0-9]+(?:-[a-z0-9]+)*)`/g)) {
            const name = m[1];
            const isOptionalPluginSkill = name.startsWith('figma-') || name === 'twg-setup';
            if (!liveSkills.has(name) && !isOptionalPluginSkill && !['image-generator', 'browser'].includes(name)) {
              fails.push(`Dangling skill ref in agents/${f}: ${name}`);
            }
          }
        }
      }
    }
    // Check skill-usage.json for ghost keys
    const usagePath = path.join(GEMINI_ROOT, 'config', 'skill-usage.json');
    if (fs.existsSync(usagePath)) {
      const usage = JSON.parse(fs.readFileSync(usagePath, 'utf8').replace(/^\uFEFF/, ''));
      for (const k of Object.keys(usage)) {
        if (!liveSkills.has(k)) fails.push(`Ghost key in skill-usage.json: ${k}`);
      }
    }
    pushCase('arch-005', 'Zero dead shims, zero orphan plugin binaries, zero dangling agent skill refs, and zero ghost telemetry keys', fails.slice(0, 15));
  }

  // arch-006: 100% English Language Boundary on governance assets
  {
    const fails = [];
    const idWords = /\b(yang|untuk|dengan|tidak|dilarang|jangan|harus|adalah|ketika|saat|seluruh|dalam|sudah|bisa|cukup|jika)\b/gi;
    const govFiles = [
      path.join(GEMINI_ROOT, 'GEMINI.md'),
      path.join(GEMINI_ROOT, 'config', 'SKILL_ROUTER.md'),
      path.join(GEMINI_ROOT, 'config', 'agent-principles.md')
    ];
    const agentsDir = path.join(GEMINI_ROOT, 'config', 'agents');
    if (fs.existsSync(agentsDir)) {
      for (const f of fs.readdirSync(agentsDir).filter(x => x.endsWith('.md'))) {
        govFiles.push(path.join(agentsDir, f));
      }
    }
    for (const f of govFiles) {
      if (!fs.existsSync(f)) continue;
      const hits = (fs.readFileSync(f, 'utf8').match(idWords) || []).length;
      if (hits >= 3) fails.push(`Non-English governance asset (${hits} ID words): ${path.relative(GEMINI_ROOT, f)}`);
    }
    pushCase('arch-006', '100% English Language Boundary across GEMINI.md, routers, registries, and agents', fails);
  }

  // arch-007: Single unified UX Laws SSoT in antislop-ui (zero duplicate drift across other skills)
  {
    const fails = [];
    const ssoT = path.join(skillsRoot, 'antislop-ui', 'reference', 'laws-of-ux.md');
    if (!fs.existsSync(ssoT)) {
      fails.push('Missing unified laws-of-ux.md SSoT in antislop-ui/reference/');
    } else {
      const txt = fs.readFileSync(ssoT, 'utf8');
      if (!/The 21 Laws of UX/.test(txt)) fails.push('antislop-ui/reference/laws-of-ux.md missing 21 Laws of UX content');
      for (const sk of skills) {
        if (sk === 'antislop-ui') continue;
        const dup = path.join(skillsRoot, sk, 'references', 'laws-of-ux.md');
        if (fs.existsSync(dup)) fails.push(`Duplicate laws-of-ux.md found outside antislop-ui: ${sk}/references/laws-of-ux.md`);
      }
    }
    pushCase('arch-007', 'UX Laws SSoT unified in antislop-ui with zero duplicate copies across other skills', fails);
  }

  // arch-008: Cross-skill visual SSoT deduplication gate
  {
    const fails = [];
    const writingGuide = path.join(skillsRoot, 'antislop-writing', 'references', 'anti-ai-slop-guide.md');
    const frontendRef = path.join(skillsRoot, 'antislop-code', 'references', 'frontend.md');
    if (fs.existsSync(writingGuide)) {
      const txt = fs.readFileSync(writingGuide, 'utf8');
      if (/## 7\. The 10-Pass Sequential UI Refactoring/.test(txt)) fails.push('antislop-writing still duplicates 10-Pass UI Refactoring');
      if (/## 11\. Frontend Surface Anti-Slop/.test(txt)) fails.push('antislop-writing still duplicates Frontend Surface Anti-Slop');
      if (!/\/antislop-ui/.test(txt)) fails.push('antislop-writing missing SSoT delegation to /antislop-ui');
    }
    if (fs.existsSync(frontendRef)) {
      const txt = fs.readFileSync(frontendRef, 'utf8');
      if (/## 11\. Visual Design Tactics/.test(txt)) fails.push('antislop-code/frontend.md still duplicates Visual Design Tactics');
      if (!/Visual Craft, Brand & Motion SSoT Delegation/.test(txt)) fails.push('antislop-code/frontend.md missing visual SSoT delegation');
    }
    pushCase('arch-008', 'Cross-skill visual rule deduplication enforced (antislop-ui is single visual SSoT)', fails);
  }

  // arch-009: Security posture & credential hygiene gate
  {
    const fails = [];
    const cfgPath = path.join(GEMINI_ROOT, 'config', 'config.json');
    if (fs.existsSync(cfgPath)) {
      const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
      const allow = cfg.userSettings?.globalPermissionGrants?.allow || [];
      if (allow.some(x => x.includes('Get-ChildItem env:'))) {
        fails.push('config.json still allows unprompted Get-ChildItem env: dump');
      }
    }
    const stealerDir = path.join(GEMINI_ROOT, 'tools', 'watermarks-remover', 'stealer');
    if (fs.existsSync(stealerDir)) {
      fails.push('Unused stealer/ directory still present in tools/watermarks-remover');
    }
    const fhDir = path.join(GEMINI_ROOT, 'antigravity', 'file-history');
    if (fs.existsSync(fhDir)) {
      const jwtRe = /eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/;
      const patRe = /\b(ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/;
      for (const f of walkFiles(fhDir)) {
        if (!f.endsWith('.bak')) continue;
        const st = fs.statSync(f);
        if (st.size > 2 * 1024 * 1024) continue;
        const txt = fs.readFileSync(f, 'utf8');
        if (jwtRe.test(txt) || patRe.test(txt)) {
          fails.push(`Credential leaked in file-history snapshot: ${path.basename(f)}`);
          break;
        }
      }
    }
    pushCase('arch-009', 'Security posture: zero env-dump allow grants, zero stealer dir, zero JWT/PAT snapshots', fails);
  }

  // arch-010: Live behavioral smoke test on file-history-hook.js & unified-post-tool-hook.js
  {
    const fails = [];
    const fhHook = path.join(GEMINI_ROOT, 'scripts', 'file-history-hook.js');
    const postHook = path.join(GEMINI_ROOT, 'scripts', 'unified-post-tool-hook.js');
    if (!fs.existsSync(fhHook) || !fs.existsSync(postHook)) {
      fails.push('Missing file-history-hook.js or unified-post-tool-hook.js');
    } else {
      const tmpDir = path.join(require('os').tmpdir(), `agy_arch_smoke_${process.pid}_${Date.now()}`);
      const convId = `arch-smoke-${process.pid}-${Date.now()}`;
      const fhTestDir = path.join(GEMINI_ROOT, 'antigravity', 'file-history', convId);
      try {
        fs.mkdirSync(tmpDir, { recursive: true });
        const fakeJwt = ['eyJhbGciOiJIUzI1NiJ9', 'eyJ1c2VyIjoidGVzdCJ9', 'dummysignature123456'].join('.');
        const envFile = path.join(tmpDir, '.env');
        const jwtFile = path.join(tmpDir, 'probe.mjs');
        const okFile = path.join(tmpDir, 'benign.js');
        fs.writeFileSync(envFile, 'FOO=bar\n');
        fs.writeFileSync(jwtFile, `const t = "${fakeJwt}";\n`);
        fs.writeFileSync(okFile, 'export const ok = 1;\n');

        const invoke = (script, payload) => execFileSync(process.execPath, [script], {
          input: JSON.stringify(payload),
          encoding: 'utf8',
          timeout: 8000
        });

        invoke(fhHook, { conversationId: convId, toolCall: { name: 'edit_file', args: { Path: envFile } } });
        invoke(fhHook, { conversationId: convId, toolCall: { name: 'edit_file', args: { Path: jwtFile } } });
        invoke(fhHook, { conversationId: convId, toolCall: { name: 'edit_file', args: { Path: okFile } } });

        const snapDir = path.join(fhTestDir, 'snapshots');
        const snaps = fs.existsSync(snapDir) ? fs.readdirSync(snapDir) : [];
        if (snaps.some(s => s.startsWith('.env'))) fails.push('file-history-hook failed to block .env snapshot');
        if (snaps.some(s => s.startsWith('probe.mjs'))) fails.push('file-history-hook failed to block JWT snapshot');
        if (!snaps.some(s => s.startsWith('benign.js'))) fails.push('file-history-hook failed to snapshot benign.js');

        const resJwt = JSON.parse(invoke(postHook, { toolCall: { name: 'write_file', args: { Path: jwtFile } } }));
        const resOk = JSON.parse(invoke(postHook, { toolCall: { name: 'write_file', args: { Path: okFile } } }));
        if (!(resJwt.injectSteps && resJwt.injectSteps.some(s => s.ephemeralMessage.includes('JWT Token')))) {
          fails.push('unified-post-tool-hook failed to emit JWT security alert');
        }
        if (resOk.injectSteps && resOk.injectSteps.some(s => s.ephemeralMessage.includes('CRITICAL SECURITY ALERT'))) {
          fails.push('unified-post-tool-hook emitted false positive secret alert on benign.js');
        }
      } catch (err) {
        fails.push(`Behavioral hook smoke test exception: ${err.message}`);
      } finally {
        try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
        try { fs.rmSync(fhTestDir, { recursive: true, force: true }); } catch {}
      }
    }
    pushCase('arch-010', 'Live behavioral smoke test: hooks block .env/JWT snapshots and detect JWT leaks at runtime', fails);
  }

  // arch-011: Turn-0 scaling budget (<= 25 custom skills, <= 6000 total custom desc chars, <= 10 active specialist roles)
  {
    const fails = [];
    if (skills.length > 25) {
      fails.push(`Active Tier-1 custom skills (${skills.length}) exceed <= 25 ceiling`);
    }
    let totalDescChars = 0;
    for (const d of skills) {
      const sp = path.join(skillsRoot, d, 'SKILL.md');
      if (fs.existsSync(sp)) {
        const raw = fs.readFileSync(sp, 'utf8');
        const m = raw.match(/^description:\s*(.+)$/m);
        if (m) totalDescChars += m[1].trim().replace(/^["']|["']$/g, '').length;
      }
    }
    if (totalDescChars > 6000) {
      fails.push(`Total custom Tier-1 description chars (${totalDescChars}) exceed <= 6000 budget`);
    }
    const agentsDir = path.join(GEMINI_ROOT, 'config', 'agents');
    if (fs.existsSync(agentsDir)) {
      const activeRoles = fs.readdirSync(agentsDir).filter(x => x.endsWith('.md')).length;
      if (activeRoles > 10) {
        fails.push(`Active specialist roles (${activeRoles}) exceed <= 10 soft cap`);
      }
    }
    const geminiPath = path.join(GEMINI_ROOT, 'GEMINI.md');
    if (!fs.existsSync(geminiPath)) {
      fails.push('Missing GEMINI.md');
    } else {
      const kb = fs.statSync(geminiPath).size / 1024;
      if (kb > 6.5) fails.push(`GEMINI.md exceeds Turn-0 size ceiling (${kb.toFixed(2)} KB > 6.5 KB)`);
    }
    pushCase('arch-011', 'Turn-0 scaling budget: GEMINI.md <= 6.5 KB, <= 25 custom skills, <= 6000 desc chars, <= 10 roles', fails);
  }

  // arch-012: Live HTTP server behavioral test for browser-sentinel.js (200 OK vs Vite overlay vs HTTP 500)
  {
    const fails = [];
    const sentinel = path.join(GEMINI_ROOT, 'scripts', 'browser-sentinel.js');
    if (!fs.existsSync(sentinel)) {
      fails.push('Missing scripts/browser-sentinel.js');
    } else {
      const server = http.createServer((req, res) => {
        if (req.url === '/vite-err') {
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end('<html><body><vite-error-overlay>SyntaxError: broken token</vite-error-overlay></body></html>');
        } else if (req.url === '/500') {
          res.writeHead(500, { 'Content-Type': 'text/plain' });
          res.end('Internal Server Error');
        } else {
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end('<html><body><h1>Healthy App</h1></body></html>');
        }
      });
      try {
        await new Promise((resolve, reject) => {
          server.once('error', reject);
          server.listen(0, '127.0.0.1', resolve);
        });
        const { port } = server.address();
        const runProbe = (route) => new Promise((resolve) => {
          execFile(process.execPath, [sentinel, 'probe', `http://127.0.0.1:${port}${route}`], {
            encoding: 'utf8',
            timeout: 8000
          }, (err, stdout) => {
            if (err) return resolve({ err: err.message });
            try { resolve(JSON.parse(stdout)); } catch (e) { resolve({ err: `invalid JSON: ${e.message}` }); }
          });
        });
        const okRes = await runProbe('/ok');
        if (okRes.err || !okRes.probe?.reachable || okRes.probe?.errorOverlayDetected) {
          fails.push(`Healthy 200 route misclassified: ${JSON.stringify(okRes)}`);
        }
        const viteRes = await runProbe('/vite-err');
        if (viteRes.err || !viteRes.probe?.errorOverlayDetected || viteRes.healthy !== false) {
          fails.push(`Vite error overlay not detected: ${JSON.stringify(viteRes)}`);
        }
        const err500 = await runProbe('/500');
        if (err500.err || err500.probe?.status !== 500 || !err500.probe?.errorOverlayDetected || err500.healthy !== false) {
          fails.push(`HTTP 500 error not detected: ${JSON.stringify(err500)}`);
        }
      } catch (e) {
        fails.push(`Live HTTP sentinel harness failed: ${e.message}`);
      } finally {
        server.closeAllConnections?.();
        await new Promise((resolve) => server.close(() => resolve()));
      }
    }
    pushCase('arch-012', 'Live HTTP behavioral test: browser-sentinel classifies 200 OK, Vite overlay, and HTTP 500 accurately', fails);
  }

  // arch-013: Live behavioral test for session-end-cleanup.js (200 KB log rotation + 0-byte silent stdout)
  {
    const fails = [];
    const cleanupScript = path.join(GEMINI_ROOT, 'scripts', 'session-end-cleanup.js');
    if (!fs.existsSync(cleanupScript)) {
      fails.push('Missing scripts/session-end-cleanup.js');
    } else {
      const tmpLogDir = path.join(require('os').tmpdir(), `agy_logrot_${process.pid}_${Date.now()}`);
      try {
        fs.mkdirSync(tmpLogDir, { recursive: true });
        const bigLog = path.join(tmpLogDir, 'oversized.log');
        const smallLog = path.join(tmpLogDir, 'small.log');
        fs.writeFileSync(bigLog, `${'line-of-hook-output-1234567890\n'.repeat(8500)}`, 'utf8'); // ~263 KB > 200 KB
        fs.writeFileSync(smallLog, 'small-entry\n', 'utf8');

        const r = spawnSync(process.execPath, [cleanupScript], {
          encoding: 'utf8',
          timeout: 5000,
          env: { ...process.env, SESSION_END_LOG_DIR: tmpLogDir }
        });
        if (r.error || r.status !== 0) {
          fails.push(`session-end-cleanup exited ${r.status}${r.error ? ' ' + r.error.message : ''}`);
        }
        if ((r.stdout || '').length !== 0) {
          fails.push(`session-end-cleanup emitted non-empty stdout (${(r.stdout || '').length} bytes); must stay silent`);
        }
        const bigSize = fs.statSync(bigLog).size;
        const bigHead = fs.readFileSync(bigLog, 'utf8').slice(0, 120);
        if (bigSize > 60 * 1024 || !bigHead.includes('[LOG-ROTATED from ')) {
          fails.push(`oversized.log failed rotation (size=${bigSize}B)`);
        }
        if (fs.readFileSync(smallLog, 'utf8') !== 'small-entry\n') {
          fails.push('small.log was modified unexpectedly during rotation');
        }
        const endLog = path.join(tmpLogDir, 'session-end.log');
        if (!fs.existsSync(endLog) || !fs.readFileSync(endLog, 'utf8').includes('Session ended.')) {
          fails.push('session-end.log timestamp was not written');
        }
      } catch (e) {
        fails.push(`session-end-cleanup test exception: ${e.message}`);
      } finally {
        try { fs.rmSync(tmpLogDir, { recursive: true, force: true }); } catch {}
      }
    }
    pushCase('arch-013', 'Live behavioral test: session-end-cleanup rotates >200 KB logs silently (0-byte stdout)', fails);
  }

  // arch-014: Dynamic JavaScript syntax verification across all active automation, skill, and eval scripts
  {
    const fails = [];
    const jsFiles = [
      ...walkFiles(path.join(GEMINI_ROOT, 'scripts')),
      ...walkFiles(path.join(GEMINI_ROOT, 'benchmarks', 'ab-eval')),
      ...skills.flatMap(sk => walkFiles(path.join(skillsRoot, sk, 'scripts')))
    ].filter(f => /\.(?:js|cjs|mjs)$/i.test(f));
    if (jsFiles.length === 0) {
      fails.push('Zero JS scripts discovered for syntax verification');
    } else {
      for (const f of jsFiles) {
        try {
          execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' });
        } catch {
          fails.push(`Syntax error: ${path.relative(GEMINI_ROOT, f)}`);
        }
      }
    }
    pushCase('arch-014', `Dynamic JS syntax verification across all ${jsFiles.length} active scripts (scripts/, skills/, ab-eval/)`, fails.slice(0, 15));
  }

  // arch-015: Global absolute-path & retired-route integrity across GEMINI.md, router, agents, and all custom skills
  {
    const fails = [];
    const retiredRe = /\b(skill-usage\.js|ux-audit|security-audit|memory-audit|brandkit|readme-craft|github-craft|it-soft-skills|responsive-fixer|diagnosing-bugs|plan-project|verification-before-completion|ON_DEMAND_REGISTRY|FUTURE_SKILLS_BACKLOG|diagnostic-watchdog-hook|session-start-violations-reminder|slack-qa-notify|file-rewind\.ps1|harness2\.js|harness-distiller\.js|rrsi-evaluator\.js|raven-dispatcher\.js|memory-trimmer\.js)\b|skills[\\/]playwright-cli|(?<![a-z0-9._-])\/(gmail|image-craft|document-edit|diagram-design|playwright-cli)\b/gi;
    const scanFiles = [
      path.join(GEMINI_ROOT, 'GEMINI.md'),
      path.join(GEMINI_ROOT, 'config', 'SKILL_ROUTER.md')
    ];
    const agentsDir = path.join(GEMINI_ROOT, 'config', 'agents');
    if (fs.existsSync(agentsDir)) {
      for (const f of fs.readdirSync(agentsDir).filter(x => x.endsWith('.md'))) scanFiles.push(path.join(agentsDir, f));
    }
    for (const f of walkFiles(skillsRoot)) {
      if (f.endsWith('.md')) scanFiles.push(f);
    }
    for (const fp of scanFiles) {
      if (!fs.existsSync(fp)) continue;
      const rel = path.relative(GEMINI_ROOT, fp).replace(/\\/g, '/');
      const lines = fs.readFileSync(fp, 'utf8').split(/\r?\n/);
      lines.forEach((line, idx) => {
        const rm = line.match(retiredRe);
        if (rm) fails.push(`Retired route/name in ${rel}:${idx + 1} [${[...new Set(rm)].join(', ')}]`);
        for (const m of line.matchAll(/C:[\\/]Users[\\/]Luthfi[\\/]\.gemini[\\/]([A-Za-z0-9._\\/-]+)/gi)) {
          const cleaned = m[1].replace(/[\\/`'")\].,;:]+$/, '');
          if (cleaned.includes('<') || cleaned.includes('*') || cleaned.endsWith('.log') || cleaned.includes('antigravity/brain')) continue;
          if (!fs.existsSync(path.join(GEMINI_ROOT, cleaned))) fails.push(`Broken abs path in ${rel}:${idx + 1} -> ${cleaned}`);
        }
        for (const m of line.matchAll(/(?<![a-z0-9-])(config\/(?:skills|archive\/skills|agents)\/[a-z0-9._\/-]+\.(?:md|js|py))/gi)) {
          const cleaned = m[1];
          if (cleaned.includes('<') || cleaned.includes('*')) continue;
          if (!fs.existsSync(path.join(GEMINI_ROOT, cleaned))) fails.push(`Broken config path in ${rel}:${idx + 1} -> ${cleaned}`);
        }
      });
    }
    pushCase('arch-015', 'Zero broken absolute/config paths and zero retired skill/doc/hook names across rules, router, agents, and skills', fails.slice(0, 15));
  }

  // arch-016: Anti-fragmentation & reference hygiene across custom skills (<= 16 refs/skill, >= 15 non-empty lines, LF only)
  {
    const fails = [];
    for (const sk of skills) {
      if (sk === 'antislop-ui') continue; // upstream impeccable engine manages reference/
      const rDir = path.join(skillsRoot, sk, 'references');
      if (!fs.existsSync(rDir)) continue;
      const mdFiles = fs.readdirSync(rDir).filter(f => f.endsWith('.md')).sort();
      if (mdFiles.length > 16) {
        fails.push(`Skill ${sk} exceeds <= 16 reference cap (${mdFiles.length} refs; consolidate semantically)`);
      }
      for (const f of mdFiles) {
        const raw = fs.readFileSync(path.join(rDir, f), 'utf8');
        if (raw.includes('\r\n')) fails.push(`CRLF line endings in ${sk}/references/${f}`);
        const nonEmpty = raw.split(/\r?\n/).filter(l => l.trim().length > 0).length;
        if (nonEmpty < 15) fails.push(`Micro-reference fragment (${nonEmpty} lines < 15): ${sk}/references/${f}`);
      }
    }
    pushCase('arch-016', 'Custom skill reference hygiene: <= 16 refs/skill, >= 15 non-empty lines/ref, zero CRLF', fails.slice(0, 15));
  }

  return cases;
}

function classifyTestCase(testCase) {
  const types = new Set((testCase.assertions || []).map(a => a.type));
  if (types.has('command_behavior') || types.has('hooks_integrity')) return 'behavioral';
  if (types.has('node_syntax_check')) return 'syntax';
  return 'doc_lint';
}

async function runBenchmark(suiteFilter = 'all', k = 1, verbose = false, allowPrune = false) {
  if (!fs.existsSync(BENCHMARK_DIR)) {
    console.error(`${C.red}Benchmark directory not found: ${BENCHMARK_DIR}${C.reset}`);
    process.exit(1);
  }

  const runArchOnly = suiteFilter === 'arch';
  const files = fs.readdirSync(BENCHMARK_DIR).filter(f => f.endsWith('.jsonl')).sort();
  const suitesToRun = runArchOnly ? [] : files.filter(f => {
    if (suiteFilter === 'all') return true;
    return f.startsWith(suiteFilter);
  });

  if (!runArchOnly && suitesToRun.length === 0) {
    console.error(`${C.yellow}No benchmark suites matched filter: ${suiteFilter}${C.reset}`);
    process.exit(1);
  }

  console.log(`\n${C.bold}${C.cyan}=== RUNNING AGENT BENCHMARK & ARCHITECTURE GATE (pass^${k}) ===${C.reset}`);
  console.log(`Suites: ${[...suitesToRun, ...(suiteFilter === 'all' || runArchOnly ? ['architecture-integrity'] : [])].join(', ')}\n`);

  const history = loadHistory();
  const cleanBaseline = getCleanBaseline(history);
  const previousPassedIds = new Set(cleanBaseline ? cleanBaseline.passed_ids : []);

  const runStartMs = Date.now();
  let totalCases = 0;
  let passedCases = 0;
  let regressions = [];
  let removedIds = [];
  let currentRunPassedIds = [];
  const seenIds = new Set();
  const breakdown = { behavioral: { pass: 0, total: 0 }, syntax: { pass: 0, total: 0 }, doc_lint: { pass: 0, total: 0 } };

  for (const suiteFile of suitesToRun) {
    const suitePath = path.join(BENCHMARK_DIR, suiteFile);
    const lines = fs.readFileSync(suitePath, 'utf8').split(/\r?\n/).filter(l => l.trim().length > 0);

    console.log(`${C.bold}📁 Suite: ${suiteFile} (${lines.length} cases)${C.reset}`);

    for (const line of lines) {
      totalCases++;
      try {
        const testCase = JSON.parse(line);
        const cls = classifyTestCase(testCase);
        breakdown[cls].total++;

        // Guard 1: Mandatory unique string ID
        if (!testCase.id || typeof testCase.id !== 'string' || !testCase.id.trim()) {
          console.log(`  ${C.red}✖ [FAIL]${C.reset} <missing-id> - Test case missing valid string id`);
          continue;
        }
        if (seenIds.has(testCase.id)) {
          console.log(`  ${C.red}✖ [FAIL]${C.reset} ${testCase.id} - Duplicate test ID detected across benchmark suites`);
          continue;
        }
        seenIds.add(testCase.id);

        // Guard 2: behavioral.jsonl forbids pure prose-lock / doc-lint cases
        if (suiteFile === 'behavioral.jsonl' && cls !== 'behavioral') {
          console.log(`  ${C.red}✖ [FAIL]${C.reset} ${testCase.id} - behavioral.jsonl rejects non-behavioral (${cls}) assertions`);
          continue;
        }

        let passCount = 0;
        let lastResult = null;
        for (let trial = 1; trial <= k; trial++) {
          lastResult = evaluateTestCase(testCase, verbose);
          if (lastResult.passed) passCount++;
        }

        if (passCount === k) {
          passedCases++;
          breakdown[cls].pass++;
          currentRunPassedIds.push(testCase.id);
          console.log(`  ${C.green}✔ [PASS]${C.reset} ${testCase.id} - ${C.dim}${testCase.description}${C.reset}`);
        } else {
          console.log(`  ${C.red}✖ [FAIL]${C.reset} ${testCase.id} - ${testCase.description} (${passCount}/${k} trials)`);
          lastResult.failures.forEach(f => console.log(`      ${C.red}└─ ${f}${C.reset}`));
          if (previousPassedIds.has(testCase.id)) {
            regressions.push({ id: testCase.id, desc: testCase.description });
          }
        }
      } catch (err) {
        console.error(`  ${C.red}✖ [PARSE ERROR]${C.reset}: ${err.message}`);
      }
    }
    console.log();
  }

  if (suiteFilter === 'all' || runArchOnly) {
    const archTotals = new Map();
    for (let trial = 1; trial <= k; trial++) {
      const archCases = await runArchitectureChecks();
      for (const c of archCases) {
        const rec = archTotals.get(c.id) || { id: c.id, description: c.description, passCount: 0, failures: [] };
        if (c.passed) rec.passCount++;
        else rec.failures = c.failures;
        archTotals.set(c.id, rec);
      }
    }
    console.log(`${C.bold}🏛️ Suite: architecture-integrity (${archTotals.size} live gates)${C.reset}`);
    for (const rec of archTotals.values()) {
      totalCases++;
      breakdown.behavioral.total++;
      if (seenIds.has(rec.id)) {
        console.log(`  ${C.red}✖ [FAIL]${C.reset} ${rec.id} - Duplicate arch test ID detected`);
        continue;
      }
      seenIds.add(rec.id);
      if (rec.passCount === k) {
        passedCases++;
        breakdown.behavioral.pass++;
        currentRunPassedIds.push(rec.id);
        console.log(`  ${C.green}✔ [PASS]${C.reset} ${rec.id} - ${C.dim}${rec.description}${C.reset}`);
      } else {
        console.log(`  ${C.red}✖ [FAIL]${C.reset} ${rec.id} - ${rec.description} (${rec.passCount}/${k} trials)`);
        rec.failures.forEach(f => console.log(`      ${C.red}└─ ${f}${C.reset}`));
        if (previousPassedIds.has(rec.id)) {
          regressions.push({ id: rec.id, desc: rec.description });
        }
      }
    }
    console.log();
  }

  // Guard 3: Anti-Silent-Deletion (on full suite runs, compare against last clean baseline)
  if (suiteFilter === 'all' && previousPassedIds.size > 0) {
    for (const prevId of previousPassedIds) {
      if (!seenIds.has(prevId)) {
        removedIds.push(prevId);
      }
    }
  }
  const unauthorizedRemovals = allowPrune ? [] : removedIds;

  const passPercentage = totalCases > 0 ? ((passedCases / totalCases) * 100).toFixed(1) : '0.0';
  const durationMs = Date.now() - runStartMs;

  console.log(`${C.bold}${C.cyan}======================================================${C.reset}`);
  console.log(`${C.bold}📊 BENCHMARK SCORECARD${C.reset}`);
  console.log(`${C.bold}${C.cyan}======================================================${C.reset}`);
  console.log(`- Total Test Cases       : ${totalCases} (${durationMs} ms)`);
  console.log(`- Passed Cases           : ${passedCases} / ${totalCases} (${passPercentage}%)`);
  console.log(`- Behavioral & Integrity : ${breakdown.behavioral.pass} / ${breakdown.behavioral.total}`);
  console.log(`- Syntax Checks          : ${breakdown.syntax.pass} / ${breakdown.syntax.total}`);
  console.log(`- Doc-Lint (Prose)       : ${breakdown.doc_lint.pass} / ${breakdown.doc_lint.total}`);
  console.log(`- Trials per Case        : pass^${k}`);
  console.log(`- Regressions            : ${regressions.length === 0 ? C.green + '0 (Clean)' + C.reset : C.red + regressions.length + ' detected!' + C.reset}`);
  console.log(`- Removed from Baseline  : ${removedIds.length === 0 ? C.green + '0' + C.reset : (allowPrune ? C.yellow + removedIds.length + ' (Authorized via --allow-prune)' + C.reset : C.red + removedIds.length + ' (BLOCKED! Pass --allow-prune if intentional)' + C.reset)}`);

  if (regressions.length > 0) {
    console.log(`\n${C.bold}${C.red}⚠️ REGRESSION ALERTS:${C.reset}`);
    regressions.forEach(r => console.log(`  - ${r.id}: ${r.desc}`));
  }

  if (removedIds.length > 0) {
    console.log(`\n${C.bold}${allowPrune ? C.yellow : C.red}${allowPrune ? 'ℹ️ PRUNED TEST IDS (AUTHORIZED):' : '🚨 UNAUTHORIZED TEST DELETION DETECTED:'}${C.reset}`);
    removedIds.forEach(id => console.log(`  - ${id}`));
  }

  const isClean = regressions.length === 0 && unauthorizedRemovals.length === 0 && passedCases === totalCases && totalCases > 0;

  if (suiteFilter === 'all') {
    const runRecord = {
      timestamp: new Date().toISOString(),
      suite_filter: suiteFilter,
      k,
      total: totalCases,
      passed: passedCases,
      pass_percentage: parseFloat(passPercentage),
      regressions: regressions.length,
      removed: unauthorizedRemovals.length,
      pruned_authorized: allowPrune ? removedIds.length : 0,
      clean: isClean,
      passed_ids: currentRunPassedIds
    };
    if (isClean) {
      history.last_clean_baseline = runRecord;
    }
    history.runs.push(runRecord);
    if (history.runs.length > 50) history.runs.shift();
    saveHistory(history);
    console.log(`\n${C.dim}History updated at: ${HISTORY_FILE}${C.reset}\n`);
  }

  if (!isClean) {
    process.exit(1);
  }
}

function showScorecard() {
  const history = loadHistory();
  if (history.runs.length === 0) {
    console.log(`${C.yellow}No benchmark history recorded yet. Run 'node bench-runner.js run' first.${C.reset}`);
    return;
  }

  console.log(`\n${C.bold}${C.cyan}=== HISTORICAL BENCHMARK SCORECARD ===${C.reset}\n`);
  console.log('| Timestamp | Total | Passed | Pass Rate | Regressions | Removed |');
  console.log('|---|---|---|---|---|---|');
  history.runs.slice(-10).forEach(r => {
    const time = r.timestamp.replace('T', ' ').substring(0, 19);
    console.log(`| ${time} | ${r.total} | ${r.passed} | ${r.pass_percentage}% | ${r.regressions} | ${r.removed || 0} |`);
  });
  console.log();
}

const args = process.argv.slice(2);
const command = args[0] || 'help';

let suite = 'all';
let k = 1;
let verbose = false;
let allowPrune = false;

for (let i = 1; i < args.length; i++) {
  if (args[i] === '--suite') {
    if (!args[i + 1] || args[i + 1].startsWith('--')) {
      console.error(`${C.red}Missing value for --suite${C.reset}`);
      process.exit(1);
    }
    suite = args[++i];
  } else if (args[i] === '--k') {
    const parsedK = Number(args[++i]);
    if (!Number.isInteger(parsedK) || parsedK < 1 || parsedK > 20) {
      console.error(`${C.red}Invalid --k value (must be an integer 1..20)${C.reset}`);
      process.exit(1);
    }
    k = parsedK;
  } else if (args[i] === '--verbose') {
    verbose = true;
  } else if (args[i] === '--allow-prune') {
    allowPrune = true;
  } else {
    console.error(`${C.red}Unknown argument: ${args[i]}${C.reset}`);
    process.exit(1);
  }
}

(async () => {
  switch (command) {
    case 'run':
      await runBenchmark(suite, k, verbose, allowPrune);
      break;
    case 'verify-arch':
      await runBenchmark('arch', k, verbose, allowPrune);
      break;
    case 'audit':
      runAudit();
      break;
    case 'scorecard':
      showScorecard();
      break;
    case 'help':
    default:
      printHelp();
      break;
  }
})().catch(err => {
  console.error(`${C.red}Benchmark runner error: ${err.message}${C.reset}`);
  process.exit(1);
});
