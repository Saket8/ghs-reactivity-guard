import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLI_PATH = path.resolve(__dirname, "..", "bin", "cli.js");

function runCli(args, stdinText) {
  return spawnSync(process.execPath, [CLI_PATH, ...args], {
    input: stdinText,
    encoding: "utf8"
  });
}

test("CLI resolve exits 0 for known chemical and 3 for unknown/mixture", () => {
  const known = runCli(["resolve", "Nitric Acid 70%", "--format", "json"]);
  assert.equal(known.status, 0);
  const parsedKnown = JSON.parse(known.stdout);
  assert.equal(parsedKnown.matched, true);
  assert.equal(parsedKnown.cas, "7697-37-2");

  const unknown = runCli(["resolve", "Mystery Vial X", "--format", "json"]);
  assert.equal(unknown.status, 3);
  const parsedUnknown = JSON.parse(unknown.stdout);
  assert.equal(parsedUnknown.matched, false);
  assert.equal(parsedUnknown.reason, "UNKNOWN_REAGENT");
});

test("CLI audit exits 0 (PASS), 2 (CRITICAL), 3 (QUARANTINE), and 1 (invalid input)", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ghs-cli-"));
  try {
    const cleanFile = path.join(tmpDir, "clean.json");
    fs.writeFileSync(cleanFile, JSON.stringify([
      { id: "1", label: "Acetone", cabinet: "CAB-1", liters: 2 },
      { id: "2", label: "Ethanol", cabinet: "CAB-1", liters: 2 }
    ]));
    const cleanRes = runCli(["audit", cleanFile, "--now", "2026-12-14"]);
    assert.equal(cleanRes.status, 0);
    assert.equal(JSON.parse(cleanRes.stdout).status, "PASS");

    const criticalRes = runCli(
      ["audit", "-", "--now", "2026-12-14", "--format", "table"],
      JSON.stringify([
        { id: "1", label: "Nitric Acid 70%", cabinet: "CAB-1", liters: 2 },
        { id: "2", label: "Acetone", cabinet: "CAB-1", liters: 2 }
      ])
    );
    assert.equal(criticalRes.status, 2);
    assert.match(criticalRes.stdout, /CRITICAL/);

    const quarRes = runCli(
      ["audit", "-", "--now", "2026-12-14"],
      JSON.stringify([{ id: "1", label: "Mystery Vial X", cabinet: "CAB-1" }])
    );
    assert.equal(quarRes.status, 3);
    assert.equal(JSON.parse(quarRes.stdout).status, "QUARANTINE");

    const badJson = runCli(["audit", "-"], "{bad json");
    assert.equal(badJson.status, 1);

    const missingFile = runCli(["audit", path.join(tmpDir, "does-not-exist.json")]);
    assert.equal(missingFile.status, 1);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("CLI partition and waste exit codes behave deterministically", () => {
  const partOk = runCli(
    ["partition", "-", "--now", "2026-12-14", "--format", "json"],
    JSON.stringify([
      { id: "1", label: "Nitric Acid 70%", cabinet: "CAB-1", liters: 2 },
      { id: "2", label: "Acetone", cabinet: "CAB-1", liters: 2 }
    ])
  );
  assert.equal(partOk.status, 0);
  assert.equal(JSON.parse(partOk.stdout).solvable, true);

  const wasteMixed = runCli(
    ["waste", "-", "--format", "json"],
    JSON.stringify([
      { id: "W1", label: "Chloroform", liters: 2 },
      { id: "W2", label: "Acetone", liters: 4 }
    ])
  );
  assert.equal(wasteMixed.status, 2);
  assert.equal(JSON.parse(wasteMixed.stdout).estimatedSurchargeUsd, 1200);
});
