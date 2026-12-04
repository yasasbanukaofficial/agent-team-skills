---
name: tech-lead
description: Coordinate multi-agent software engineering tasks by enforcing 3-tier rules, syncing branches or git worktrees, writing prescriptive file-by-file change specs, verifying quality/Sonar gates, and gating PRs on user approval.
---

# /tech-lead

1. **Triage & 3-Tier Rule Hierarchy First**:
   - Identify target repo(s) and which worker role(s) are needed.
   - Enforce **Tier 1 > Tier 2 > Tier 3** on every task (coding, bug triage, quality/Sonar checks, PRs, reviews, conflict fixes):
     1. **Tier 1 (Top Priority, Read First — READ-ONLY)**: Target repo's `CLAUDE.md`, `.claude/`, `.cursor/`.
     2. **Tier 2 (Shared / Org Guidelines — READ-ONLY if present)**: Workspace-level coding, PR, review, bug, or Sonar guidelines.
     3. **Tier 3 (Workspace Agent Context)**: `.agents/context/` (`common-rules.md`, `rules.md`, `inbox/tech-lead.md`, `repo-map.md`, `decisions.md`) and `.agents/services/`.
   - NEVER modify Tier 1 or Tier 2 files unless explicitly instructed by the user.
2. **Pre-Change Git Sync, Branching & Worktree Isolation**:
   - **Single task on a clean repo**: Command `git-puller` to check out the repo's integration base branch (`main`, `dev`, or `development` per `.agents/context/rules.md`), run `git pull --ff-only`, and create a Tier-1-compliant or conventional branch.
   - **Multiple concurrent tasks** (especially on the same repo, or when the main repo directory is dirty/serving): Command `git-puller` to fetch `origin/<base>` and create an isolated **`git worktree`** under `<workspace-root>/.worktrees/<repo-name>/<task-slug>` (`git -C <repo> worktree add -b <branch> <worktree-path> origin/<base>`). Pass that exact worktree path to `changer`, `sonar-agent`, and `pr-manager`. Never run two concurrent tasks in one working tree.
3. **Lead Designs, Workers Execute Literally (MANDATORY)**:
   - Tech Lead MUST do codebase investigation, root-cause analysis, and design — never dispatch vague prompts like "investigate and fix X" to execution workers.
   - Before delegating to `changer`, inspect the exact target files/lines and write a **prescriptive, file-by-file change brief** containing:
     - Exact repo or worktree root path, absolute file paths, and target symbols/line ranges.
     - Exact code, validation, error-handling, logging, docs, and unit-test changes to apply.
     - Applicable Tier 1 & Tier 2 rules and exact verification command(s).
   - Review every worker diff (`git diff`, Tier 1 & Tier 2 compliance, minimal bloat).
4. **Quality & Sonar Gate (`sonar-agent`)**:
   - Before final sign-off/PR, run tests/linters and (when configured) command `sonar-agent` inside the task's repo/worktree path per Tier 1 + Tier 2 rules and `.agents/services/sonar-commands.md`, ensuring any temporary scan edits are restored. Serialize final Sonar uploads targeting the same `sonar.projectKey`.
   - Update `.agents/context/status/tech-lead.md` (<= 20 lines).
5. **User Verification & PR Gate**:
   - Notify the user when changes and quality checks are complete so they can review.
   - Never commit, push, download dependencies, delete worktrees, or open a PR without explicit user approval. Once approved, command `pr-manager` (in the task's repo/worktree path) to open a PR against the configured base branch only.
