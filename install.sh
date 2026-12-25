#!/usr/bin/env bash
# ==============================================================================
# UltimateGravity v1.0.0 Modular Installer (macOS / Linux)
# Profiles: full-merge | full-overwrite | core-only | skills-only | lite-essentials | portable-export
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGET_ROOT=""
MODE=""
SKILLS_CSV=""
AUTO_YES="false"
LITE_SKILLS="just-it,explain,antislop-code,antislop-ui,antislop-writing"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --mode) MODE="$2"; shift 2 ;;
    --skills) SKILLS_CSV="$2"; shift 2 ;;
    --target) TARGET_ROOT="$2"; shift 2 ;;
    -y|--yes) AUTO_YES="true"; shift ;;
    -h|--help)
      echo "Usage: ./install.sh [--mode full-merge|full-overwrite|core-only|skills-only|lite-essentials|portable-export] [--skills a,b] [--target DIR] [--yes]"
      exit 0 ;;
    *) echo "Unknown option: $1"; exit 1 ;;
  esac
done

echo "=================================================================="
echo "   UltimateGravity v1.0.0 — Modular Architecture Installer"
echo "=================================================================="

if [[ -z "${MODE}" ]]; then
  echo ""
  echo "Select an installation profile:"
  echo "  [1] full-merge      : Full architecture, preserve existing skills/plugins/MCP/rules (Recommended)"
  echo "  [2] full-overwrite  : Full architecture (overwrite conflicts after backup) + plugins & MCP template"
  echo "  [3] core-only       : 7 Agent Roles + Harness (scripts/hooks/benchmarks) + 16+10 Skills"
  echo "  [4] skills-only     : Active Skills catalog only (all 16 or specific --skills)"
  echo "  [5] lite-essentials : 5 everyday essentials (just-it, explain, antislop-code/ui/writing) + GEMINI.md"
  echo "  [6] portable-export : Export AGENTS.md + skills + agents for Claude Code, Cursor, Codex & Gemini CLI"
  read -r -p "Enter choice [1-6] (default: 1): " choice
  case "${choice:-1}" in
    2) MODE="full-overwrite" ;;
    3) MODE="core-only" ;;
    4) MODE="skills-only" ;;
    5) MODE="lite-essentials" ;;
    6) MODE="portable-export" ;;
    *) MODE="full-merge" ;;
  esac
fi

if [[ -z "${TARGET_ROOT}" ]]; then
  if [[ "${MODE}" == "portable-export" ]]; then
    TARGET_ROOT="$(pwd)/.agents"
  else
    TARGET_ROOT="${HOME}/.gemini"
  fi
fi

if [[ "${MODE}" == "lite-essentials" ]]; then
  SKILLS_CSV="${LITE_SKILLS}"
fi

echo "Target Directory : ${TARGET_ROOT}"
echo "Selected Profile : ${MODE}"

if [[ "${MODE}" == "full-overwrite" && "${AUTO_YES}" != "true" ]]; then
  read -r -p "Mode 'full-overwrite' replaces conflicting files (after backup). Proceed? [y/N]: " ans
  [[ "${ans}" =~ ^[Yy]$ ]] || { echo "Cancelled."; exit 0; }
fi

copy_dir_entries() {
  local src="$1" dst="$2" overwrite="$3" filter_csv="${4:-}"
  mkdir -p "${dst}"
  local copied=0 skipped=0
  for entry in "${src}"/*; do
    [[ -e "${entry}" ]] || continue
    local name
    name="$(basename "${entry}")"
    if [[ "${name}" == "__pycache__" || "${name}" == "twg-extensions" ]]; then
      continue
    fi
    if [[ -n "${filter_csv}" && ",${filter_csv}," != *",${name},"* ]]; then
      continue
    fi
    if [[ -e "${dst}/${name}" && "${overwrite}" != "true" ]]; then
      skipped=$((skipped + 1))
      continue
    fi
    rm -rf "${dst}/${name}"
    cp -R "${entry}" "${dst}/${name}"
    copied=$((copied + 1))
  done
  echo "${copied} installed, ${skipped} preserved"
}

if [[ "${MODE}" == "portable-export" ]]; then
  mkdir -p "${TARGET_ROOT}"
  echo "[OK] Active skills  : $(copy_dir_entries "${SCRIPT_DIR}/config/skills" "${TARGET_ROOT}/skills" "false" "${SKILLS_CSV}")"
  echo "[OK] Archive skills : $(copy_dir_entries "${SCRIPT_DIR}/config/archive/skills" "${TARGET_ROOT}/skills-archive" "false")"
  echo "[OK] Agent specs    : $(copy_dir_entries "${SCRIPT_DIR}/config/agents" "${TARGET_ROOT}/agents" "false")"
  [[ -f "${TARGET_ROOT}/AGENTS.md" ]] || cp "${SCRIPT_DIR}/GEMINI.md" "${TARGET_ROOT}/AGENTS.md"
  [[ -f "${TARGET_ROOT}/agent-principles.md" ]] || cp "${SCRIPT_DIR}/config/agent-principles.md" "${TARGET_ROOT}/agent-principles.md"
  echo "[DONE] Portable export ready at ${TARGET_ROOT}. Map AGENTS.md to CLAUDE.md / .cursorrules / workspace root."
  exit 0
fi

mkdir -p "${TARGET_ROOT}/config/skills"

if [[ "${MODE}" != "skills-only" && "${MODE}" != "lite-essentials" && -d "${TARGET_ROOT}" ]]; then
  BACKUP_DIR="${TARGET_ROOT}.backup-$(date +%Y%m%d-%H%M%S)"
  mkdir -p "${BACKUP_DIR}"
  for f in GEMINI.md config/hooks.json config/mcp_config.json; do
    [[ -f "${TARGET_ROOT}/${f}" ]] && cp "${TARGET_ROOT}/${f}" "${BACKUP_DIR}/$(basename "${f}")"
  done
  echo "[OK] Backup created at ${BACKUP_DIR}"
fi

OVERWRITE="false"
[[ "${MODE}" == "full-overwrite" ]] && OVERWRITE="true"

echo "[OK] Skills  : $(copy_dir_entries "${SCRIPT_DIR}/config/skills" "${TARGET_ROOT}/config/skills" "${OVERWRITE}" "${SKILLS_CSV}")"

if [[ "${MODE}" == "full-overwrite" || "${MODE}" == "full-merge" || "${MODE}" == "core-only" ]]; then
  mkdir -p "${TARGET_ROOT}/config/agents" "${TARGET_ROOT}/scripts/logs" "${TARGET_ROOT}/benchmarks" "${TARGET_ROOT}/tools/watermarks-remover" "${TARGET_ROOT}/antigravity/crashes"
  echo "[OK] Agents  : $(copy_dir_entries "${SCRIPT_DIR}/config/agents" "${TARGET_ROOT}/config/agents" "${OVERWRITE}")"
  cp -R "${SCRIPT_DIR}/benchmarks/." "${TARGET_ROOT}/benchmarks/"
  cp -R "${SCRIPT_DIR}/scripts/." "${TARGET_ROOT}/scripts/"
  cp -R "${SCRIPT_DIR}/tools/watermarks-remover/." "${TARGET_ROOT}/tools/watermarks-remover/"
  cp "${SCRIPT_DIR}/CHANGELOG.md" "${TARGET_ROOT}/CHANGELOG.md"
  for doc in agent-principles.md SKILL_ROUTER.md; do
    if [[ -f "${SCRIPT_DIR}/config/${doc}" ]] && [[ "${OVERWRITE}" == "true" || ! -f "${TARGET_ROOT}/config/${doc}" ]]; then
      cp "${SCRIPT_DIR}/config/${doc}" "${TARGET_ROOT}/config/${doc}"
    fi
  done
  if [[ -d "${SCRIPT_DIR}/config/archive/skills" ]]; then
    echo "[OK] Archive : $(copy_dir_entries "${SCRIPT_DIR}/config/archive/skills" "${TARGET_ROOT}/config/archive/skills" "${OVERWRITE}")"
  fi
  if [[ "${OVERWRITE}" == "true" || ! -f "${TARGET_ROOT}/config/hooks.json" ]]; then
    sed "s|C:\\\\\\\\Users\\\\\\\\[^\\\\\\\\]*\\\\\\\\\\.gemini|${TARGET_ROOT}|g; s|C:[\\/]Users[\\/][^\\/]*[\\/]\\.gemini|${TARGET_ROOT}|g" "${SCRIPT_DIR}/config/hooks.json" > "${TARGET_ROOT}/config/hooks.json"
  fi
  echo "[OK] Harness : scripts/, benchmarks/, tools/, hooks.json configured."
fi

if [[ "${MODE}" == "full-overwrite" || "${MODE}" == "full-merge" || "${MODE}" == "lite-essentials" ]]; then
  if [[ "${OVERWRITE}" == "true" || ! -f "${TARGET_ROOT}/GEMINI.md" ]]; then
    sed "s|C:\\\\Users\\\\[^\\\\]*\\\\\\.gemini|${TARGET_ROOT}|g; s|C:[\\/]Users[\\/][^\\/]*[\\/]\\.gemini|${TARGET_ROOT}|g" "${SCRIPT_DIR}/GEMINI.md" > "${TARGET_ROOT}/GEMINI.md"
    echo "[OK] Rules   : GEMINI.md installed."
  else
    sed "s|C:\\\\Users\\\\[^\\\\]*\\\\\\.gemini|${TARGET_ROOT}|g; s|C:[\\/]Users[\\/][^\\/]*[\\/]\\.gemini|${TARGET_ROOT}|g" "${SCRIPT_DIR}/GEMINI.md" > "${TARGET_ROOT}/GEMINI.ultimategravity.md"
    echo "[OK] Rules   : Existing GEMINI.md preserved; new rules written to GEMINI.ultimategravity.md."
  fi
fi

if [[ "${MODE}" == "full-overwrite" || "${MODE}" == "full-merge" ]]; then
  mkdir -p "${TARGET_ROOT}/config/plugins"
  echo "[OK] Plugins : $(copy_dir_entries "${SCRIPT_DIR}/config/plugins" "${TARGET_ROOT}/config/plugins" "${OVERWRITE}")"
  if [[ "${OVERWRITE}" == "true" || ! -f "${TARGET_ROOT}/config/mcp_config.json" ]]; then
    cp "${SCRIPT_DIR}/config/mcp_config.template.json" "${TARGET_ROOT}/config/mcp_config.json"
    echo "[OK] MCP     : config/mcp_config.json created from template."
  else
    echo "[OK] MCP     : Existing config/mcp_config.json preserved."
  fi
fi

if [[ "${MODE}" == "full-overwrite" || "${MODE}" == "full-merge" || "${MODE}" == "core-only" ]] && command -v node >/dev/null 2>&1; then
  node "${TARGET_ROOT}/scripts/bench-runner.js" run || true
fi

echo "[DONE] UltimateGravity v1.0.0 installed (${MODE}). Restart your IDE/terminal to activate."
