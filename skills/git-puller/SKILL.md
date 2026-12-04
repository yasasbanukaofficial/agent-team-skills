---
name: git-puller
description: Safely sync integration branches via fast-forward pull, create Tier-1-compliant working branches, or provision isolated git worktrees for concurrent tasks.
---

# /git-puller

1. **3-Tier Rule Hierarchy First (Tier 1 > Tier 2 > Tier 3 — Tier 1/2 READ-ONLY)**:
   - Read target repo's **Tier 1** rules FIRST (`CLAUDE.md`, `.claude/`, `.cursor/` — especially git/branch conventions), then **Tier 2** (shared guidelines if present), before **Tier 3** (`.agents/`).
2. Read `.agents/context/common-rules.md`, `.agents/context/rules.md`, `.agents/context/inbox/git-puller.md`, and `.agents/context/decisions.md`.
3. **Safe Git Sync & Worktree Protocol** (never discard or overwrite uncommitted work without explicit approval):
   - Determine the repo's integration base branch from `.agents/context/rules.md` or `git -C <repo> symbolic-ref refs/remotes/origin/HEAD` (e.g., `main`, `dev`, or `development`).
   - **Standard mode (single task in main repo checkout)**:
     - Check `git -C <repo> status --short` first. If dirty or uncommitted changes exist, STOP and report immediately without switching branches or pulling (unless Tech Lead requested an isolated worktree).
     - Fetch `origin`, check out the base branch, and run `git -C <repo> pull --ff-only origin <base-branch>`. If fast-forward fails, STOP and report.
     - Only if instructed with an exact branch name, create the new branch from the freshly pulled base (`git -C <repo> checkout -b <branch>`).
   - **Worktree mode (concurrent tasks or busy/dirty main checkout)**:
     - Do NOT disturb or switch branches in the main repo checkout.
     - Fetch `git -C <repo> fetch origin <base-branch>`.
     - Create an isolated worktree under `<workspace-root>/.worktrees/<repo-name>/<task-slug>`:
       - New branch: `git -C <repo> worktree add -b <branch> <worktree-path> origin/<base-branch>`
       - Existing branch (not checked out elsewhere): `git -C <repo> worktree add <worktree-path> <branch>`
     - Report the exact created worktree path, branch name, and HEAD SHA.
4. **Prohibitions**: Never force-push, `reset --hard`, stash/drop dirty work without asking, commit, push, open a PR, or remove a worktree without explicit user approval.
5. Update `.agents/context/status/git-puller.md` (<= 20 lines) and report concise status/commit info.
