#!/usr/bin/env bash
# awareness/check.sh — watchdog for Mustafa's home dir + optional repo
# Usage: bash check.sh [owner/repo]
# Exit: 0 = healthy, 1 = action needed

set -u
REPO="${1:-${AWARENESS_REPO:-}}"
HOME_DIR="${HOME:-/home/azureuser}"
DISK_THRESHOLD=85
ORPHAN_DAYS=60
WARN=0
OK=0

c() { printf "\033[1;%sm%s\033[0m\n" "$1" "$2"; }
ok()   { c "32" "  [OK] $1"; OK=$((OK+1)); }
warn() { c "33" "  [WARN] $1"; WARN=$((WARN+1)); }
fail() { c "31" "  [FAIL] $1"; WARN=$((WARN+1)); }
head() { c "36" "── $1 ──"; }

echo
c "1;36" "AWARENESS CHECK  $(date -Iseconds)  user=$(whoami)"
echo "─────────────────────────────────────────────"

# 1. Disk usage on $HOME_DIR
head "DISK $HOME_DIR"
USAGE=$(df --output=pcent "$HOME_DIR" 2>/dev/null | tail -1 | tr -dc '0-9')
if [[ -z "$USAGE" ]]; then
  fail "could not read disk usage"
elif [[ "$USAGE" -ge "$DISK_THRESHOLD" ]]; then
  fail "disk at ${USAGE}% (>= ${DISK_THRESHOLD}%). Free space before continuing."
else
  ok "disk at ${USAGE}% (< ${DISK_THRESHOLD}%)"
fi

# 2. Orphan folders — top-level dirs in $HOME_DIR untouched for 60+ days
#    Skip dotfiles, this script's own dir, and known system/dirs (.cache, .local, .npm, .nvm...)
head "ORPHANS (untouched ${ORPHAN_DAYS}+d, depth=1)"
ORPHANS=$(find "$HOME_DIR" -maxdepth 1 -mindepth 1 -type d \
  \( -name ".cache" -o -name ".local" -o -name ".npm" -o -name ".nvm" \
     -o -name ".cargo" -o -name ".bun" -o -name ".config" -o -name ".hermes" \
     -o -name ".claude" -o -name ".codex" -o -name "agency" \) -prune -o \
  -type d -mtime +"$ORPHAN_DAYS" -print 2>/dev/null \
  | sed "s|$HOME_DIR/||" | sort)
if [[ -z "$ORPHANS" ]]; then
  ok "no orphan top-level folders"
else
  while IFS= read -r d; do
    [[ -z "$d" ]] && continue
    warn "orphaned: $d ($(stat -c %y "$HOME_DIR/$d" 2>/dev/null | cut -d. -f1))"
  done <<< "$ORPHANS"
fi

# 3. GitHub repo (only if provided)
if [[ -n "$REPO" ]]; then
  head "REPO $REPO"
  if ! command -v gh >/dev/null 2>&1; then
    fail "gh CLI not installed"
  elif ! gh auth status >/dev/null 2>&1; then
    fail "gh not authenticated. Run: gh auth login"
  else
    if gh repo view "$REPO" >/dev/null 2>&1; then
      VIS=$(gh repo view "$REPO" --json visibility,description,stargazerCount --jq '"\(.visibility) ★\(.stargazerCount) — \(.description // "(no desc)")"' 2>/dev/null)
      ok "reachable: $VIS"
    else
      fail "gh repo view $REPO failed (404 or no access)"
    fi
  fi
fi

# 4. Awareness scaffold self-check
head "AWARENESS SCAFFOLD"
SELF="/home/azureuser/agency/awareness"
for f in AGENT.md HEARTBEAT.md check.sh; do
  if [[ -f "$SELF/$f" ]]; then
    ok "$f present ($(wc -l < "$SELF/$f") lines)"
  else
    fail "$f missing"
  fi
done

# Summary
echo "─────────────────────────────────────────────"
if [[ "$WARN" -eq 0 ]]; then
  c "1;32" "STATUS: HEALTHY   ($OK checks passed)"
  exit 0
else
  c "1;33" "STATUS: ACTION NEEDED   ($WARN issue(s), $OK checks passed)"
  exit 1
fi
