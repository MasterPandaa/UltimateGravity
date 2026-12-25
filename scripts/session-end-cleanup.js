/**
 * session-end-cleanup.js
 * Hook executed when a session terminates:
 * - Rotates oversized hook logs (> 200 KB -> 50 KB tail) in LOG_DIR
 * - Runs 24-hour rate-limited auto-housekeeping:
 *     * Prunes file-history session folders older than 14 days
 *     * Prunes stale HeadlessEdge* folders/files in TEMP older than 48 hours
 *     * Prunes crash entries older than 7 days
 * - Appends a session-end timestamp to session-end.log
 * - Keeps stdout completely silent (0 bytes) to avoid token waste and reminder noise
 */

const fs = require('fs');
const os = require('os');
const path = require('path');

const GEMINI_ROOT = path.resolve(__dirname, '..');
const LOG_DIR = process.env.SESSION_END_LOG_DIR
  ? path.resolve(process.env.SESSION_END_LOG_DIR)
  : path.join(GEMINI_ROOT, 'scripts', 'logs');
const LOG_PATH = path.join(LOG_DIR, 'session-end.log');
const MARKER_PATH = path.join(LOG_DIR, '.housekeeping-last-run');

const FH_ROOT = process.env.SESSION_END_FH_DIR
  ? path.resolve(process.env.SESSION_END_FH_DIR)
  : path.join(GEMINI_ROOT, 'antigravity', 'file-history');
const TEMP_ROOT = process.env.SESSION_END_TEMP_DIR
  ? path.resolve(process.env.SESSION_END_TEMP_DIR)
  : os.tmpdir();
const CRASH_ROOT = process.env.SESSION_END_CRASH_DIR
  ? path.resolve(process.env.SESSION_END_CRASH_DIR)
  : path.join(GEMINI_ROOT, 'antigravity', 'crashes');

const MAX_LOG_BYTES = 200 * 1024; // 200 KB cap per hook log
const KEEP_LOG_BYTES = 50 * 1024; // Retain latest 50 KB tail
const HOUSEKEEPING_INTERVAL_MS = 24 * 60 * 60 * 1000; // 24 hours
const FH_RETENTION_MS = 14 * 24 * 60 * 60 * 1000; // 14 days
const HEADLESS_EDGE_RETENTION_MS = 2 * 24 * 60 * 60 * 1000; // 48 hours
const CRASH_RETENTION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

if (!fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR, { recursive: true });
}

function rotateOversizedLogs() {
  for (const name of fs.readdirSync(LOG_DIR)) {
    if (!name.endsWith('.log')) continue;
    const fullPath = path.join(LOG_DIR, name);
    try {
      const stat = fs.statSync(fullPath);
      if (stat.isFile() && stat.size > MAX_LOG_BYTES) {
        const buf = fs.readFileSync(fullPath);
        const tail = buf.subarray(buf.length - KEEP_LOG_BYTES).toString('utf8');
        const firstNewline = tail.indexOf('\n');
        const trimmed = firstNewline >= 0 ? tail.slice(firstNewline + 1) : tail;
        fs.writeFileSync(fullPath, `[${new Date().toISOString()}] [LOG-ROTATED from ${stat.size}B]\n${trimmed}`, 'utf8');
      }
    } catch (_) {}
  }
}

function pruneOlderThan(dirPath, maxAgeMs, opts = {}) {
  const { dirsOnly = false, nameRegex = null } = opts;
  let removed = 0;
  if (!dirPath || !fs.existsSync(dirPath)) return removed;
  const cutoff = Date.now() - maxAgeMs;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    if (dirsOnly && !entry.isDirectory()) continue;
    if (nameRegex && !nameRegex.test(entry.name)) continue;
    const target = path.join(dirPath, entry.name);
    try {
      if (fs.statSync(target).mtimeMs < cutoff) {
        fs.rmSync(target, { recursive: true, force: true });
        removed += 1;
      }
    } catch (_) {}
  }
  return removed;
}

function runDailyHousekeeping() {
  // Keep isolated log-rotation tests (e.g. arch-013) from touching real host directories
  const hasExplicitHousekeepingDirs = Boolean(
    process.env.SESSION_END_FH_DIR ||
    process.env.SESSION_END_TEMP_DIR ||
    process.env.SESSION_END_CRASH_DIR
  );
  if (process.env.SESSION_END_LOG_DIR && !hasExplicitHousekeepingDirs) {
    return;
  }

  const now = Date.now();
  if (process.env.SESSION_END_FORCE_HOUSEKEEPING !== '1' && fs.existsSync(MARKER_PATH)) {
    try {
      const raw = fs.readFileSync(MARKER_PATH, 'utf8').trim();
      const lastRun = Number(raw) || fs.statSync(MARKER_PATH).mtimeMs;
      if (now - lastRun < HOUSEKEEPING_INTERVAL_MS) {
        return;
      }
    } catch (_) {}
  }

  const fhRemoved = pruneOlderThan(FH_ROOT, FH_RETENTION_MS, { dirsOnly: true });
  const heRemoved = pruneOlderThan(TEMP_ROOT, HEADLESS_EDGE_RETENTION_MS, { nameRegex: /^HeadlessEdge/i });
  const crashRemoved = pruneOlderThan(CRASH_ROOT, CRASH_RETENTION_MS);

  try {
    fs.writeFileSync(MARKER_PATH, String(now), 'utf8');
  } catch (_) {}

  try {
    fs.appendFileSync(
      LOG_PATH,
      `[${new Date().toISOString()}] [HOUSEKEEPING] pruned file-history=${fhRemoved} headless-edge=${heRemoved} crashes=${crashRemoved}\n`,
      'utf8'
    );
  } catch (_) {}
}

rotateOversizedLogs();
runDailyHousekeeping();

const ts = new Date().toISOString();
fs.appendFileSync(LOG_PATH, `[${ts}] Session ended.\n`, 'utf8');

process.exit(0);
