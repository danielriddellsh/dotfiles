#!/usr/bin/env bash
set -euo pipefail

DOTFILES="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

link() {
  local src="$DOTFILES/$1"
  local dst="$HOME/$1"
  mkdir -p "$(dirname "$dst")"
  ln -sf "$src" "$dst"
  echo "  linked $dst"
}

copy() {
  local src="$DOTFILES/$1"
  local dst="$HOME/$1"
  mkdir -p "$(dirname "$dst")"
  cp "$src" "$dst"
  echo "  copied $dst"
}

echo "Installing dotfiles from $DOTFILES"

link ".gitconfig"
link ".zprofile"
link ".config/fish/config.fish"
link ".config/fish/alias.fish"
link ".config/starship.toml"
link ".config/gh/config.yml"
link "Library/Application Support/Claude/claude_desktop_config.json"
link "Library/Application Support/Code/User/mcp.json"
link "Library/Application Support/Code/User/settings.json"
link "Library/Application Support/iTerm2/DynamicProfiles/Profiles.json"
link ".config/git/ignore"
link ".docker/config.json"
link ".claude/settings.json"

# Claude skills/tasks must be real files — scheduler writes to them
find "$DOTFILES/.claude/scheduled-tasks" -name "SKILL.md" | while read -r src; do
  rel="${src#$DOTFILES/}"
  copy "$rel"
done
# Local skills: copy whole folders so scripts and references come too
for dir in "$DOTFILES/.claude/skills"/*/; do
  [ -d "$dir" ] || continue
  name="$(basename "$dir")"
  mkdir -p "$HOME/.claude/skills/$name"
  cp -R "$dir." "$HOME/.claude/skills/$name/"
  echo "  copied ~/.claude/skills/$name"
done

# skills.sh skills: reinstall each one in the lock, linked into Claude Code
lock="$DOTFILES/.agents/.skill-lock.json"
if [ -f "$lock" ] && command -v npx >/dev/null; then
  python3 -c 'import json,sys
for name, s in json.load(open(sys.argv[1]))["skills"].items():
    print(name, s["sourceUrl"])' "$lock" | while read -r name url; do
    npx -y skills add "$url" -g -s "$name" -a claude-code -y </dev/null
  done
else
  echo "  skipped skills.sh restore (no lock or no npx; run brew bundle install first)"
fi

echo ""
echo "Done. Next steps:"
echo "  brew bundle install    # restore all packages"
echo "  colima start --cpu 4 --memory 8 --kubernetes  # start container runtime with k8s"
