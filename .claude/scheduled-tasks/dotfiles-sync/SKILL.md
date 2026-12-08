---
name: dotfiles-sync
description: Perform a dotfiles sync
---

You are running a weekly dotfiles sync for /Users/dan/Github/dotfiles.

Work through these steps:

1. Refresh the Brewfile Run: brew bundle dump --no-restart --force --file=/Users/dan/Github/dotfiles/Brewfile This overwrites the Brewfile with the current state of installed packages.

2. Scan for config drift Check if any of these tracked files have changed vs the repo copy:

~/.gitconfig
~/.zprofile
~/.config/fish/config.fish
~/.config/fish/alias.fish
~/.config/starship.toml
~/.config/gh/config.yml
~/.docker/config.json
~/.config/git/ignore
~/.claude/settings.json
~/.claude/scheduled-tasks/ (all SKILL.md files)
~/.claude/skills/ (whole skill folders, not just SKILL.md: mirror with rsync -a --delete --no-links --exclude .DS_Store ~/.claude/skills/ /Users/dan/Github/dotfiles/.claude/skills/ so scripts and references are kept and removed skills are dropped; symlinked skills come from skills.sh and are restored from its lock instead)
~/.agents/.skill-lock.json (skills.sh lock; copy to .agents/.skill-lock.json in the repo)
~/.claude/CLAUDE.md
~/Library/Application Support/Code/User/settings.json
~/Library/Application Support/Code/User/mcp.json
~/Library/Application Support/Claude/claude_desktop_config.json
~/Library/Application Support/iTerm2/DynamicProfiles/Profiles.json
For each file, compare the live version to the repo copy using diff. If the live version has changed, copy it into the repo (overwriting the repo copy).

Also sync two plugin manifests by finding them dynamically (paths contain UUIDs):

Cowork plugin manifest (rpm): find ~/Library/Application\ Support/Claude/local-agent-mode-sessions -name "manifest.json" -path "*/rpm/manifest.json" 2>/dev/null | head -1 Compare to Library/Application Support/Claude/rpm-manifest.json in the repo. Copy if changed.

Skills manifest (anthropic-skills, bruno, etc.): find ~/Library/Application\ Support/Claude/local-agent-mode-sessions/skills-plugin -name "manifest.json" 2>/dev/null | grep -v "/skills/" | head -1 Compare to Library/Application Support/Claude/skills-manifest.json in the repo. Copy if changed.

3. Check for secrets before committing Do not commit if any file contains: passwords, tokens, private keys, or AWS credentials. Specifically skip any copy of ~/.config/gh/hosts.yml if it somehow appears.

4. Commit if anything changed Run: git status If there are changes, stage and commit with a message like: "weekly sync: update [list of what changed]". and then push

5. Report Print a short summary: what changed, what was committed, or "everything up to date".