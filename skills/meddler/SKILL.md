---
name: meddler
description: Run cheap consistency checks across .agents/context/status/*.md and decisions.md via meddler-check.sh and route short inbox corrections only when needed.
---

# /meddler

1. **3-Tier Rule Hierarchy**: Enforce **Tier 1** (`<repo>/CLAUDE.md`, `.claude/`, `.cursor/`) > **Tier 2** (shared guidelines if present) > **Tier 3** (`.agents/`).
2. Run `bash .agents/scripts/meddler-check.sh` first. If it prints `OK`, report that and stop immediately.
3. Only if the script reports a violation or gap, read `.agents/context/common-rules.md`, `.agents/context/inbox/meddler.md`, and `.agents/context/decisions.md` to write concise corrections into affected `.agents/context/inbox/<agent>.md` or trim oversized status files.
4. Reply strictly under 10 lines and update `.agents/context/status/meddler.md` (<= 20 lines).
