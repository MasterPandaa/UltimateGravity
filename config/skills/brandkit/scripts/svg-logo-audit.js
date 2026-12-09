#!/usr/bin/env node
/**
 * svg-logo-audit.js - Deterministic SVG Logo & 16px Legibility Auditor
 * Zero external dependencies (Node.js stdlib).
 *
 * Usage:
 *   node svg-logo-audit.js <file1.svg> [file2.svg ...] [--json]
 */

const fs = require('fs');
const path = require('path');

function auditSvg(filePath) {
  const issues = [];
  const warnings = [];
  if (!fs.existsSync(filePath)) {
    return { file: filePath, passed: false, issues: [`File not found: ${filePath}`], warnings };
  }
  const raw = fs.readFileSync(filePath, 'utf8');

  if (!/<svg[\s>]/i.test(raw) || !/<\/svg>/i.test(raw)) {
    issues.push('Invalid SVG root: missing opening <svg> or closing </svg> tag.');
  }

  const vbMatch = raw.match(/viewBox\s*=\s*["']([^"']+)["']/i);
  let vbSize = 24;
  if (!vbMatch) {
    issues.push('Missing viewBox attribute (required for crisp scaling across 16px-512px).');
  } else {
    const parts = vbMatch[1].trim().split(/[\s,]+/).map(Number);
    if (parts.length !== 4 || parts.some(Number.isNaN) || parts[2] <= 0 || parts[3] <= 0) {
      issues.push(`Malformed viewBox="${vbMatch[1]}". Expected "minX minY width height".`);
    } else {
      vbSize = Math.min(parts[2], parts[3]);
    }
  }

  if (/<image[\s>]/i.test(raw) || /data:image\//i.test(raw)) {
    issues.push('Embedded raster <image> or base64 bitmap detected; logos must be pure vector geometry.');
  }

  if (/<text[\s>]/i.test(raw)) {
    warnings.push('<text> element detected; convert logotype glyphs to outlined <path> so font fallback never breaks rendering.');
  }

  const primitiveMatches = raw.match(/<(path|rect|circle|ellipse|polygon|polyline|line)\b/gi) || [];
  if (primitiveMatches.length === 0) {
    issues.push('Zero vector primitives (<path>, <rect>, <circle>, etc.) found.');
  } else if (primitiveMatches.length > 14) {
    warnings.push(`High primitive count (${primitiveMatches.length} > 14): risk of muddiness at 16x16 favicon scale.`);
  }

  // Check stroke-width scaling at 16px equivalent (>= ~1px at 16px => stroke >= vbSize / 16)
  const minRecommendedStroke = vbSize / 16;
  for (const m of raw.matchAll(/stroke-width\s*=\s*["']([0-9.]+)["']/gi)) {
    const sw = parseFloat(m[1]);
    if (!Number.isNaN(sw) && sw > 0 && sw < minRecommendedStroke * 0.9) {
      warnings.push(`Thin stroke-width="${sw}" on viewBox ${vbSize} (renders < 0.9px at 16px favicon size; recommend >= ${minRecommendedStroke.toFixed(1)}).`);
    }
  }

  // Check excessive unrounded floating coordinates (> 2 decimal places)
  const noisyFloats = raw.match(/\d+\.\d{4,}/g) || [];
  if (noisyFloats.length > 10) {
    warnings.push(`Found ${noisyFloats.length} coordinates with >3 decimal places; round geometry to clean grid values (0-2 decimals).`);
  }

  return {
    file: path.resolve(filePath),
    viewBoxMinDimension: vbSize,
    primitiveCount: primitiveMatches.length,
    passed: issues.length === 0,
    issues,
    warnings
  };
}

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const targets = args.filter(a => a !== '--json' && !a.startsWith('-'));

if (targets.length === 0) {
  console.log('Usage: node svg-logo-audit.js <file.svg> [...] [--json]');
  process.exit(2);
}

const results = targets.map(auditSvg);
const allPassed = results.every(r => r.passed);

if (asJson) {
  console.log(JSON.stringify({ passed: allPassed, results }, null, 2));
} else {
  for (const r of results) {
    console.log(`[${r.passed ? 'PASS' : 'FAIL'}] ${r.file} (primitives=${r.primitiveCount}, viewBoxMin=${r.viewBoxMinDimension})`);
    r.issues.forEach(i => console.log(`  [ERROR] ${i}`));
    r.warnings.forEach(w => console.log(`  [WARN]  ${w}`));
  }
}

process.exit(allPassed ? 0 : 1);
