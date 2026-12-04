#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
SCAFFOLD_DIR="$REPO_ROOT/scaffold"
SKILLS_DIR="$REPO_ROOT/skills"

FORCE=false
TARGET_DIR="."

for arg in "$@"; do
  case "$arg" in
    --force)
      FORCE=true
      ;;
    -h|--help)
      echo "Usage: $(basename "$0") [target-dir] [--force]"
      echo "Bootstraps AGENTS.md and .agents/ (context, scripts, services, templates, skills) into target-dir."
      exit 0
      ;;
    *)
      TARGET_DIR="$arg"
      ;;
  esac
done

mkdir -p "$TARGET_DIR"
TARGET_DIR="$(cd "$TARGET_DIR" && pwd)"

copy_file() {
  local src="$1"
  local dst="$2"
  mkdir -p "$(dirname "$dst")"
  if [[ -e "$dst" && "$FORCE" != "true" ]]; then
    echo "SKIP (exists): $dst"
  else
    cp "$src" "$dst"
    echo "WRITE: $dst"
  fi
}

copy_file "$SCAFFOLD_DIR/AGENTS.md" "$TARGET_DIR/AGENTS.md"

while IFS= read -r -d '' file; do
  rel="${file#"$SCAFFOLD_DIR/"}"
  copy_file "$file" "$TARGET_DIR/$rel"
done < <(find "$SCAFFOLD_DIR/.agents" -type f -print0 | sort -z)

for skill in tech-lead repo-analyzer git-puller changer meddler sonar-agent pr-manager; do
  if [[ -f "$SKILLS_DIR/$skill/SKILL.md" ]]; then
    copy_file "$SKILLS_DIR/$skill/SKILL.md" "$TARGET_DIR/.agents/skills/$skill/SKILL.md"
  fi
done

chmod +x "$TARGET_DIR/.agents/scripts/meddler-check.sh"
bash "$TARGET_DIR/.agents/scripts/meddler-check.sh"

echo "Initialized agent-team workspace at: $TARGET_DIR"
