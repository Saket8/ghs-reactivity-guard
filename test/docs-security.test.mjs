import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const BANNED_SINK_PATTERNS = [
  { name: "innerHTML", regex: /\.innerHTML\b/ },
  { name: "outerHTML", regex: /\.outerHTML\b/ },
  { name: "insertAdjacentHTML", regex: /\.insertAdjacentHTML\b/ },
  { name: "eval()", regex: /\beval\s*\(/ },
  { name: "new Function", regex: /\bnew\s+Function\b/ },
  { name: "style.cssText", regex: /\.style\.cssText\b/ },
  { name: "setAttribute('style')", regex: /setAttribute\s*\(\s*["']style["']/i },
  { name: "<style> tag", regex: /<style\b/i },
  { name: "inline style attribute", regex: /\sstyle\s*=\s*["']/i }
];

function listFilesRecursive(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...listFilesRecursive(full));
    } else {
      out.push(full);
    }
  }
  return out;
}

test("src/ and docs/ contain zero banned HTML/CSS/JS sinks and zero node:* imports", () => {
  const targets = [
    ...listFilesRecursive(path.join(ROOT, "src")),
    ...listFilesRecursive(path.join(ROOT, "docs"))
  ];

  for (const filePath of targets) {
    if (!/\.(js|mjs|html|css)$/i.test(filePath)) {
      continue;
    }
    const content = fs.readFileSync(filePath, "utf8");
    const rel = path.relative(ROOT, filePath);

    assert.ok(!/from\s+["']node:/.test(content), `Browser module ${rel} imports node:*`);
    for (const sink of BANNED_SINK_PATTERNS) {
      assert.ok(!sink.regex.test(content), `Banned sink ${sink.name} found in ${rel}`);
    }
  }
});

test("docs/ static checker has zero parent escapes (../) and includes .nojekyll", () => {
  const docsDir = path.join(ROOT, "docs");
  assert.ok(fs.existsSync(path.join(docsDir, ".nojekyll")));

  for (const filePath of listFilesRecursive(docsDir)) {
    if (!/\.(js|html|css)$/i.test(filePath)) {
      continue;
    }
    const content = fs.readFileSync(filePath, "utf8");
    const rel = path.relative(ROOT, filePath);
    assert.ok(!/["']\.\.\//.test(content), `Disallowed parent path escape ../ in ${rel}`);
  }
});
