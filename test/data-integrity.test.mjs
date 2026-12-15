import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { REACTIVITY_DATA, REAGENTS_DATA, WASTE_STREAMS_DATA } from "../src/datasets.js";
import { resolveChemical } from "../src/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function verifyCasCheckDigit(cas) {
  const m = /^(\d{2,7})-(\d{2})-(\d)$/.exec(cas);
  if (!m) {
    return false;
  }
  const digits = `${m[1]}${m[2]}`.split("").reverse().map(Number);
  const sum = digits.reduce((acc, digit, idx) => acc + digit * (idx + 1), 0);
  return sum % 10 === Number(m[3]);
}

test("package.json has zero runtime dependencies and valid ESM metadata", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  assert.equal(pkg.name, "ghs-reactivity-guard");
  assert.equal(pkg.type, "module");
  assert.equal(pkg.license, "Apache-2.0");
  assert.equal(pkg.dependencies, undefined);
  assert.equal(pkg.bin["ghs-reactivity-guard"], "./bin/cli.js");
  assert.equal(pkg.exports["."], "./src/index.js");
});

test("src/datasets.js is 100% in sync with canonical data/*.json files", () => {
  const reactivityJson = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "reactivity-groups.json"), "utf8"));
  const reagentsJson = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "reagents.json"), "utf8"));
  const wasteJson = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "waste-streams.json"), "utf8"));

  assert.deepStrictEqual(REACTIVITY_DATA, reactivityJson);
  assert.deepStrictEqual(REAGENTS_DATA, reagentsJson);
  assert.deepStrictEqual(WASTE_STREAMS_DATA, wasteJson);
});

test("docs/guard/*.js is byte-for-byte identical to src/*.js", () => {
  const srcDir = path.join(ROOT, "src");
  const guardDir = path.join(ROOT, "docs", "guard");
  const srcFiles = fs.readdirSync(srcDir).filter((f) => f.endsWith(".js")).sort();
  const guardFiles = fs.readdirSync(guardDir).filter((f) => f.endsWith(".js")).sort();

  assert.deepStrictEqual(guardFiles, srcFiles);
  for (const file of srcFiles) {
    const srcContent = fs.readFileSync(path.join(srcDir, file), "utf8");
    const guardContent = fs.readFileSync(path.join(guardDir, file), "utf8");
    assert.equal(guardContent, srcContent, `docs/guard/${file} drifted from src/${file}`);
  }
});

test("reactivity-groups.json defines >= 38 classes and all 7 EPA 40 CFR 264 App V groups", () => {
  assert.ok(REACTIVITY_DATA.groups.length >= 38, `Expected >= 38 groups, got ${REACTIVITY_DATA.groups.length}`);
  assert.equal(REACTIVITY_DATA.epaGroups.length, 7);

  const ids = REACTIVITY_DATA.groups.map((g) => g.id);
  const codes = REACTIVITY_DATA.groups.map((g) => g.code);
  assert.equal(new Set(ids).size, REACTIVITY_DATA.groups.length);
  assert.equal(new Set(codes).size, REACTIVITY_DATA.groups.length);

  for (let expected = 1; expected <= REACTIVITY_DATA.groups.length; expected += 1) {
    assert.ok(ids.includes(expected), `Missing sequential group id ${expected}`);
  }

  const seenPairs = new Set();
  for (const rule of REACTIVITY_DATA.rules) {
    assert.equal(rule.pair.length, 2);
    const [a, b] = rule.pair;
    assert.notEqual(a, b);
    assert.ok(ids.includes(a) && ids.includes(b));
    assert.ok(rule.severity === "CRITICAL" || rule.severity === "WARNING");
    assert.ok(typeof rule.hazard === "string" && rule.hazard.length > 0);
    assert.ok(typeof rule.epaGroup === "string" && rule.epaGroup.length > 0);
    assert.ok(typeof rule.explanation === "string" && rule.explanation.length > 10);

    const key = `${Math.min(a, b)}:${Math.max(a, b)}`;
    assert.ok(!seenPairs.has(key), `Duplicate pair rule: ${key}`);
    seenPairs.add(key);
  }
});

test("reagents.json has >= 75 unique curated reagents with valid CAS check digits and schema", () => {
  assert.ok(REAGENTS_DATA.length >= 75, `Expected >= 75 reagents, got ${REAGENTS_DATA.length}`);

  const validGroupIds = new Set(REACTIVITY_DATA.groups.map((g) => g.id));
  const validAffinities = new Set([
    "FLAMMABLE",
    "OXIDIZER",
    "ACID",
    "BASE",
    "WATER_REACTIVE",
    "PEROXIDE",
    "GENERAL"
  ]);

  const ids = new Set();
  const casSet = new Set();
  const names = new Set();

  for (const reagent of REAGENTS_DATA) {
    assert.ok(!ids.has(reagent.id), `Duplicate reagent id: ${reagent.id}`);
    assert.ok(!casSet.has(reagent.cas), `Duplicate CAS: ${reagent.cas}`);
    assert.ok(!names.has(reagent.canonicalName), `Duplicate canonicalName: ${reagent.canonicalName}`);
    ids.add(reagent.id);
    casSet.add(reagent.cas);
    names.add(reagent.canonicalName);

    assert.ok(verifyCasCheckDigit(reagent.cas), `Invalid CAS check digit for ${reagent.id}: ${reagent.cas}`);
    assert.ok(Array.isArray(reagent.reactivityGroups) && reagent.reactivityGroups.length >= 1);
    for (const gId of reagent.reactivityGroups) {
      assert.ok(validGroupIds.has(gId), `Invalid reactivity group ${gId} on ${reagent.id}`);
    }
    assert.ok(Array.isArray(reagent.ghsHazards));
    assert.ok(Array.isArray(reagent.rcraCodes));
    assert.equal(typeof reagent.halogenated, "boolean");
    assert.ok(validAffinities.has(reagent.cabinetAffinity), `Invalid affinity on ${reagent.id}: ${reagent.cabinetAffinity}`);
    assert.ok(typeof reagent.densityGml === "number" && reagent.densityGml > 0);

    if (reagent.peroxideGroup === "A") {
      assert.equal(reagent.maxMonthsOpened, 3);
    } else if (reagent.peroxideGroup === "B") {
      assert.equal(reagent.maxMonthsOpened, 12);
      assert.equal(reagent.inspectMonths, 6);
    } else if (reagent.peroxideGroup === "C") {
      assert.equal(reagent.maxMonthsOpened, 12);
    } else {
      assert.equal(reagent.peroxideGroup, null);
      assert.equal(reagent.maxMonthsOpened, null);
    }

    for (const token of [reagent.canonicalName, reagent.cas, ...reagent.synonyms]) {
      const resolved = resolveChemical(token);
      assert.equal(resolved.matched, true, `Token '${token}' for ${reagent.id} failed to resolve`);
      assert.equal(resolved.id, reagent.id, `Token '${token}' resolved to ${resolved.id} instead of ${reagent.id}`);
    }
  }
});
