# Project Rules & Working Setup

- **Rule Hierarchy (3-Tier Precedence & Protected Files)**: Always follow **Tier 1** (target repo `CLAUDE.md`, `.claude/`, `.cursor/`) > **Tier 2** (shared/org guidelines if present) > **Tier 3** (`.agents/`). Never edit Tier 1/Tier 2 rule files unless explicitly asked.
- **Git Base Branches**:
  - Default integration branch: `main` (update this list for repos that use `dev`, `development`, etc.).
  <!-- Example:
  - `my-backend`: `dev`
  - `my-frontend`: `main`
  -->
- **Concurrent Tasks & `git worktree`**:
  - When running multiple tasks at once on the same repo (or while the main repo checkout has uncommitted work or a running dev server), use `git worktree` under `<workspace-root>/.worktrees/<repo-name>/<task-slug>` (never inside the repo directory itself).
  - Fetch `origin/<base>` and add a worktree with a unique branch (`git -C <repo> worktree add -b <branch> <worktree-path> origin/<base>`). Copy untracked `.env` or link/install deps in the worktree if needed.
  - Pass the explicit worktree path to `changer`, `sonar-agent`, and `pr-manager`. Remove worktrees only after PR merge or explicit user approval (`git -C <repo> worktree remove <path>`).
- **Quality & SonarQube Standard**:
  - Run project test/lint/coverage suites before handoff. If SonarQube is configured, follow Tier 1/Tier 2 Sonar guidelines and `.agents/services/sonar-commands.md` using `$SONAR_TOKEN` (never commit tokens). Serialize uploads per `sonar.projectKey` when parallel tasks target the same project.
- **Living Documentation**: Keep `.agents/services/links.md`, `.agents/services/services.md`, `.agents/services/sonar-commands.md`, `.agents/context/rules.md`, and `.agents/context/mistakes.md` updated whenever services, ports, configs, or workflows change.
