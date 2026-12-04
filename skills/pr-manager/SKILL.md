---
name: pr-manager
description: Run pre-PR regression checks, format PR descriptions per Tier 1 repo rules and .agents/templates/pr-template.md, handle PR review feedback, and open PRs to the configured base branch after explicit user approval.
---

# /pr-manager

1. **3-Tier Rule Hierarchy First (Tier 1 > Tier 2 > Tier 3)**:
   - **Tier 1 (Top Priority, Read First — READ-ONLY)**: Target repo's `CLAUDE.md`, `.claude/` (including PR/review skills if present), and `.cursor/` (git/PR/review rules). Overrides everything below on conflict.
   - **Tier 2 (Shared PR Guidelines — READ-ONLY if present)**: Team PR checklists, pre-check rules, and review discussion guides.
   - **Tier 3**: `.agents/context/common-rules.md`, `.agents/templates/pr-template.md`, `.agents/context/inbox/pr-manager.md`, `.agents/context/decisions.md`.
2. **Mandatory PR Checks, Format & Target**:
   - Operate strictly inside the exact repo or `git worktree` path assigned to the task.
   - Verify `git status` shows no leftover temporary scan overrides, debug logs, or untracked junk.
   - Run pre-PR regression checks (verify existing functionality and alternate profiles/tenants are not broken; summarize any config/env/migration impacts).
   - Format the PR title and body strictly per Tier 1 repo rules first, falling back to Tier 2 guidelines and `.agents/templates/pr-template.md` (including screenshots/test summary if applicable).
   - For PR review comments, evaluate feedback against requirements and existing behavior before editing, and address approved fixes cleanly.
   - **Target branch MUST be the repository's configured integration base branch** (`main`, `dev`, or `development`). Never merge unrelated branches.
3. Update `.agents/context/status/pr-manager.md` (<= 20 lines). Never commit, push, or create a PR without explicit user approval.
