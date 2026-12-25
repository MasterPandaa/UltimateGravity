#!/usr/bin/env node
/**
 * Deterministic 5-Gate Prose Validator for /antislop-writing.
 * Checks: (1) Fact-Lock Preservation, (2) Banned AI-isms & Invisible Unicode,
 * (3) Sentence Burstiness (CV >= 0.35), (4) Lexical/Length Drift Guard,
 * and (5) Clause Redundancy Guard.
 */

'use strict';

const fs = require('fs');
const path = require('path');

const INVISIBLE_RE = /[\u00AD\u034F\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g;

const BANNED_PATTERNS = [
  'delve', 'tapestry', 'testament', 'beacon', 'symphony', 'underscore',
  'multifaceted', 'paradigm shift', 'holistic synergy', 'navigate the landscape',
  "in today's fast-paced", 'it is important to note', "it's worth noting",
  'harness the power of', 'plays a crucial role', 'game-changer',
  'supercharge', 'unleash', 'effortless', 'seamlessly', 'leveraging', 'robust',
  'great question', "i'd be happy to help", 'picture this', 'imagine a world',
  'plot twist', 'the best part?', 'the result?', 'as an ai'
];

function stripCodeBlocks(text) {
  return text.replace(/```[\s\S]*?```/g, ' ');
}

function extractFacts(text) {
  const prose = stripCodeBlocks(text);
  const patterns = [
    /https?:\/\/[^\s)>\]"']+/g,
    /`[^`\n]+`/g,
    /\b\d{4}-\d{2}-\d{2}\b/g,
    /[$€£¥]?\b\d+(?:[.,]\d+)*%?\b/g
  ];
  const facts = new Set();
  for (const re of patterns) {
    const matches = prose.match(re);
    if (matches) {
      for (const m of matches) facts.add(m.trim());
    }
  }
  return Array.from(facts);
}

function scanBanned(text) {
  const prose = stripCodeBlocks(text).toLowerCase();
  const hits = [];
  for (const phrase of BANNED_PATTERNS) {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const endsWord = /[a-z0-9]$/i.test(phrase);
    const re = new RegExp(`\\b${escaped}${endsWord ? '\\b' : ''}`, 'gi');
    const matches = prose.match(re);
    if (matches && matches.length > 0) {
      hits.push({ phrase, count: matches.length });
    }
  }
  return hits;
}

function scanInvisible(text) {
  const matches = text.match(INVISIBLE_RE);
  return matches ? matches.length : 0;
}

function measureBurstiness(text) {
  const prose = stripCodeBlocks(text)
    .replace(/^#{1,6}\s+.*$/gm, ' ')
    .replace(/^\s*[-*+]\s+/gm, '');
  const sentences = prose
    .split(/(?<=[.!?])\s+|\n{2,}/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && /[a-zA-Z0-9]/.test(s));

  const lengths = sentences.map((s) => s.split(/\s+/).filter(Boolean).length).filter((n) => n > 0);
  if (lengths.length < 4) {
    return { status: 'insufficient_length', sentenceCount: lengths.length, cv: null, pass: true };
  }
  const mean = lengths.reduce((a, b) => a + b, 0) / lengths.length;
  const variance = lengths.reduce((sum, n) => sum + (n - mean) ** 2, 0) / lengths.length;
  const stdev = Math.sqrt(variance);
  const cv = mean > 0 ? Number((stdev / mean).toFixed(3)) : 0;
  return {
    status: cv >= 0.35 ? 'varied' : 'monotonous',
    sentenceCount: lengths.length,
    minWords: Math.min(...lengths),
    maxWords: Math.max(...lengths),
    meanWords: Number(mean.toFixed(1)),
    cv,
    pass: cv >= 0.35
  };
}

function tokenizeWords(text) {
  return stripCodeBlocks(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function measureDrift(beforeText, afterText) {
  const beforeWords = tokenizeWords(beforeText);
  const afterWords = tokenizeWords(afterText);
  if (beforeWords.length === 0) {
    return { status: 'skipped', pass: true };
  }
  const setA = new Set(beforeWords);
  const setB = new Set(afterWords);
  let intersection = 0;
  for (const w of setA) {
    if (setB.has(w)) intersection++;
  }
  const union = new Set([...setA, ...setB]).size;
  const jaccard = union > 0 ? Number((intersection / union).toFixed(3)) : 1;
  const lengthRatio = Number((afterWords.length / beforeWords.length).toFixed(3));
  const pass = lengthRatio >= 0.5 && lengthRatio <= 1.5 && jaccard >= 0.25;
  return { status: pass ? 'bounded' : 'excessive_drift', lengthRatio, jaccard, pass };
}

function measureRedundancy(text, minCount = 3) {
  const cleaned = stripCodeBlocks(text)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/https?:\/\/[^\s)>\]"']+/g, ' ')
    .replace(/`[^`\n]+`/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  const tokens = cleaned
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 2);
  const counts = new Map();
  const n = 4;
  for (let i = 0; i <= tokens.length - n; i++) {
    const window = tokens.slice(i, i + n);
    if (window.every((t) => /^\d+$/.test(t))) continue;
    const key = window.join(' ');
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  const repeated = Array.from(counts.entries())
    .filter(([, count]) => count >= minCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([phrase, count]) => ({ phrase, count }));
  return {
    status: repeated.length === 0 ? 'clean' : 'repetitive',
    threshold: minCount,
    count: repeated.length,
    repeated,
    pass: repeated.length === 0
  };
}

function parseArgs(argv) {
  const args = { after: null, before: null, json: false, clean: false, strict: false };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--after' && argv[i + 1]) args.after = argv[++i];
    else if (a === '--before' && argv[i + 1]) args.before = argv[++i];
    else if (a === '--json') args.json = true;
    else if (a === '--clean') args.clean = true;
    else if (a === '--strict') args.strict = true;
    else if (!a.startsWith('--') && !args.after) args.after = a;
  }
  return args;
}

function readInput(target) {
  const raw = target === '-' ? fs.readFileSync(0, 'utf8') : fs.readFileSync(path.resolve(target), 'utf8');
  return raw.replace(/^\uFEFF/, '');
}

function main() {
  const args = parseArgs(process.argv);
  if (!args.after) {
    console.error('Usage: node validate-prose.js --after <file|-> [--before <file>] [--json] [--clean] [--strict]');
    process.exit(2);
  }

  let afterText = readInput(args.after);
  const invisibleCount = scanInvisible(afterText);

  if (args.clean && args.after !== '-' && invisibleCount > 0) {
    afterText = afterText.replace(INVISIBLE_RE, '');
    fs.writeFileSync(path.resolve(args.after), afterText, 'utf8');
  }

  const bannedHits = scanBanned(afterText);
  const burstiness = measureBurstiness(afterText);
  const redundancyCheck = measureRedundancy(afterText, args.strict ? 2 : 3);

  let factCheck = { status: 'skipped', missingFacts: [], pass: true };
  let driftCheck = { status: 'skipped', pass: true };

  if (args.before) {
    const beforeText = readInput(args.before);
    const lockedFacts = extractFacts(beforeText);
    const afterProse = stripCodeBlocks(afterText);
    const missingFacts = lockedFacts.filter((f) => !afterProse.includes(f));
    factCheck = {
      status: missingFacts.length === 0 ? 'preserved' : 'missing_facts',
      lockedCount: lockedFacts.length,
      missingFacts,
      pass: missingFacts.length === 0
    };
    driftCheck = measureDrift(beforeText, afterText);
  }

  const unicodePass = args.clean ? true : invisibleCount === 0;
  const hardPass = factCheck.pass && bannedHits.length === 0 && unicodePass;
  const softPass = !args.strict || (burstiness.pass && driftCheck.pass && redundancyCheck.pass);
  const passed = hardPass && softPass;

  const report = {
    passed,
    checks: {
      factCheck,
      bannedCheck: { count: bannedHits.length, hits: bannedHits, pass: bannedHits.length === 0 },
      unicodeCheck: { invisibleRemoved: args.clean ? invisibleCount : 0, invisibleFound: invisibleCount, pass: unicodePass },
      burstinessCheck: burstiness,
      driftCheck,
      redundancyCheck
    }
  };

  if (args.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`validate-prose: ${passed ? 'PASS' : 'FAIL'}`);
    console.log(`  facts      : ${factCheck.status} (missing=${factCheck.missingFacts.length})`);
    console.log(`  banned     : ${bannedHits.length} phrase(s)`);
    console.log(`  unicode    : ${invisibleCount} invisible char(s)`);
    console.log(`  burstiness : ${burstiness.status} (cv=${burstiness.cv}, n=${burstiness.sentenceCount})`);
    console.log(`  drift      : ${driftCheck.status}` + (driftCheck.lengthRatio ? ` (lenRatio=${driftCheck.lengthRatio}, jaccard=${driftCheck.jaccard})` : ''));
    console.log(`  redundancy : ${redundancyCheck.status} (repeats=${redundancyCheck.count}, threshold=${redundancyCheck.threshold})`);
  }

  process.exit(passed ? 0 : 1);
}

main();
