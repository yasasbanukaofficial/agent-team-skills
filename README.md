# agent-team-skills

[![skills.sh](https://img.shields.io/badge/skills.sh-agent--team--skills-0f5257)](https://skills.sh/yasasbanukaofficial/agent-team-skills)
[![Verify Skills](https://github.com/yasasbanukaofficial/agent-team-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/yasasbanukaofficial/agent-team-skills/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-111216.svg)](LICENSE)

Reusable multi-agent engineering workflow, specialist skills, and `.agents/` workspace scaffold for any single-repo or multi-repo project.

Designed around a strict **3-tier rule hierarchy**, **lead-designs / workers-execute** orchestration, **`git worktree` isolation** for concurrent tasks, **SonarQube / quality gates**, and **explicit approval gates**.

---

## Install

### Option 1 — Install globally as skills (`npx skills`)

```bash
npx skills add yasasbanukaofficial/agent-team-skills -g
```

Then run `/agent-team-init` inside any project to scaffold `AGENTS.md` and `.agents/`.

### Option 2 — Clone and bootstrap a project directly

```bash
git clone https://github.com/yasasbanukaofficial/agent-team-skills.git
./agent-team-skills/scripts/init-project.sh /path/to/your-project
```

Works with Antigravity, Claude Code, Cursor, Codex, OpenCode, and Gemini.

---

## Workflow

```mermaid
%%{init: {"theme": "dark", "themeVariables": {"background": "#0b1220", "primaryColor": "#1e293b", "primaryTextColor": "#ffffff", "primaryBorderColor": "#64748b", "textColor": "#ffffff", "lineColor": "#cbd5e1", "fontSize": "14px", "edgeLabelBackground": "#0b1220", "clusterBkg": "#0f172a", "clusterBorder": "#334155"}}}%%
flowchart LR
    A["1. /tech-lead\nTriage Tier 1-3 Rules & Plan"] --> B["2. /git-puller\nSync Base or Git Worktree"]
    B --> C["3. /changer\nApply Prescriptive Spec"]
    C --> D["4. /sonar-agent\nTests, Coverage & Sonar"]
    D --> E{"5. User\nApproval Gate"}
    E -->|Approved| F["6. /pr-manager\nPre-check & PR to Base"]

    classDef lead fill:#172554,stroke:#60a5fa,color:#ffffff;
    classDef git fill:#2e1065,stroke:#c084fc,color:#ffffff;
    classDef exec fill:#052e2b,stroke:#2dd4bf,color:#ffffff;
    classDef gate fill:#422006,stroke:#fbbf24,color:#ffffff;
    classDef pr fill:#064e3b,stroke:#34d399,color:#ffffff;

    class A lead;
    class B git;
    class C,D exec;
    class E gate;
    class F pr;
```

---

## Skills

| Command | Role | What it does |
|---|---|---|
| `/agent-team-init` | Bootstrap | Scaffolds `AGENTS.md`, `.agents/context/`, `scripts/`, `services/`, and `templates/` into any project. |
| `/tech-lead` | Orchestrator | Reads Tier 1–3 rules, investigates code, writes exact file-by-file change briefs, and gates commits/PRs. |
| `/repo-analyzer` | Mapper | Indexes modules, entry points, base branches, build/test commands, and Tier 1 rules into `repo-map.md`. |
| `/git-puller` | Git Sync | Safely pulls `main`/`dev`/`development` (`--ff-only`) or creates isolated `.worktrees/` for parallel tasks. |
| `/changer` | Executor | Literally applies Tech Lead's prescriptive edits inside the assigned repo or worktree and runs targeted tests. |
| `/meddler` | Consistency | Runs `.agents/scripts/meddler-check.sh` (`<= 20` line status cap, `state:` checks) without wasting tokens. |
| `/sonar-agent` | Quality Gate | Runs coverage & SonarQube checks, fixes issues if authorized, restores temp overrides, and reports metrics. |
| `/pr-manager` | PR & Review | Runs regression pre-checks, formats PRs from Tier 1 / `pr-template.md`, and opens PRs after approval. |

---

## Core Design Principles

1. **3-Tier Rule Precedence (`Tier 1 > Tier 2 > Tier 3`)**
   - **Tier 1 (Top Priority, Read-Only):** Target repo's `CLAUDE.md`, `.claude/`, `.cursor/`.
   - **Tier 2 (Read-Only if present):** Shared organization/workspace guidelines.
   - **Tier 3 (Workspace Context):** `.agents/` (`context/`, `services/`, `scripts/`, `templates/`).
2. **Concurrent Task Isolation via `git worktree`**
   - Parallel tasks on the same repository run in isolated `.worktrees/<repo-name>/<task-slug>` checkouts so edits, builds, and temporary scan overrides never collide.
3. **Lean File-Based State**
   - Worker statuses live in `.agents/context/status/<agent>.md` (enforced `<= 20` lines via `meddler-check.sh`), decisions in `decisions.md`, and recurring fixes in `mistakes.md`.
4. **Strict Approval Gates**
   - No commit, push, PR creation, package download, or worktree deletion happens without explicit user approval.

---

## Verify Locally

```bash
node --check scripts/verify-skills.mjs
node scripts/verify-skills.mjs
bash -n scripts/init-project.sh scaffold/.agents/scripts/meddler-check.sh
bash scaffold/.agents/scripts/meddler-check.sh
npx --yes skills add . --list
```

[Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [MIT License](LICENSE)
