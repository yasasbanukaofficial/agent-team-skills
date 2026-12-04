# Security Policy

## Scope & Guarantees

The skills and templates in `agent-team-skills` are static Markdown instructions, local shell/Node helper scripts, and project context templates:

- **No external network calls** in `scripts/` or `scaffold/` templates.
- **No dynamic code execution (`eval` / `new Function`)** in `scripts/verify-skills.mjs`.
- **No hardcoded credentials or tokens**: quality/Sonar scripts read `$SONAR_TOKEN` or project-local environment variables at runtime.
- **Explicit approval gates**: no skill commits, pushes, downloads packages, or opens pull requests without explicit user approval.

## Reporting a Vulnerability

If you discover a security issue, prompt-injection vector, or unsafe pattern in any skill or script, please open a private security advisory on GitHub or email `yixbinfo@gmail.com`.
