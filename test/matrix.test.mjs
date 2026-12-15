import test from "node:test";
import assert from "node:assert/strict";
import {
  listReactivityGroups,
  listEpaGroups,
  getReactivityGroup,
  isIncompatible,
  getPairHazard,
  checkChemicalPair
} from "../src/index.js";

test("matrix enforces strict mathematical symmetry across ALL N x N group pairs", () => {
  const groups = listReactivityGroups();
  assert.ok(groups.length >= 38);
  assert.equal(listEpaGroups().length, 7);

  for (const gA of groups) {
    assert.equal(isIncompatible(gA.id, gA.id), false);
    assert.equal(getPairHazard(gA.id, gA.id), null);

    for (const gB of groups) {
      assert.equal(
        isIncompatible(gA.id, gB.id),
        isIncompatible(gB.id, gA.id),
        `Asymmetric boolean compatibility for (${gA.id}, ${gB.id})`
      );
      assert.deepStrictEqual(
        getPairHazard(gA.id, gB.id),
        getPairHazard(gB.id, gA.id),
        `Asymmetric hazard payload for (${gA.id}, ${gB.id})`
      );
      // Verify string code lookup matches numeric ID lookup identically.
      assert.deepStrictEqual(
        getPairHazard(gA.code, gB.code),
        getPairHazard(gA.id, gB.id)
      );
    }
  }
});

test("getReactivityGroup resolves numeric IDs and string codes cleanly", () => {
  const oxAcid = getReactivityGroup(4);
  assert.equal(oxAcid.code, "ACID_MINERAL_OX");
  assert.deepStrictEqual(getReactivityGroup("ACID_MINERAL_OX"), oxAcid);
  assert.equal(getReactivityGroup(9999), null);
  assert.equal(getReactivityGroup("NON_EXISTENT"), null);
});

test("detects critical EPA 40 CFR 264 App V & GHS chemical incompatibilities", () => {
  const hno3Acetone = checkChemicalPair("Nitric Acid 70%", "Acetone");
  assert.equal(hno3Acetone.incompatible, true);
  assert.equal(hno3Acetone.severity, "CRITICAL");
  assert.equal(hno3Acetone.hazard, "HEAT_FIRE_EXPLOSION");

  const hclNaoh = checkChemicalPair("Hydrochloric Acid", "Sodium Hydroxide");
  assert.equal(hclNaoh.incompatible, true);
  assert.equal(hclNaoh.severity, "CRITICAL");
  assert.equal(hclNaoh.epaGroup, "1-A/1-B");

  const aquaRegia = checkChemicalPair("Nitric Acid (70%)", "Hydrochloric Acid");
  assert.equal(aquaRegia.incompatible, true);
  assert.equal(aquaRegia.severity, "CRITICAL");
  assert.equal(aquaRegia.hazard, "TOXIC_CHLORINE_PHOSGENE_GAS");

  const nacnAcid = checkChemicalPair("Sodium Cyanide", "Glacial Acetic Acid");
  assert.equal(nacnAcid.incompatible, true);
  assert.equal(nacnAcid.hazard, "TOXIC_HCN_GAS");

  const na2sAcid = checkChemicalPair("Sodium Sulfide", "Hydrochloric Acid");
  assert.equal(na2sAcid.incompatible, true);
  assert.equal(na2sAcid.hazard, "TOXIC_H2S_GAS");

  const naWater = checkChemicalPair("Sodium Metal", "Deionized Water");
  assert.equal(naWater.incompatible, true);
  assert.equal(naWater.hazard, "VIOLENT_HYDROGEN_GAS");

  const azideDcm = checkChemicalPair("Sodium Azide", "DCM");
  assert.equal(azideDcm.incompatible, true);
  assert.equal(azideDcm.hazard, "SHOCK_SENSITIVE");

  const monomerPeroxide = checkChemicalPair("Styrene", "Benzoyl Peroxide");
  assert.equal(monomerPeroxide.incompatible, true);
  assert.equal(monomerPeroxide.hazard, "VIOLENT_POLYMERIZATION");

  const acrylicPeroxide = checkChemicalPair("Acrylic Acid", "Benzoyl Peroxide");
  assert.equal(acrylicPeroxide.incompatible, true);
  assert.equal(acrylicPeroxide.severity, "CRITICAL");
  assert.ok(acrylicPeroxide.matchedRules.some((r) => r.hazard === "VIOLENT_POLYMERIZATION"));

  const kmno4H2so4 = checkChemicalPair("Potassium Permanganate", "Sulfuric Acid 98%");
  assert.equal(kmno4H2so4.incompatible, true);
  assert.equal(kmno4H2so4.hazard, "HEAT_FIRE_EXPLOSION");
});

test("compatible solvent/base pairs return compatible=true, and unknowns fail closed", () => {
  const acetoneEthanol = checkChemicalPair("Acetone", "Ethanol");
  assert.equal(acetoneEthanol.incompatible, false);
  assert.equal(acetoneEthanol.compatible, true);

  const sameReagent = checkChemicalPair("Nitric Acid 70%", "7697-37-2");
  assert.equal(sameReagent.incompatible, false);
  assert.equal(sameReagent.compatible, true);

  const naohCarbonate = checkChemicalPair("NaOH", "Sodium Carbonate");
  assert.equal(naohCarbonate.incompatible, false);
  assert.equal(naohCarbonate.compatible, true);

  const unknownPair = checkChemicalPair("Mystery Vial X", "Acetone");
  assert.equal(unknownPair.compatible, false);
  assert.equal(unknownPair.unknownQuarantine, true);
  assert.equal(unknownPair.hazard, "UNKNOWN_QUARANTINE");
});
