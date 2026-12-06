/**
 * session-start-violations-reminder.js
 * SessionStart hook: emits a reminder to the agent to query the supermemory
 * agent_violations space for prior behavioral violations before proceeding.
 *
 * NOTE: Supermemory cannot be called directly from hook scripts
 * (no API key in hook context). This hook emits a structured reminder
 * to stdout so Antigravity injects it into agent context at session start.
 */

const fs = require('fs');
const path = require('path');

const LOG_PATH = 'C:\\Users\\Luthfi\\.gemini\\scripts\\logs\\session-start.log';
const logDir = path.dirname(LOG_PATH);
if (!fs.existsSync(logDir)) {
  try { fs.mkdirSync(logDir, { recursive: true }); } catch (e) {}
}

try {
  fs.appendFileSync(LOG_PATH, `[${new Date().toISOString()}] Session started — violations reminder emitted.\n`, 'utf8');
} catch (e) {}

// Emit to stdout so Antigravity injects into agent context
console.log(`
=== 🔴 SESSION START — VIOLATIONS RECALL GATE ===
MANDATORY: Before proceeding with any task, recall active behavioral violations:
  1. Use /memory tool → search "agent_violations" space for recent VIO entries.
  2. If VIO entries found: acknowledge them and confirm mitigations are active.
  3. If /memory is unavailable: proceed with caution, noting amnesia risk.

Active VIOLATIONS_LEDGER: C:\\Users\\Luthfi\\.gemini\\VIOLATIONS_LEDGER.md
Key invariants to recall: Anti-Yes-Man (§3.B), Red-Team Inquisitor (agent-judge), Iron Law of Verification (§4.H.2).
=== END VIOLATIONS RECALL GATE ===
`);
