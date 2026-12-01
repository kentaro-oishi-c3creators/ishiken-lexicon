import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SCAN_DIRS = ["src", "public"];
if (fs.existsSync(path.join(ROOT, "out"))) {
  SCAN_DIRS.push("out");
}

const FORBIDDEN_PATTERNS = [
  { label: "Google Drive URL", regex: /drive\.google\.com/i },
  { label: "Google Docs URL", regex: /docs\.google\.com/i },
  { label: "Private Sources File Ref", regex: /02_sources_private/i },
  { label: "Gmail Address", regex: /[a-zA-Z0-9._%+-]+@gmail\.com/i },
  { label: "Corporate Email", regex: /insight-lab\.co\.jp/i },
  { label: "Employer Name (INSIGHT LAB)", regex: /INSIGHT\s*LAB/i },
  { label: "Internal Tool/Client Context (Qlik)", regex: /\bQlik\b/i },
  { label: "Internal Tool Context (oVice)", regex: /\boVice\b/i },
  { label: "Internal Tool Context (Snowflake)", regex: /\bSnowflake\b/i },
  { label: "Person Name (遠山)", regex: /遠山/ },
];

const TEXT_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".json",
  ".css",
  ".html",
  ".md",
  ".txt",
]);

function walk(dir, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, results);
    } else if (TEXT_EXTENSIONS.has(path.extname(entry.name))) {
      results.push(fullPath);
    }
  }
  return results;
}

let findings = 0;

for (const dir of SCAN_DIRS) {
  const files = walk(path.join(ROOT, dir));
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.regex.test(content)) {
        findings++;
        console.error(
          `[PRIVACY FAIL] ${rule.label} matched in ${path.relative(ROOT, file)}`
        );
      }
    }
  }
}

if (findings > 0) {
  console.error(`\nPrivacy audit failed with ${findings} match(es).`);
  process.exit(1);
} else {
  console.log(
    `Privacy audit passed across ${SCAN_DIRS.join(", ")} (0 forbidden matches).`
  );
}
