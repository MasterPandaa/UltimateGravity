/**
 * mcp-profile.js
 * Lean utility to toggle heavy MCP servers on/off to prevent tool sprawl.
 * Moves schemas between <appDataDir>\mcp and <config>\archive\mcp_archive\cached_schemas
 */
const fs = require('fs');
const path = require('path');

const MCP_ACTIVE_DIR = 'C:\\Users\\Luthfi\\.gemini\\antigravity\\mcp';
const MCP_ARCHIVE_DIR = 'C:\\Users\\Luthfi\\.gemini\\config\\archive\\mcp_archive\\cached_schemas';
const MCP_CONFIG_FILE = 'C:\\Users\\Luthfi\\.gemini\\config\\mcp_config.json';
const MCP_ALL_CONFIG = 'C:\\Users\\Luthfi\\.gemini\\config\\archive\\mcp_archive\\mcp_config.all.json';
const CONFIG_FILE = 'C:\\Users\\Luthfi\\.gemini\\config\\config.json';

const action = process.argv[2] || 'status';
const targetServer = process.argv[3];

function getPluginStates() {
  const enabled = [];
  const disabled = [];
  if (fs.existsSync(CONFIG_FILE)) {
    try {
      const cfg = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
      for (const [name, pCfg] of Object.entries(cfg.plugins || {})) {
        if (pCfg && pCfg.enabled === false) disabled.push(name);
        else enabled.push(name);
      }
    } catch (_) {}
  }
  return { enabled, disabled };
}

function listStatus() {
  console.log('=== MCP Server Profile Status ===');
  const activeDirs = fs.existsSync(MCP_ACTIVE_DIR) ? fs.readdirSync(MCP_ACTIVE_DIR) : [];
  const archived = fs.existsSync(MCP_ARCHIVE_DIR) ? fs.readdirSync(MCP_ARCHIVE_DIR) : [];
  const { enabled, disabled } = getPluginStates();
  let configuredMcp = {};
  if (fs.existsSync(MCP_CONFIG_FILE)) {
    try {
      configuredMcp = JSON.parse(fs.readFileSync(MCP_CONFIG_FILE, 'utf8').replace(/^\uFEFF/, '')).mcpServers || {};
    } catch (_) {}
  }

  const activeList = [];
  const disabledPluginList = [];
  const orphanList = [];
  let totalActiveTools = 0;

  activeDirs.forEach(s => {
    const sPath = path.join(MCP_ACTIVE_DIR, s);
    if (!fs.statSync(sPath).isDirectory()) return;
    const count = fs.readdirSync(sPath).filter(f => f.endsWith('.json')).length;
    const isDisabledPlugin = disabled.some(p => s === p || s.startsWith(p + '_'));
    const isEnabledPlugin = enabled.some(p => s === p || s.startsWith(p + '_'));
    const isConfigured = Boolean(configuredMcp[s]);

    if (isDisabledPlugin) {
      disabledPluginList.push({ name: s, count });
    } else if (isConfigured || isEnabledPlugin) {
      activeList.push({ name: s, count });
      totalActiveTools += count;
    } else {
      orphanList.push({ name: s, count });
    }
  });

  console.log(`\n[ACTIVE SERVERS] (Total: ${totalActiveTools} / 150 tools):`);
  activeList.forEach(item => {
    console.log(`  - ${item.name.padEnd(28)} : ${item.count} tools`);
  });

  if (disabledPluginList.length > 0) {
    console.log('\n[DISABLED PLUGIN SERVERS] (Sleeping via Customizations):');
    disabledPluginList.forEach(item => {
      console.log(`  - ${item.name.padEnd(28)} : ${item.count} tools (plugin disabled)`);
    });
  }

  if (orphanList.length > 0) {
    console.log('\n[ORPHAN / UNCONFIGURED CACHED SERVERS]:');
    orphanList.forEach(item => {
      console.log(`  - ${item.name.padEnd(28)} : ${item.count} tools (not in mcp_config.json)`);
    });
  }

  console.log('\n[ARCHIVED / SLEEPING SERVERS]:');
  archived.forEach(s => {
    const sPath = path.join(MCP_ARCHIVE_DIR, s);
    if (fs.statSync(sPath).isDirectory()) {
      const files = fs.readdirSync(sPath).filter(f => f.endsWith('.json'));
      console.log(`  - ${s.padEnd(28)} : ${files.length} tools`);
    }
  });
}

function enableServer(name) {
  if (!name) return console.error('Please specify server name to enable.');
  const src = path.join(MCP_ARCHIVE_DIR, name);
  const dst = path.join(MCP_ACTIVE_DIR, name);
  if (!fs.existsSync(src)) {
    return console.error(`Server '${name}' not found in archive: ${src}`);
  }
  fs.renameSync(src, dst);

  // Sync mcp_config.json from mcp_config.all.json if entry exists
  if (fs.existsSync(MCP_ALL_CONFIG) && fs.existsSync(MCP_CONFIG_FILE)) {
    const allCfg = JSON.parse(fs.readFileSync(MCP_ALL_CONFIG, 'utf8').replace(/^\uFEFF/, ''));
    const curCfg = JSON.parse(fs.readFileSync(MCP_CONFIG_FILE, 'utf8').replace(/^\uFEFF/, ''));
    if (allCfg.mcpServers && allCfg.mcpServers[name]) {
      curCfg.mcpServers[name] = allCfg.mcpServers[name];
      fs.writeFileSync(MCP_CONFIG_FILE, JSON.stringify(curCfg, null, 2), 'utf8');
    }
  }
  console.log(`Server '${name}' enabled and restored to active pool.`);
}

function disableServer(name) {
  if (!name) return console.error('Please specify server name to disable.');
  const src = path.join(MCP_ACTIVE_DIR, name);
  const dst = path.join(MCP_ARCHIVE_DIR, name);
  if (!fs.existsSync(src)) {
    return console.error(`Server '${name}' not found in active pool: ${src}`);
  }
  if (!fs.existsSync(MCP_ARCHIVE_DIR)) fs.mkdirSync(MCP_ARCHIVE_DIR, { recursive: true });
  fs.renameSync(src, dst);

  // Remove from mcp_config.json
  if (fs.existsSync(MCP_CONFIG_FILE)) {
    const curCfg = JSON.parse(fs.readFileSync(MCP_CONFIG_FILE, 'utf8').replace(/^\uFEFF/, ''));
    if (curCfg.mcpServers && curCfg.mcpServers[name]) {
      delete curCfg.mcpServers[name];
      fs.writeFileSync(MCP_CONFIG_FILE, JSON.stringify(curCfg, null, 2), 'utf8');
    }
  }
  console.log(`Server '${name}' disabled and moved to archive.`);
}

switch (action) {
  case 'status':
  case 'list':
    listStatus();
    break;
  case 'enable':
    enableServer(targetServer);
    break;
  case 'disable':
    disableServer(targetServer);
    break;
  default:
    console.log('Usage: node mcp-profile.js [status|enable <name>|disable <name>]');
}
