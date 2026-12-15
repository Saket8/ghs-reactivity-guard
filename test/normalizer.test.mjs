import test from "node:test";
import assert from "node:assert/strict";
import { resolveChemical } from "../src/index.js";

test("resolves exact names, synonyms, CAS numbers, and safe concentration tags", () => {
  const hno3 = resolveChemical("Nitric Acid 70%");
  assert.equal(hno3.matched, true);
  assert.equal(hno3.status, "KNOWN");
  assert.equal(hno3.cas, "7697-37-2");
  assert.deepStrictEqual(hno3.reactivityGroups, [4]);

  const hno3WithTag = resolveChemical("Nitric Acid (70%) (aq)");
  assert.equal(hno3WithTag.matched, true);
  assert.equal(hno3WithTag.cas, "7697-37-2");

  const byCas = resolveChemical("CAS: 67-64-1");
  assert.equal(byCas.matched, true);
  assert.equal(byCas.canonicalName, "Acetone");

  const thf = resolveChemical("thf");
  assert.equal(thf.matched, true);
  assert.equal(thf.peroxideGroup, "B");
  assert.equal(thf.maxMonthsOpened, 12);

  const ipe = resolveChemical("108-20-3");
  assert.equal(ipe.matched, true);
  assert.equal(ipe.canonicalName, "Isopropyl Ether");
  assert.equal(ipe.peroxideGroup, "A");
  assert.equal(ipe.maxMonthsOpened, 3);

  const xylene = resolveChemical("Xylene (Mixed Isomers)");
  assert.equal(xylene.matched, true);
  assert.equal(xylene.cas, "1330-20-7");
});

test("rejects multi-chemical compound and mixture strings into COMPOUND_MIXTURE_QUARANTINE", () => {
  const compounds = [
    "Nitric Acid + Acetone",
    "Acetone / Hexane",
    "NaOH & KOH",
    "Phenol and Ethanol",
    "THF solution in Hexane",
    "Sulfuric Acid mixture",
    "Chloroform; Methanol",
    "Nitric Acid with Water"
  ];

  for (const input of compounds) {
    const res = resolveChemical(input);
    assert.equal(res.matched, false, `Should reject compound: ${input}`);
    assert.equal(res.status, "QUARANTINE");
    assert.equal(res.reason, "COMPOUND_MIXTURE_QUARANTINE");
  }
});

test("rejects partial substrings and generic nouns into UNKNOWN_REAGENT QUARANTINE", () => {
  const partials = [
    "acid",
    "ether",
    "acetate",
    "ketone",
    "alcohol",
    "peroxide",
    "solvent",
    "ethyl",
    "acet",
    "potassium acetate",
    "Mystery Vial X",
    "Compound-XZ-409",
    "999999-99-9",
    "",
    "   ",
    null,
    undefined
  ];

  for (const input of partials) {
    const res = resolveChemical(input);
    assert.equal(res.matched, false, `Should reject ambiguous/unknown: ${String(input)}`);
    assert.equal(res.status, "QUARANTINE");
    assert.equal(res.reason, "UNKNOWN_REAGENT");
  }
});

test("resolveChemical returns defensive clones so caller mutations do not leak", () => {
  const first = resolveChemical("Acetone");
  first.reactivityGroups.push(999);
  first.rcraCodes.push("Z999");

  const second = resolveChemical("Acetone");
  assert.deepStrictEqual(second.reactivityGroups, [13]);
  assert.deepStrictEqual(second.rcraCodes, ["D001", "F003"]);
});
