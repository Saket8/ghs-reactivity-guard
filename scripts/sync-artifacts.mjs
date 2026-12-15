/**
 * Build/sync utility for ghs-reactivity-guard.
 * 1. Compiles canonical JSON files in data/ into isomorphic ES2022 module src/datasets.js
 *    so browser bundles, GitHub Pages, and Node ESM run synchronously with zero fetch() or node:fs.
 * 2. Copies canonical src/*.js modules into docs/guard/*.js for self-contained GitHub Pages hosting.
 *
 * Pass --check to verify zero drift without writing files (used in CI and tests).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "data");
const SRC_DIR = path.join(ROOT, "src");
const DOCS_GUARD_DIR = path.join(ROOT, "docs", "guard");

const checkOnly = process.argv.includes("--check");

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function buildDatasetsModule() {
  const reactivityData = readJson(path.join(DATA_DIR, "reactivity-groups.json"));
  const reagentsData = readJson(path.join(DATA_DIR, "reagents.json"));
  const wasteStreamsData = readJson(path.join(DATA_DIR, "waste-streams.json"));

  const banner = [
    "// AUTO-GENERATED FILE — DO NOT EDIT DIRECTLY.",
    "// Run `node scripts/sync-artifacts.mjs` after modifying files in data/.",
    ""
  ].join("\n");

  return (
    banner +
    `export const REACTIVITY_DATA = ${JSON.stringify(reactivityData, null, 2)};\n\n` +
    `export const REAGENTS_DATA = ${JSON.stringify(reagentsData, null, 2)};\n\n` +
    `export const WASTE_STREAMS_DATA = ${JSON.stringify(wasteStreamsData, null, 2)};\n`
  );
}

function syncFile(targetPath, expectedContent) {
  const exists = fs.existsSync(targetPath);
  const current = exists ? fs.readFileSync(targetPath, "utf8") : null;
  if (current === expectedContent) {
    return false;
  }
  if (checkOnly) {
    throw new Error(`Artifact out of sync: ${path.relative(ROOT, targetPath)}`);
  }
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, expectedContent, "utf8");
  return true;
}

const datasetsContent = buildDatasetsModule();
const datasetsPath = path.join(SRC_DIR, "datasets.js");
const changed = [];

if (syncFile(datasetsPath, datasetsContent)) {
  changed.push(path.relative(ROOT, datasetsPath));
}

if (fs.existsSync(SRC_DIR)) {
  const srcFiles = fs.readdirSync(SRC_DIR).filter((name) => name.endsWith(".js")).sort();
  if (!checkOnly) {
    fs.mkdirSync(DOCS_GUARD_DIR, { recursive: true });
  }
  for (const fileName of srcFiles) {
    const content = fs.readFileSync(path.join(SRC_DIR, fileName), "utf8");
    const target = path.join(DOCS_GUARD_DIR, fileName);
    if (syncFile(target, content)) {
      changed.push(path.relative(ROOT, target));
    }
  }
  if (fs.existsSync(DOCS_GUARD_DIR)) {
    const stale = fs.readdirSync(DOCS_GUARD_DIR).filter((name) => !srcFiles.includes(name));
    if (stale.length > 0) {
      if (checkOnly) {
        throw new Error(`Stale files in docs/guard/: ${stale.join(", ")}`);
      }
      for (const name of stale) {
        fs.unlinkSync(path.join(DOCS_GUARD_DIR, name));
      }
    }
  }
}

if (checkOnly) {
  console.log("ghs-reactivity-guard artifacts are 100% in sync.");
} else {
  console.log(
    changed.length === 0
      ? "No artifact updates required."
      : `Synced ${changed.length} artifact(s): ${changed.join(", ")}`
  );
}
