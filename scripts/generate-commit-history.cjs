const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..");
const outFile = path.join(projectRoot, "src/data/commitHistory.json");

const SEP = "\x1f";
const START = "\x02COMMIT\x03";

// Header fields (hash, date, subject) joined by SEP on ONE line, then a real
// newline, then the body (%b), which may itself span multiple lines.
const raw = execSync(
  `git log --date=iso-strict --shortstat --pretty=format:"${START}%H${SEP}%ad${SEP}%s%n%b"`,
  { cwd: projectRoot, maxBuffer: 10 * 1024 * 1024 },
).toString();

const blocks = raw.split(START).filter(Boolean);

const commits = blocks.map((block) => {
  const newlineIdx = block.indexOf("\n");
  const headerLine = newlineIdx === -1 ? block : block.slice(0, newlineIdx);
  const rest = newlineIdx === -1 ? "" : block.slice(newlineIdx + 1);
  const [hash, date, subject] = headerLine.split(SEP);

  const statMatch = rest.match(/(\d+) files? changed(?:, (\d+) insertions?\(\+\))?(?:, (\d+) deletions?\(-\))?/);
  const body = rest
    .replace(/\n*\d+ files? changed.*$/s, "")
    .replace(/\n*Co-Authored-By:.*$/gim, "")
    .trim();

  return {
    hash: hash.slice(0, 7),
    date,
    subject,
    body,
    filesChanged: statMatch ? parseInt(statMatch[1], 10) : 0,
    insertions: statMatch && statMatch[2] ? parseInt(statMatch[2], 10) : 0,
    deletions: statMatch && statMatch[3] ? parseInt(statMatch[3], 10) : 0,
  };
});

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(commits, null, 2) + "\n");
console.log(`Wrote ${commits.length} commits to ${path.relative(projectRoot, outFile)}`);
