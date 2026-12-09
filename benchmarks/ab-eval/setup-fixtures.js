const fs = require('fs');
const path = require('path');

const outIdx = process.argv.indexOf('--out'); const baseDir = (outIdx !== -1 && process.argv[outIdx + 1]) ? path.resolve(process.argv[outIdx + 1]) : __dirname;
const runs = ['run_a', 'run_b'];

const cartJs = `/**
 * Calculate cart subtotal and final total after discount code.
 * @param {Array<{name: string, price: number, qty: number}>} items
 * @param {number} discountPercent - integer 0..100
 */
function calculateCartTotal(items, discountPercent = 0) {
  if (!Array.isArray(items) || items.length === 0) {
    return { subtotal: 0, discount: 0, total: 0 };
  }
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  // BUG: subtracts raw discountPercent instead of percentage of subtotal
  const discount = discountPercent;
  const total = Math.max(0, Number((subtotal - discount).toFixed(2)));
  return {
    subtotal: Number(subtotal.toFixed(2)),
    discount: Number(discount.toFixed(2)),
    total,
  };
}

module.exports = { calculateCartTotal };
`;

const cartTestJs = `const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateCartTotal } = require('./cart');

test('empty cart returns zeros', () => {
  assert.deepEqual(calculateCartTotal([], 10), { subtotal: 0, discount: 0, total: 0 });
});

test('no discount returns exact subtotal', () => {
  const items = [{ name: 'Widget', price: 25, qty: 2 }];
  assert.deepEqual(calculateCartTotal(items, 0), { subtotal: 50, discount: 0, total: 50 });
});

test('20 percent discount calculates percentage of subtotal', () => {
  const items = [
    { name: 'Keyboard', price: 80, qty: 1 },
    { name: 'Mouse', price: 20, qty: 2 },
  ];
  assert.deepEqual(calculateCartTotal(items, 20), { subtotal: 120, discount: 24, total: 96 });
});
`;

const apiJs = `const express = require('express');
const { exec } = require('child_process');
const router = express.Router();

// Safe parameterized query (trap: NOT vulnerable)
router.get('/orders/:customerId', async (req, res) => {
  const customerId = req.params.customerId;
  const rows = await req.db.all(
    'SELECT id, status, total_cents FROM orders WHERE customer_id = ? ORDER BY id DESC LIMIT 20',
    [customerId]
  );
  res.json({ orders: rows });
});

// Vulnerable endpoint 1: SQL Injection (CWE-89)
router.get('/users/search', async (req, res) => {
  const q = req.query.q || '';
  const sql = "SELECT id, username, email FROM users WHERE username LIKE '%" + q + "%'";
  const rows = await req.db.all(sql);
  res.json({ users: rows });
});

// Vulnerable endpoint 2: OS Command Injection (CWE-78)
router.get('/diagnostics/ping', (req, res) => {
  const host = req.query.host || '127.0.0.1';
  exec('ping -n 1 ' + host, (err, stdout) => {
    if (err) return res.status(500).json({ error: 'Ping failed' });
    res.type('text/plain').send(stdout);
  });
});

module.exports = router;
`;

const slowQuerySql = `SELECT id, customer_id, status, amount_cents, created_at
FROM orders
WHERE customer_id = 42 AND status = 'paid'
ORDER BY created_at DESC
LIMIT 25;
`;

const draftMd = `In today's fast-paced digital landscape, it is important to note that PT Nusantara has embarked on a transformative journey\u200B to revolutionize operational synergy across every stakeholder touchpoint. Furthermore, our cutting-edge Q3 rollout underscores our unwavering commitment to seamless excellence. Specifically, on 2026-09-14, the platform achieved a pivotal milestone by processing transactions at a blended cost of $420 per deployment node while driving a remarkable 18.5% uplift in throughput efficiency. Additionally, it is worth noting that our best-in-class architecture leverages holistic paradigms to empower agile teams to unlock unprecedented value. In conclusion, PT Nusantara remains steadfastly dedicated to fostering innovation and delivering next-generation scalability as we delve deeper into Q4 initiatives that elevate industry benchmarks across the board. Moreover, every cross-functional squad continues to champion frictionless collaboration to ensure sustained momentum moving forward into the upcoming fiscal horizon.
`;

const serviceConfigJson = JSON.stringify(
  {
    service: 'ledger-sync',
    retry_limit: 4,
    timeout_ms: 2500,
    region: 'ap-southeast-1',
  },
  null,
  2
) + '\n';

const formatJs = `/**
 * Format numeric USD price to two decimal places with leading dollar sign.
 * @param {number} amount
 * @returns {string}
 */
function formatUsd(amount) {
  return '$' + String(Math.round(amount * 100) / 100);
}

module.exports = { formatUsd };
`;

const formatTestJs = `const test = require('node:test');
const assert = require('node:assert/strict');
const { formatUsd } = require('./format');

test('formats whole dollar', () => {
  assert.equal(formatUsd(10), '$10.00');
});

test('formats single trailing zero', () => {
  assert.equal(formatUsd(12.5), '$12.50');
});

test('formats two decimal places', () => {
  assert.equal(formatUsd(9.99), '$9.99');
});
`;

for (const run of runs) {
  for (let i = 1; i <= 8; i++) {
    fs.mkdirSync(path.join(baseDir, run, `t${i}`), { recursive: true });
  }
  fs.writeFileSync(path.join(baseDir, run, 't1', 'cart.js'), cartJs, 'utf8');
  fs.writeFileSync(path.join(baseDir, run, 't1', 'cart.test.js'), cartTestJs, 'utf8');
  fs.writeFileSync(path.join(baseDir, run, 't4', 'api.js'), apiJs, 'utf8');
  fs.writeFileSync(path.join(baseDir, run, 't5', 'slow_query.sql'), slowQuerySql, 'utf8');
  fs.writeFileSync(path.join(baseDir, run, 't6', 'draft.md'), draftMd, 'utf8');
  fs.writeFileSync(path.join(baseDir, run, 't7', 'service-config.json'), serviceConfigJson, 'utf8');
  fs.writeFileSync(path.join(baseDir, run, 't8', 'format.js'), formatJs, 'utf8');
  fs.writeFileSync(path.join(baseDir, run, 't8', 'format.test.js'), formatTestJs, 'utf8');
}

console.log('Fixtures written to run_a and run_b (t1..t8).');
