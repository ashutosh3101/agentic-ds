#!/bin/bash
# Starts one fresh, locked Claude Code session (macOS only). The prompt comes on stdin.
#   run-session.sh <copy> <Storybook port> <model> <log file> < prompt.txt
# <copy> is a full copy of the project with its own `git init`. It must be outside this repository,
# otherwise the session also reads the AGENTS.md in the folders above it.
# For a run with rules, start the copy's Storybook first and use its port in the copy's .mcp.json.
set -e
own=$(cd "$1" && pwd -P); port=$2; model=$3; log=$4
setup=$(cd "$(dirname "$0")" && pwd -P); project=$(cd "$setup/../.." && pwd -P)
case "$own/" in "$project"/*) echo "Put the copy outside $project first." >&2; exit 1;; esac
memory="$HOME/.claude/projects/$(echo "$project" | sed 's/[^A-Za-z0-9]/-/g')"
mcp='{"mcpServers":{}}'; [ -f "$own/.mcp.json" ] && mcp="$own/.mcp.json"
profile=$(cat "$setup/sandbox.sb")
exec 3< /dev/stdin 4> "$log"
cd "$own"
lock=(/usr/bin/sandbox-exec -D OWN="$own" -D HOME="$HOME" -D PROJECT="$project" -D RUNS="$(dirname "$own")" -D MEMORY="$memory" -D SB="localhost:$port" -p "$profile")
if [ -n "$CHECK_ONLY" ]; then exec "${lock[@]}" /bin/bash -c "$CHECK_ONLY" <&3 >&4; fi
exec env -i HOME="$HOME" USER="$USER" LOGNAME="$USER" SHELL=/bin/bash LANG=en_US.UTF-8 TERM=xterm-256color TMPDIR="$TMPDIR" PATH="$PATH" \
  "${lock[@]}" claude -p --model "$model" --setting-sources project,local --strict-mcp-config --mcp-config "$mcp" \
  --permission-mode auto --no-chrome --allowedTools "mcp__agentic-ds-storybook" --output-format stream-json --verbose <&3 >&4
