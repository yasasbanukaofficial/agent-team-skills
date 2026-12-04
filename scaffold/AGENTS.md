# Agent Instructions & Project Context

## Project Scope
<!-- Describe your repository or multi-repo workspace, primary stack, and base branches here. -->
- **Integration Base Branch**: `main` (override per repo in `.agents/context/rules.md` if a repo uses `dev` or `development`).

## Rule Hierarchy (Mandatory 3-Tier Order)
Before planning, reading code, fixing bugs, running quality/Sonar checks, or opening PRs in any repository, follow rules in strict priority order (**Tier 1 > Tier 2 > Tier 3** on any conflict):
1. **Tier 1 — Target Repository Rules (TOP PRIORITY, Read First — READ-ONLY)**:
   - Each target repository's own `CLAUDE.md`, `.claude/` (`rules/`, `skills/`), and `.cursor/` (`rules/`).
   - Overrides shared guidelines and `.agents/` whenever a repo specifies its own rule (e.g., git branch/commit style, PR review rules, UI/API conventions).
2. **Tier 2 — Shared / Organization Guidelines (if present — READ-ONLY unless instructed)**:
   - Shared coding, PR, review, bug-triage, or Sonar guidelines in your workspace (e.g., `docs/guidelines/` or `resources/`).
3. **Tier 3 — Personal / Workspace Agent Context (`.agents/`)**:
   - `.agents/context/` (`common-rules.md`, `rules.md`, `mistakes.md`, `decisions.md`, `repo-map.md`), `.agents/services/`, `.agents/scripts/`, `.agents/templates/`, and `.agents/skills/`.
- **Strict Immutability**: NEVER modify any target repository's `CLAUDE.md`, `.claude/`, or `.cursor/` files (or shared org guidelines) unless explicitly instructed. Record workspace rules, decisions, and lessons ONLY in `.agents/`.

## End-to-End Task Orchestration Workflow
1. **Triage & Plan (`tech-lead`)**: Identify target repo(s), inspect **Tier 1** (`<repo>/CLAUDE.md`, `.claude/`, `.cursor/`) then **Tier 2** (shared guidelines if present), design exact file-by-file changes and tests, and choose which worker(s) to dispatch.
2. **Pre-Change Sync & Worktree Isolation (`git-puller`)**:
   - **Single task on a clean repo**: `git-puller` checks out the configured base branch (`main`/`dev`/`development`), runs `git pull --ff-only`, and creates a Tier-1/conventional branch.
   - **Multiple concurrent tasks** (especially on the same repo, or when the main checkout is dirty/serving): Isolate each task in its own **`git worktree`** under `<workspace-root>/.worktrees/<repo-name>/<task-slug>` forked from `origin/<base>` (`git -C <repo> fetch origin <base> && git -C <repo> worktree add -b <branch> <worktree-path> origin/<base>`). Pass that worktree path to `changer`, `sonar-agent`, and `pr-manager`.
3. **Execution (`changer` / `repo-analyzer`)**: Workers execute Tech Lead's explicit file-by-file plan literally inside the assigned repo/worktree path under **Tier 1 > Tier 2 > Tier 3** rules.
4. **Quality & Sonar Verification (`sonar-agent`)**: Run project tests, linters, coverage, and SonarQube analysis (if configured via `sonar-project.properties`, `pom.xml`, or `.agents/services/sonar-commands.md`) inside the task's repo/worktree path, following any Tier 1/Tier 2 scan procedure and restoring any temporary scan edits.
5. **User Verification Gate**: Tech Lead verifies diffs, tests, and quality checks, then notifies the user for review.
6. **PR Preparation, Review & Submission (`pr-manager`, after user approval)**: Only when the user explicitly approves, open a PR from the task's repo/worktree strictly against the configured base branch following Tier 1 rules, Tier 2 guidelines, and `.agents/templates/pr-template.md`. Remove worktrees only after merge or explicit user approval (`git -C <repo> worktree remove <path>`).

## Living Context (`.agents/`)
- `.agents/context/common-rules.md` — shared agent constraints, 3-tier precedence, and communication rules.
- `.agents/context/rules.md` — project base branches, worktree conventions, local services, and quality gates.
- `.agents/context/decisions.md` — active architectural and workflow decisions.
- `.agents/context/mistakes.md` — known pitfalls and past fixes to avoid repeating.
- `.agents/context/repo-map.md` — repository layout, modules, entry points, and Tier 1 rule index.
- `.agents/services/links.md` — local service URLs and infrastructure ports.
- `.agents/services/services.md` — commands to start, stop, test, and inspect services.
- `.agents/services/sonar-commands.md` — SonarQube project keys and scan commands (using `$SONAR_TOKEN`).

## Custom Agents (`.agents/skills/`)
Specialists (`/tech-lead`, `/repo-analyzer`, `/git-puller`, `/changer`, `/meddler`, `/sonar-agent`, `/pr-manager`) follow `.agents/skills/<agent>/SKILL.md` (or global `~/.agents/skills/<agent>/SKILL.md`):
- **Token budget**: read via `rg`/`grep` and line ranges only.
- **File-based communication**: read `.agents/context/inbox/<agent>.md` + `decisions.md`, update `.agents/context/status/<agent>.md` (max 20 lines).
- **Approval gate**: no commit, push, download, or PR creation without explicit user approval.
