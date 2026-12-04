import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const errors = [];

const manifestPath = path.join(root, "skills.sh.json");
let manifest;
try {
  manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
} catch (err) {
  console.error(`Invalid skills.sh.json: ${err.message}`);
  process.exit(1);
}

const listedSkills = new Set();
for (const group of manifest.groupings ?? []) {
  if (!group.title || !Array.isArray(group.skills)) {
    errors.push("Each grouping in skills.sh.json must have title and skills[]");
    continue;
  }
  for (const skillName of group.skills) {
    listedSkills.add(skillName);
    const skillFile = path.join(root, "skills", skillName, "SKILL.md");
    if (!fs.existsSync(skillFile)) {
      errors.push(`Missing SKILL.md for skill '${skillName}' listed in skills.sh.json`);
    }
  }
}

const skillsDir = path.join(root, "skills");
for (const entry of fs.readdirSync(skillsDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const skillName = entry.name;
  if (!listedSkills.has(skillName)) {
    errors.push(`Skill '${skillName}' exists in skills/ but is missing from skills.sh.json`);
  }
  const skillFile = path.join(skillsDir, skillName, "SKILL.md");
  if (!fs.existsSync(skillFile)) {
    errors.push(`Missing SKILL.md in skills/${skillName}`);
    continue;
  }
  const content = fs.readFileSync(skillFile, "utf8");
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fmMatch) {
    errors.push(`Missing YAML frontmatter in skills/${skillName}/SKILL.md`);
    continue;
  }
  const frontmatter = fmMatch[1];
  const nameMatch = frontmatter.match(/^name:\s*(.+)$/m);
  const descMatch = frontmatter.match(/^description:\s*(.+)$/m);
  if (!nameMatch || nameMatch[1].trim() !== skillName) {
    errors.push(`Frontmatter name mismatch in skills/${skillName}/SKILL.md`);
  }
  if (!descMatch || descMatch[1].trim().length < 10) {
    errors.push(`Frontmatter description too short or missing in skills/${skillName}/SKILL.md`);
  }
}

const requiredScaffoldFiles = [
  "scaffold/AGENTS.md",
  "scaffold/.agents/context/common-rules.md",
  "scaffold/.agents/context/rules.md",
  "scaffold/.agents/context/decisions.md",
  "scaffold/.agents/context/mistakes.md",
  "scaffold/.agents/context/repo-map.md",
  "scaffold/.agents/scripts/meddler-check.sh",
  "scaffold/.agents/services/links.md",
  "scaffold/.agents/services/services.md",
  "scaffold/.agents/services/sonar-commands.md",
  "scaffold/.agents/templates/pr-template.md",
];

for (const rel of requiredScaffoldFiles) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing scaffold file: ${rel}`);
  }
}

const secretPatterns = [
  /\bsqp_[a-zA-Z0-9]{10,}\b/,
  /\bsqu_[a-zA-Z0-9]{10,}\b/,
  /\bsqa_[a-zA-Z0-9]{10,}\b/,
  /1qaz@WSX/i,
  /\b(seylan|paymedia|directpay)\b/i,
];

function walkFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

for (const file of walkFiles(root)) {
  if (file.endsWith("verify-skills.mjs")) continue;
  const text = fs.readFileSync(file, "utf8");
  for (const pattern of secretPatterns) {
    if (pattern.test(text)) {
      errors.push(`Disallowed token/proprietary reference (${pattern}) in ${path.relative(root, file)}`);
    }
  }
}

if (errors.length > 0) {
  console.error("Verification failed:");
  for (const e of errors) console.error(` - ${e}`);
  process.exit(1);
}

console.log(`OK: Verified ${listedSkills.size} skills, scaffold files, and hygiene checks.`);
