# Decisions Log

<!-- Keep entries concise; prune stale entries. -->
- **3-Tier Rule Precedence**: All agents enforce **Tier 1** (target repo `CLAUDE.md`, `.claude/`, `.cursor/`) > **Tier 2** (shared/org guidelines if present) > **Tier 3** (`.agents/`).
- **Concurrent Task Isolation**: Parallel tasks on the same repository (or when the main checkout is dirty/serving) MUST run in isolated `git worktree` directories under `.worktrees/<repo-name>/<task-slug>`.
- **Approval Gates**: Never commit, push, open a PR, download dependencies, or delete a worktree without explicit user approval.
