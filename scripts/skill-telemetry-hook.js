/**
 * Antigravity Skill Telemetry Hook
 * Listens on PreToolUse for read_file on SKILL.md and invoke_subagent.
 */

const { recordSkillUsage } = require('./skill-telemetry');

let inputData = '';
process.stdin.setEncoding('utf8');

process.stdin.on('data', (chunk) => {
  inputData += chunk;
});

process.stdin.on('end', () => {
  try {
    const cleanedInput = inputData.replace(/^\uFEFF/, '').trim();
    if (!cleanedInput) {
      process.stdout.write(JSON.stringify({ decision: 'allow' }));
      process.exit(0);
    }

    const payload = JSON.parse(cleanedInput);
    const toolCall = payload.toolCall || {};
    const toolName = toolCall.name;
    const args = toolCall.args || {};

    // Match only global live skill roots (custom, plugins, builtin); ignore workspace-local & archive skills
    const GLOBAL_SKILL_RE = /\.gemini[\\/](?:config[\\/](?:skills|plugins[\\/][^\\/]+(?:[\\/][^\\/]+)?[\\/]skills)|antigravity[\\/]builtin[\\/]skills)[\\/]([^\\/\s"'`]+)[\\/]SKILL\.md/i;
    const GLOBAL_SKILL_RE_G = new RegExp(GLOBAL_SKILL_RE.source, 'gi');

    // 1. Detect read_file on global SKILL.md
    if (toolName === 'read_file' && args.Path) {
      const match = args.Path.match(GLOBAL_SKILL_RE);
      if (match && match[1]) {
        recordSkillUsage(match[1]);
      }
    }

    // 2. Detect invoke_subagent with global skills
    if (toolName === 'invoke_subagent') {
      const prompt = args.Prompt || '';
      const skillMatches = prompt.matchAll(GLOBAL_SKILL_RE_G);
      for (const m of skillMatches) {
        if (m[1]) recordSkillUsage(m[1]);
      }
    }
  } catch (e) {
    // Fail-safe: never crash or block
  } finally {
    process.stdout.write(JSON.stringify({ decision: 'allow' }));
    process.exit(0);
  }
});
