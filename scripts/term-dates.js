/**
 * Writes src/data/termDates.json: the first and last commit date of every
 * term file, read from git history (renames followed). The Article schema
 * uses these as datePublished / dateModified.
 *
 * The file is committed rather than computed during the build, because the
 * deploy may clone without full history. Run `npm run dates` after adding or
 * editing terms and commit the result.
 */
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const src = path.join(root, "src");
const out = path.join(src, "data", "termDates.json");

const dates = {};
for (const file of fs.readdirSync(src).filter((f) => f.endsWith(".md")).sort()) {
  const log = execFileSync(
    "git",
    ["log", "--follow", "--format=%aI", "--", path.join("src", file)],
    { cwd: root, encoding: "utf8" }
  )
    .trim()
    .split("\n")
    .filter(Boolean);
  if (!log.length) continue;
  dates[file.replace(/\.md$/, "")] = {
    published: log[log.length - 1],
    modified: log[0],
  };
}

fs.writeFileSync(out, JSON.stringify(dates, null, 2) + "\n");
console.log(`Wrote ${Object.keys(dates).length} term dates to ${path.relative(root, out)}`);
