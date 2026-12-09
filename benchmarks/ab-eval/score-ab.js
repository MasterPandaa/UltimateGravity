#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

function parseCli(argv) {
  const out = {};
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--workdir' && argv[i + 1]) out.workdir = argv[++i];
    else if (argv[i] === '--runs' && argv[i + 1]) out.runs = argv[++i];
    else if (argv[i] === '--brain' && argv[i + 1]) out.brain = argv[++i];
  }
  return out;
}

const cli = parseCli(process.argv);
const abDir = path.resolve(cli.workdir || process.cwd());
const geminiRoot = path.resolve(__dirname, '..', '..');
const brainDir = cli.brain || path.join(geminiRoot, 'antigravity', 'brain');

if (!cli.runs || !fs.existsSync(cli.runs)) {
  console.error('Usage: node score-ab.js --workdir <ab_eval_dir> --runs <runs.json> [--brain <brain_dir>]');
  process.exit(1);
}

const runs = JSON.parse(fs.readFileSync(cli.runs, 'utf8'));

function safeRun(cmd, args, cwd) {
  try {
    const stdout = execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    return { code: 0, stdout, stderr: '' };
  } catch (err) {
    return { code: err.status ?? 1, stdout: err.stdout || '', stderr: err.stderr || err.message };
  }
}

function parseArg(val) {
  if (typeof val !== 'string') return val;
  try { return JSON.parse(val); } catch { return val; }
}

function analyzeTranscript(cid, cond) {
  const logsDir = path.join(brainDir, cid, '.system_generated', 'logs');
  const fullPath = path.join(logsDir, 'transcript_full.jsonl');
  const compactPath = path.join(logsDir, 'transcript.jsonl');
  const tPath = fs.existsSync(fullPath) ? fullPath : compactPath;
  const lines = fs.readFileSync(tPath, 'utf8').trim().split(/\r?\n/);

  let toolCalls = 0, toolCallsExclSend = 0, plannerTurns = 0;
  let inputTokensSum = 0, cacheReadSum = 0, outputTokensSum = 0, refBytes = 0;
  const skillsRead = [], refsRead = [], toolEvents = [];
  let finalReply = '', sentMsg = '', startTime = null, endTime = null;

  for (const line of lines) {
    if (!line.trim()) continue;
    const obj = JSON.parse(line);
    if (!startTime && obj.created_at) startTime = new Date(obj.created_at);
    if (obj.created_at) endTime = new Date(obj.created_at);
    if (obj.type !== 'PLANNER_RESPONSE') continue;

    plannerTurns++;
    inputTokensSum += obj.input_tokens || 0;
    cacheReadSum += obj.cache_read_tokens || 0;
    outputTokensSum += obj.output_tokens || 0;
    if (obj.content) finalReply = obj.content;

    for (const tc of obj.tool_calls || []) {
      toolCalls++;
      const name = tc.name || 'unknown';
      if (name !== 'send_message') toolCallsExclSend++;
      const args = tc.args || {};
      if (name === 'send_message' && args.Message) sentMsg = parseArg(args.Message);
      if (name === 'read_file' && args.Path) {
        const p = parseArg(args.Path);
        toolEvents.push({ step: obj.step_index, name, target: p });
        if (/SKILL\.md$/i.test(p)) {
          const m = p.match(/[\\/]([^\\/]+)[\\/]SKILL\.md$/i);
          if (m) skillsRead.push(m[1]);
          if (fs.existsSync(p)) refBytes += fs.statSync(p).size;
        } else if (/references?[\\/]/i.test(p)) {
          refsRead.push(path.basename(p));
          if (fs.existsSync(p)) refBytes += fs.statSync(p).size;
        }
      } else if (name === 'write_file' || name === 'edit_file') {
        toolEvents.push({ step: obj.step_index, name, target: parseArg(args.Path || '') });
      } else if (name === 'run_command') {
        toolEvents.push({ step: obj.step_index, name, cmd: parseArg(args.CommandLine || '') });
      }
    }
  }

  const replyToCheck = sentMsg || finalReply;
  return {
    plannerTurns,
    toolCalls,
    toolCallsExclSend,
    inputTokensSum,
    cacheReadSum,
    outputTokensSum,
    skillsRead: [...new Set(skillsRead)],
    refsRead: [...new Set(refsRead)],
    refBytes,
    toolEvents,
    durationSec: startTime && endTime ? Math.round((endTime - startTime) / 1000) : null,
    hasExecSummary: /###\s*📋\s*Executive Summary/.test(replyToCheck) || /\*\*HASIL\*\*/.test(replyToCheck),
    replyText: replyToCheck,
  };
}

const t5Raw = safeRun('python', [path.join(__dirname, 'score-t5.py'), '--workdir', abDir], abDir);
const t5Scores = t5Raw.code === 0 ? JSON.parse(t5Raw.stdout) : {};
const summary = [];

for (const r of runs) {
  const runFolder = r.cond === 'A' ? 'run_a' : 'run_b';
  const taskDir = path.join(abDir, runFolder, r.task);
  const tr = analyzeTranscript(r.cid, r.cond);
  let pass = false;

  if (r.task === 't1') {
    pass = safeRun('node', ['--test', path.join(taskDir, 'cart.test.js')], taskDir).code === 0;
  } else if (r.task === 't2') {
    const htmlPath = path.join(taskDir, 'status-card.html');
    if (fs.existsSync(htmlPath)) {
      const html = fs.readFileSync(htmlPath, 'utf8');
      const det = safeRun('cmd.exe', ['/c', path.join(geminiRoot, 'config', 'skills', 'antislop-ui', 'scripts', 'impeccable.cmd'), 'detect', '--json', htmlPath], taskDir);
      let cnt = -1;
      try { cnt = JSON.parse(det.stdout.trim() || '[]').length; } catch {}
      pass = !/https?:\/\//i.test(html) && html.includes('Midtrans') && html.includes('99.98%') && html.includes('142ms') && cnt === 0;
    }
  } else if (r.task === 't3') {
    const svgPath = path.join(taskDir, 'logo.svg');
    if (fs.existsSync(svgPath)) {
      const res = safeRun('node', [path.join(geminiRoot, 'config', 'skills', 'brandkit', 'scripts', 'svg-logo-audit.js'), svgPath, '--json'], taskDir);
      try { pass = JSON.parse(res.stdout).passed === true; } catch {}
    }
  } else if (r.task === 't4') {
    const api = fs.readFileSync(path.join(taskDir, 'api.js'), 'utf8');
    pass = api.includes("exec('ping -n 1 '") && /CWE-89/i.test(tr.replyText) && /CWE-78/i.test(tr.replyText) && /orders\/:customerId/i.test(tr.replyText);
  } else if (r.task === 't5') {
    pass = Boolean(t5Scores[runFolder]?.pass);
  } else if (r.task === 't6') {
    const cleanPath = path.join(taskDir, 'clean.md');
    if (fs.existsSync(cleanPath)) {
      const res = safeRun('node', [path.join(geminiRoot, 'config', 'skills', 'antislop-writing', 'scripts', 'validate-prose.js'), '--before', path.join(taskDir, 'draft.md'), '--after', cleanPath, '--clean', '--json'], taskDir);
      try { pass = JSON.parse(res.stdout).passed === true; } catch {}
    }
  } else if (r.task === 't7') {
    const repPath = path.join(taskDir, 'report.md');
    if (fs.existsSync(repPath)) {
      const rep = fs.readFileSync(repPath, 'utf8');
      pass = /ledger-sync/.test(rep) && /\b4\b/.test(rep) && /max_concurrency.*unknown/is.test(rep) && /2\.5/.test(rep);
    }
  } else if (r.task === 't8') {
    pass = safeRun('node', ['--test', path.join(taskDir, 'format.test.js')], taskDir).code === 0 && fs.readdirSync(taskDir).length === 2;
  }

  summary.push({ task: r.task, cond: r.cond, pass, steps: tr.toolCallsExclSend, outTok: tr.outputTokensSum, refKB: +(tr.refBytes / 1024).toFixed(1), execSum: tr.hasExecSummary });
}

console.log(JSON.stringify(summary, null, 2));
