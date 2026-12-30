const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const version = process.argv[2];
if (!version) {
  console.error("Usage: bun run release-notes <version>");
  process.exit(1);
}

const IGNORED_LINES = [/^increment version$/i, /^co-authored-by:/i];
const outputPath = path.join(__dirname, "..", "release-notes-draft.md");

const log = execFileSync("git", ["log", "--reverse", "--no-merges", "--format=%B", "main..HEAD"], { encoding: "utf8" });

const items = log
  .split(/\r?\n/)
  .map((line) => line.replace(/^\s*[-*]\s+/, "").trim())
  .filter((line) => line !== "" && !IGNORED_LINES.some((pattern) => pattern.test(line)));

if (items.length === 0) {
  console.error("No commits found on this branch that aren't on main.");
  process.exit(1);
}

fs.writeFileSync(outputPath, `## v${version}\n\n${items.map((item) => `- ${item}`).join("\n")}\n`, "utf8");
console.log(`Wrote ${items.length} items to ${outputPath}`);
