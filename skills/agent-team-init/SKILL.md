---
name: agent-team-init
description: Bootstrap a repository or multi-repo workspace with the full multi-agent orchestration setup (AGENTS.md, .agents/context, scripts, services, templates, and skills).
---

# /agent-team-init

Use this skill when setting up the multi-agent workflow in a new or existing project.

1. **Check for Existing Setup**:
   - Inspect the target workspace root for `AGENTS.md` and `.agents/`. Never overwrite customized files unless the user asks for `--force`.
   - Detect target repositories, stacks, and default integration branches (`git branch -r` -> `main`, `dev`, or `development`), plus any existing Tier 1 rule files (`CLAUDE.md`, `.claude/`, `.cursor/`).
2. **Initialize via Script (if repo cloned) or Direct Creation (if installed globally via `npx skills`)**:
   - If a local clone of `agent-team-skills` is available, run:
     ```bash
     bash /path/to/agent-team-skills/scripts/init-project.sh <target-workspace>
     ```
   - Otherwise, create the following files directly in `<target-workspace>` without modifying any existing `CLAUDE.md`, `.claude/`, or `.cursor/` files:
     - `AGENTS.md`: 3-tier rule hierarchy (`Tier 1: Repo rules` > `Tier 2: Shared/Org guidelines` > `Tier 3: .agents/`), repo/branch list, end-to-end orchestration flow (including `.worktrees/<repo>/<task-slug>` for concurrent tasks), and living-context index.
     - `.agents/context/common-rules.md`, `rules.md`, `decisions.md`, `mistakes.md`, `repo-map.md`.
     - `.agents/context/inbox/<agent>.md` and `.agents/context/status/<agent>.md` (with `state: idle`) for `tech-lead`, `repo-analyzer`, `git-puller`, `changer`, `meddler`, `sonar-agent`, `pr-manager`.
     - `.agents/scripts/meddler-check.sh` (executable, checks `status/*.md` `<= 20` lines + `^state:` and non-empty `decisions.md`).
     - `.agents/services/links.md`, `services.md`, `sonar-commands.md` (using `$SONAR_TOKEN`, never hardcoded tokens).
     - `.agents/templates/pr-template.md`.
3. **Populate Initial Context & Verify**:
   - Add `.worktrees/` to `.gitignore` if appropriate (or keep worktrees outside repo directories).
   - Run `bash .agents/scripts/meddler-check.sh` and confirm `OK`.
   - Suggest running `/repo-analyzer` next to populate `.agents/context/repo-map.md`.
