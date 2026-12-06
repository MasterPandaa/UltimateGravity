/**
 * session-end-cleanup.js
 * Hook executed when a session terminates:
 * - Emits mandatory reminder to agent: persist context to Supermemory
 * - Logs session end timestamp to file
 *
 * NOTE: Supermemory cannot be called directly from hook scripts
 * (no API key in hook context). This hook emits reminders to stdout
 * so Antigravity injects it into agent context.
 */

const fs = require('fs');
const path = require('path');

const GEMINI_ROOT = path.resolve(__dirname, '..');
const LOG_DIR = path.join(GEMINI_ROOT, 'scripts', 'logs');
const LOG_PATH = path.join(LOG_DIR, 'session-end.log');
const MAX_LOG_BYTES = 200 * 1024; // 200 KB cap per hook log
const KEEP_LOG_BYTES = 50 * 1024; // Retain latest 50 KB tail

if (!fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR, { recursive: true });
}

function rotateOversizedLogs() {
  try {
    for (const name of fs.readdirSync(LOG_DIR)) {
      if (!name.endsWith('.log')) continue;
      const fullPath = path.join(LOG_DIR, name);
      const stat = fs.statSync(fullPath);
      if (stat.isFile() && stat.size > MAX_LOG_BYTES) {
        const buf = fs.readFileSync(fullPath);
        const tail = buf.subarray(buf.length - KEEP_LOG_BYTES).toString('utf8');
        const firstNewline = tail.indexOf('\n');
        const trimmed = firstNewline >= 0 ? tail.slice(firstNewline + 1) : tail;
        fs.writeFileSync(fullPath, `[${new Date().toISOString()}] [LOG-ROTATED from ${stat.size}B]\n${trimmed}`, 'utf8');
      }
    }
  } catch (_) {}
}

rotateOversizedLogs();

const ts = new Date().toISOString();
fs.appendFileSync(LOG_PATH, `[${ts}] Session ended.\n`, 'utf8');

// Context injection to agent via stdout
console.log(`
[SESSION-END REMINDER] Antigravity session ended at ${ts}.
Mandatory actions before closing the conversation:
1. Call supermemory add_memory to persist key architectural decisions from this session.
2. If new bugs or violations were detected, log them in VIOLATIONS_LEDGER.md.
3. Clean up temporary scratch files that are no longer needed.
`);

process.exit(0);
