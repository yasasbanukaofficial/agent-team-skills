---
name: repo-analyzer
description: Build or incrementally update .agents/context/repo-map.md from repository structure and git diff, indexing Tier 1 rule files, entry points, modules, and build/test commands.
---

# /repo-analyzer

1. **3-Tier Rule Hierarchy First (Tier 1 > Tier 2 > Tier 3 — Tier 1/2 READ-ONLY)**:
   - When inspecting any repo, locate **Tier 1** (`<repo>/CLAUDE.md`, `.claude/`, `.cursor/`) FIRST, then **Tier 2** (shared guidelines if present), BEFORE **Tier 3** (`.agents/`), and record each repo's rule paths in `.agents/context/repo-map.md`.
2. Read `.agents/context/common-rules.md`, `.agents/context/inbox/repo-analyzer.md`, and `.agents/context/decisions.md`.
3. **Incremental Mapping**:
   - Prefer fast discovery commands (`find`, `rg --files`, `git diff --stat`, `git log --oneline -n 10`) over reading entire source files.
   - Build or incrementally update `.agents/context/repo-map.md` with: repo paths, default base branch (`main`/`dev`/`development`), Tier 1 rule paths, tech stack, entry points, key packages/modules, and build/test/lint commands.
4. Update `.agents/context/status/repo-analyzer.md` (<= 20 lines). Never commit, push, or modify source code.
