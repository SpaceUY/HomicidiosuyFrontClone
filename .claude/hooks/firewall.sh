#!/usr/bin/env bash
# Pre-Hook: Security & Safety Firewall (PreToolUse)
# Purpose: Block destructive commands and protect sensitive files (.env, SSH keys, etc.)
set -euo pipefail

# Read tool input from stdin (JSON describing the tool call)
input=$(cat -)

# Extract key fields using grep (no jq dependency)
cmd=$(echo "$input" | grep -oP '"command"\s*:\s*"\K[^"]+' 2>/dev/null || true)
path=$(echo "$input" | grep -oP '"path"\s*:\s*"\K[^"]+' 2>/dev/null || true)
tool=$(echo "$input" | grep -oP '"tool"\s*:\s*"\K[^"]+' 2>/dev/null || true)

target="${cmd}${path}"

#######################################
# 1. Block destructive shell commands
#######################################

# rm -rf (especially against /, ~, project root)
if echo "$cmd" | grep -Eq '\brm\b[^;|]*-rf' || echo "$cmd" | grep -Eq 'rm -rf\s*/|rm -rf\s*~'; then
  echo "BLOCKED: Destructive remove command (rm -rf) is not allowed by Security & Safety policy." 1>&2
  exit 2
fi

# git reset --hard
if echo "$cmd" | grep -Eq 'git\s+reset\s+--hard'; then
  echo "BLOCKED: Hard reset (git reset --hard) is not allowed by Security & Safety policy." 1>&2
  exit 2
fi

# git push --force / --force-with-lease
if echo "$cmd" | grep -Eq 'git\s+push[^"]*--force(-with-lease)?'; then
  echo "BLOCKED: Force push (git push --force) is not allowed by Security & Safety policy." 1>&2
  exit 2
fi

#######################################
# 2. Protect sensitive files & keys
#######################################

# Common sensitive patterns: .env files, secrets, SSH keys, known private key filenames
sensitive_pattern='(\.env(\.|$)|^\.env$|/\.env$|secrets|credentials|\.ssh/|/id_rsa$|/id_ed25519$|/known_hosts$)'

# Block any tool (Shell, Read, Write, Delete, etc.) that targets a sensitive path
if [ -n "$path" ] && echo "$path" | grep -Eiq "$sensitive_pattern"; then
  echo "BLOCKED: Access to sensitive file or SSH key ('$path') is not allowed by Security & Safety policy." 1>&2
  exit 2
fi

# Also block shell commands that directly reference sensitive files/paths
if [ -n "$cmd" ] && echo "$cmd" | grep -Eiq "$sensitive_pattern"; then
  echo "BLOCKED: Shell command tries to access sensitive file or SSH key and is not allowed by Security & Safety policy." 1>&2
  exit 2
fi

#######################################
# 3. Fallback: allow non-sensitive operations
#######################################

exit 0