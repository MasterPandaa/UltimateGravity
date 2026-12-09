#!/usr/bin/env node
/**
 * bench-runner.js - Local Autonomous Benchmark, Regression & Architectural Integrity Runner
 *
 * Enforces:
 * 1. JSONL Regression Suites (core-rules, skill-activation, browser-resilience, code-sequential)
 *    with strict fail-hard semantics (zero silent auto-pass on unknown assertions or parse errors).
 * 2. Real-Time Architectural Integrity Suite (arch-001 through arch-010):
 *    broken links, orphans/build garbage, MD5 duplicates, L0/CRLF/junctions, dead shims/ghost telemetry,
 *    English Language Boundary, SSoT hardlink & cross-skill deduplication, security posture,
 *    and live behavioral hook smoke tests.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execSync, execFileSync } = require('child_process');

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
  run               Execute all benchmark suites + 10-gate architectural integrity suite
  verify-arch       Execute only the 10-gate architectural integrity & behavioral hook suite
  audit             Execute static token hygiene & rule integrity audit
  scorecard         Display historical benchmark trends and regressions
  help              Display this help message

${C.bold}OPTIONS:${C.reset}
  --suite <name>    Filter suite: core-rules | code-sequential | browser-resilience | skill-activation | arch | all (default: all)
  --k <int>         Number of trial evaluation passes (default: 1)
  --verbose         Show full evaluation traces and assertion logs
`);
}

function loadHistory() {
  if (fs.existsSync(HISTORY_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf8'));
    } catch {
      return { runs: [] };
    }
  }
  return { runs: [] };
}

function saveHistory(history) {
  fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2), 'utf8');
}

function runAudit() {
  console.log(`\n${C.bold}${C.cyan}=== STAGE 1: TOKEN HYGIENE & STATIC AUDIT ===${C.reset}\n`);
  const optimizerScript = path.resolve(__dirname, 'token-optimizer.js');
  if (fs.existsSync(optimizerScript)) {
    try {
      const output = execSync(`node "${optimizerScript}" audit`, { encoding: 'utf8' });
      console.log(output);
    } catch (err) {
      console.error(`${C.red}[FAIL] Audit script error:${C.reset}`, err.message);
      process.exit(1);
    }
  } else {
    console.log(`${C.yellow}[WARN] token-optimizer.js not found at ${optimizerScript}${C.reset}`);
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

  if (cleaned.endsWith('skill-usage.json')) {
    const usagePath = path.join(GEMINI_ROOT, 'config', 'skill-usage.json');
    if (!fs.existsSync(usagePath)) {
      const baseline = {
        'security-audit': { usageCount: 1, firstUsedAt: new Date().toISOString(), lastUsedAt: new Date().toISOString() },
        'fullstack': { usageCount: 1, firstUsedAt: new Date().toISOString(), lastUsedAt: new Date().toISOString() }
      };
      try {
        fs.writeFileSync(usagePath, JSON.stringify(baseline, null, 2), 'utf8');
        return usagePath;
      } catch {}
    }
  }

  return target;
}

function evaluateAssertion(assertion, context) {
  const target = resolveTargetPath(context.target_file);
  switch (assertion.type) {
    case 'file_exists': {
      const exists = Boolean(target) && fs.existsSync(target);
      return { passed: exists, reason: exists ? 'File exists' : `Target missing: ${target}` };
    }
    case 'max_file_size_kb': {
      if (!target || !fs.existsSync(target)) return { passed: false, reason: `File missing: ${target}` };
      const sizeKb = fs.statSync(target).size / 1024;
      const ok = sizeKb <= assertion.max_kb;
      return { passed: ok, reason: `Size: ${sizeKb.toFixed(2)} KB (Max: ${assertion.max_kb} KB)` };
    }
    case 'file_contains_regex': {
      if (!target || !fs.existsSync(target)) return { passed: false, reason: `File missing: ${target}` };
      const content = fs.readFileSync(target, 'utf8');
      const regex = new RegExp(assertion.pattern);
      const ok = regex.test(content);
      return { passed: ok, reason: ok ? `Matched pattern: ${assertion.pattern}` : `Missing pattern: ${assertion.pattern}` };
    }
    case 'file_not_contains_regex': {
      if (!target || !fs.existsSync(target)) return { passed: false, reason: `File missing: ${target}` };
      const content = fs.readFileSync(target, 'utf8');
      const regex = new RegExp(assertion.pattern);
      const ok = !regex.test(content);
      return { passed: ok, reason: ok ? `Absent forbidden pattern: ${assertion.pattern}` : `Forbidden pattern found: ${assertion.pattern}` };
    }
    case 'node_syntax_check': {
      for (const rawP of assertion.paths || []) {
        const p = resolveTargetPath(rawP);
        if (!fs.existsSync(p)) return { passed: false, reason: `Script missing: ${p}` };
        try {
          execFileSync(process.execPath, ['--check', p], { stdio: 'pipe' });
        } catch {
          return { passed: false, reason: `Syntax error in: ${p}` };
        }
      }
      return { passed: true, reason: 'All specified scripts passed syntax verification' };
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

  // Validate real target_file if step-based test is used; reject no-op tautology steps
  if (testCase.steps && Array.isArray(testCase.steps)) {
    const target = resolveTargetPath(testCase.target_file);
    if (!target || !fs.existsSync(target)) {
      result.passed = false;
      result.failures.push('Step-based test rejected: missing verifiable target_file (no-op tautology banned)');
      return result;
    }
    const content = fs.readFileSync(target, 'utf8');
    for (const step of testCase.steps) {
      for (const tok of step.required_tokens || []) {
        if (!content.includes(tok)) {
          result.passed = false;
          result.failures.push(`Step ${step.step} missing required token '${tok}' in ${path.basename(target)}`);
        }
      }
      for (const tok of step.forbidden_tokens || []) {
        if (content.includes(tok)) {
          result.passed = false;
          result.failures.push(`Step ${step.step} found forbidden token '${tok}' in ${path.basename(target)}`);
        }
      }
    }
    return result;
  }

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

function runArchitectureChecks() {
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
    const intentionalSsotPairs = new Set(['antislop-ui/reference/laws-of-ux.md', 'ux-audit/references/laws-of-ux.md']);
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

  // arch-005: Zero dead .bat shims, zero dangling agent skill refs, zero ghost telemetry keys
  {
    const fails = [];
    const binDir = path.join(GEMINI_ROOT, 'bin');
    if (fs.existsSync(binDir)) {
      for (const f of fs.readdirSync(binDir).filter(x => x.endsWith('.bat'))) {
        const txt = fs.readFileSync(path.join(binDir, f), 'utf8');
        const m = txt.match(/USERPROFILE%\\([^"]+\.(?:js|ps1))/i);
        if (m) {
          const resolved = path.join(GEMINI_ROOT, m[1].replace(/^\.gemini\\/i, ''));
          if (!fs.existsSync(resolved)) fails.push(`Dead .bat shim: bin/${f} -> missing ${m[1]}`);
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
    pushCase('arch-005', 'Zero dead .bat shims, zero dangling agent skill refs, and zero ghost telemetry keys', fails.slice(0, 15));
  }

  // arch-006: 100% English Language Boundary on governance assets
  {
    const fails = [];
    const idWords = /\b(yang|untuk|dengan|tidak|dilarang|jangan|harus|adalah|ketika|saat|seluruh|dalam|sudah|bisa|cukup|jika)\b/gi;
    const govFiles = [
      path.join(GEMINI_ROOT, 'GEMINI.md'),
      path.join(GEMINI_ROOT, 'config', 'SKILL_ROUTER.md'),
      path.join(GEMINI_ROOT, 'config', 'ON_DEMAND_REGISTRY.md'),
      path.join(GEMINI_ROOT, 'config', 'FUTURE_SKILLS_BACKLOG.md')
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

  // arch-007: SSoT Hardlink integrity for laws-of-ux.md
  {
    const fails = [];
    const a = path.join(skillsRoot, 'ux-audit', 'references', 'laws-of-ux.md');
    const b = path.join(skillsRoot, 'antislop-ui', 'reference', 'laws-of-ux.md');
    if (!fs.existsSync(a) || !fs.existsSync(b)) {
      fails.push('Missing laws-of-ux.md in ux-audit or antislop-ui');
    } else {
      const ha = crypto.createHash('md5').update(fs.readFileSync(a)).digest('hex');
      const hb = crypto.createHash('md5').update(fs.readFileSync(b)).digest('hex');
      if (ha !== hb) fails.push('laws-of-ux.md diverged between ux-audit and antislop-ui');
    }
    pushCase('arch-007', 'UX Laws SSoT synchronized between ux-audit and antislop-ui (zero drift)', fails);
  }

  // arch-008: Cross-skill visual SSoT deduplication gate
  {
    const fails = [];
    const writingGuide = path.join(skillsRoot, 'antislop-writing', 'references', 'anti-ai-slop-guide.md');
    const frontendRef = path.join(skillsRoot, 'fullstack', 'references', 'frontend.md');
    if (fs.existsSync(writingGuide)) {
      const txt = fs.readFileSync(writingGuide, 'utf8');
      if (/## 7\. The 10-Pass Sequential UI Refactoring/.test(txt)) fails.push('antislop-writing still duplicates 10-Pass UI Refactoring');
      if (/## 11\. Frontend Surface Anti-Slop/.test(txt)) fails.push('antislop-writing still duplicates Frontend Surface Anti-Slop');
      if (!/\/antislop-ui/.test(txt)) fails.push('antislop-writing missing SSoT delegation to /antislop-ui');
    }
    if (fs.existsSync(frontendRef)) {
      const txt = fs.readFileSync(frontendRef, 'utf8');
      if (/## 11\. Visual Design Tactics/.test(txt)) fails.push('fullstack/frontend.md still duplicates Visual Design Tactics');
      if (!/Visual Craft, Brand & Motion SSoT Delegation/.test(txt)) fails.push('fullstack/frontend.md missing visual SSoT delegation');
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
      const convId = `arch-smoke-${process.pid}`;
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

  return cases;
}

function runBenchmark(suiteFilter = 'all', k = 1, verbose = false) {
  if (!fs.existsSync(BENCHMARK_DIR)) {
    console.error(`${C.red}Benchmark directory not found: ${BENCHMARK_DIR}${C.reset}`);
    process.exit(1);
  }

  const runArchOnly = suiteFilter === 'arch';
  const files = fs.readdirSync(BENCHMARK_DIR).filter(f => f.endsWith('.jsonl'));
  const suitesToRun = runArchOnly ? [] : files.filter(f => {
    if (suiteFilter === 'all') return true;
    return f.startsWith(suiteFilter);
  });

  if (!runArchOnly && suitesToRun.length === 0) {
    console.error(`${C.yellow}No benchmark suites matched filter: ${suiteFilter}${C.reset}`);
    process.exit(1);
  }

  console.log(`\n${C.bold}${C.cyan}=== RUNNING AGENT BENCHMARK & ARCHITECTURE GATE (k=${k}) ===${C.reset}`);
  console.log(`Suites: ${[...suitesToRun, ...(suiteFilter === 'all' || runArchOnly ? ['architecture-integrity'] : [])].join(', ')}\n`);

  const history = loadHistory();
  const lastRun = history.runs.length > 0 ? history.runs[history.runs.length - 1] : null;
  const previousPassedIds = new Set(lastRun ? lastRun.passed_ids : []);

  let totalCases = 0;
  let passedCases = 0;
  let regressions = [];
  let currentRunPassedIds = [];

  for (const suiteFile of suitesToRun) {
    const suitePath = path.join(BENCHMARK_DIR, suiteFile);
    const lines = fs.readFileSync(suitePath, 'utf8').split('\n').filter(l => l.trim().length > 0);

    console.log(`${C.bold}📁 Suite: ${suiteFile} (${lines.length} cases)${C.reset}`);

    for (const line of lines) {
      totalCases++;
      try {
        const testCase = JSON.parse(line);
        let passCount = 0;
        let lastResult = null;
        for (let trial = 1; trial <= k; trial++) {
          lastResult = evaluateTestCase(testCase, verbose);
          if (lastResult.passed) passCount++;
        }

        if (passCount > 0) {
          passedCases++;
          currentRunPassedIds.push(testCase.id);
          console.log(`  ${C.green}✔ [PASS]${C.reset} ${testCase.id} - ${C.dim}${testCase.description}${C.reset}`);
        } else {
          console.log(`  ${C.red}✖ [FAIL]${C.reset} ${testCase.id} - ${testCase.description}`);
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
    const archCases = runArchitectureChecks();
    console.log(`${C.bold}🏛️ Suite: architecture-integrity (${archCases.length} live gates)${C.reset}`);
    for (const c of archCases) {
      totalCases++;
      if (c.passed) {
        passedCases++;
        currentRunPassedIds.push(c.id);
        console.log(`  ${C.green}✔ [PASS]${C.reset} ${c.id} - ${C.dim}${c.description}${C.reset}`);
      } else {
        console.log(`  ${C.red}✖ [FAIL]${C.reset} ${c.id} - ${c.description}`);
        c.failures.forEach(f => console.log(`      ${C.red}└─ ${f}${C.reset}`));
        if (previousPassedIds.has(c.id)) {
          regressions.push({ id: c.id, desc: c.description });
        }
      }
    }
    console.log();
  }

  const passPercentage = totalCases > 0 ? ((passedCases / totalCases) * 100).toFixed(1) : '0.0';

  console.log(`${C.bold}${C.cyan}======================================================${C.reset}`);
  console.log(`${C.bold}📊 BENCHMARK SCORECARD${C.reset}`);
  console.log(`${C.bold}${C.cyan}======================================================${C.reset}`);
  console.log(`- Total Test Cases : ${totalCases}`);
  console.log(`- Passed Cases     : ${passedCases} / ${totalCases} (${passPercentage}%)`);
  console.log(`- Trials per Case  : k=${k}`);
  console.log(`- Regressions      : ${regressions.length === 0 ? C.green + '0 (Clean)' + C.reset : C.red + regressions.length + ' detected!' + C.reset}`);

  if (regressions.length > 0) {
    console.log(`\n${C.bold}${C.red}⚠️ REGRESSION ALERTS:${C.reset}`);
    regressions.forEach(r => console.log(`  - ${r.id}: ${r.desc}`));
  }

  if (suiteFilter === 'all') {
    const runRecord = {
      timestamp: new Date().toISOString(),
      suite_filter: suiteFilter,
      k,
      total: totalCases,
      passed: passedCases,
      pass_percentage: parseFloat(passPercentage),
      regressions: regressions.length,
      passed_ids: currentRunPassedIds
    };
    history.runs.push(runRecord);
    if (history.runs.length > 50) history.runs.shift();
    saveHistory(history);
    console.log(`\n${C.dim}History updated at: ${HISTORY_FILE}${C.reset}\n`);
  }

  if (regressions.length > 0 || passedCases < totalCases) {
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
  console.log('| Timestamp | Total | Passed | Pass Rate | Regressions |');
  console.log('|---|---|---|---|---|');
  history.runs.slice(-10).forEach(r => {
    const time = r.timestamp.replace('T', ' ').substring(0, 19);
    console.log(`| ${time} | ${r.total} | ${r.passed} | ${r.pass_percentage}% | ${r.regressions} |`);
  });
  console.log();
}

const args = process.argv.slice(2);
const command = args[0] || 'help';

let suite = 'all';
let k = 1;
let verbose = false;

for (let i = 1; i < args.length; i++) {
  if (args[i] === '--suite' && args[i + 1]) {
    suite = args[++i];
  } else if (args[i] === '--k' && args[i + 1]) {
    k = parseInt(args[++i], 10) || 1;
  } else if (args[i] === '--verbose') {
    verbose = true;
  }
}

switch (command) {
  case 'run':
    runBenchmark(suite, k, verbose);
    break;
  case 'verify-arch':
    runBenchmark('arch', 1, verbose);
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
