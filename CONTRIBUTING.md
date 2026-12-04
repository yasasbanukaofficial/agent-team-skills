# Contributing

Contributions to `agent-team-skills` are welcome.

## Guidelines

1. **Keep skills project-agnostic**: Never hardcode company, client, proprietary repository names, internal URLs, or tokens into `skills/`, `scaffold/`, or `scripts/`.
2. **Respect 3-tier rule precedence**: Any project's own rules (`CLAUDE.md`, `.claude/`, `.cursor/`) always outrank shared guidelines and `.agents/` defaults.
3. **Keep status & context lean**: Keep `SKILL.md` concise and status templates under 20 lines.
4. **Use Conventional Commits**:
   - `feat(skills): ...`
   - `feat(scaffold): ...`
   - `fix(scripts): ...`
   - `docs: ...`
   - `ci: ...`

## Local Verification

Before opening a pull request, run:

```bash
node --check scripts/verify-skills.mjs
node scripts/verify-skills.mjs
bash -n scripts/init-project.sh scaffold/.agents/scripts/meddler-check.sh
bash scaffold/.agents/scripts/meddler-check.sh
npx --yes skills add . --list
```
