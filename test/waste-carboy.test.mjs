import test from "node:test";
import assert from "node:assert/strict";
import { evaluateWasteStreams } from "../src/index.js";

test("mixed halogenated F002 + non-halogenated F003 triggers $1,200 surcharge and $0 split plan", () => {
  const waste = evaluateWasteStreams([
    { id: "W1", label: "Chloroform", liters: 2 },
    { id: "W2", label: "Acetone", liters: 4 },
    { id: "W3", label: "Nitric Acid (70%)", liters: 1.5 }
  ]);

  assert.equal(waste.compatible, false);
  assert.equal(waste.estimatedSurchargeUsd, 1200);
  assert.equal(waste.recommendedSplitSurchargeUsd, 0);
  assert.ok(waste.violations.includes("MIXED_HALOGENATED_F002_AND_NON_HALOGENATED_F003"));
  assert.ok(waste.violations.includes("OXIDIZER_MIXED_WITH_ORGANIC_SOLVENTS"));
  assert.equal(waste.streams.length, 3);
  assert.deepStrictEqual(waste.rcraCodes, ["D001", "D002", "F002", "F003", "U044"]);
});

test("compatible non-halogenated F003 solvent carboy returns compatible=true and $0 surcharge", () => {
  const waste = evaluateWasteStreams([
    { id: "W1", label: "Acetone", liters: 3 },
    { id: "W2", label: "Ethanol", liters: 4 },
    { id: "W3", label: "Ethyl Acetate", liters: 2 }
  ]);

  assert.equal(waste.compatible, true);
  assert.equal(waste.estimatedSurchargeUsd, 0);
  assert.deepStrictEqual(waste.violations, []);
  assert.equal(waste.streams.length, 1);
  assert.equal(waste.streams[0].streamId, "F003_NON_HALOGENATED");
  assert.equal(waste.streams[0].totalLiters, 9);
});

test("pre-segregated carboy assignments pass with $0 surcharge", () => {
  const waste = evaluateWasteStreams([
    { id: "W1", label: "Chloroform", liters: 2, carboy: "CARBOY-HAL" },
    { id: "W2", label: "Acetone", liters: 4, carboy: "CARBOY-NONHAL" }
  ]);

  assert.equal(waste.compatible, true);
  assert.equal(waste.estimatedSurchargeUsd, 0);
  assert.deepStrictEqual(waste.violations, []);
});

test("anonymized RCRA-only payloads (EcoHaul bridge profile) catch mixed streams cleanly", () => {
  const waste = evaluateWasteStreams([
    { id: "ANON-1", rcraCodes: ["F002"], halogenated: true, liters: 6 },
    { id: "ANON-2", rcraCodes: ["F003", "D001"], halogenated: false, liters: 10 },
    { id: "ANON-3", rcraCodes: ["D001", "D002"], isOxidizer: true, liters: 2 }
  ]);

  assert.equal(waste.compatible, false);
  assert.equal(waste.estimatedSurchargeUsd, 1200);
  assert.equal(waste.streams.length, 3);
});

test("unknown waste and expired peroxides fail closed into Quarantine / D003 Lab-Pack", () => {
  const unknownWaste = evaluateWasteStreams([{ id: "U1", label: "Mystery Vial X", liters: 1 }]);
  assert.equal(unknownWaste.compatible, false);
  assert.equal(unknownWaste.estimatedSurchargeUsd, 1200);
  assert.equal(unknownWaste.streams[0].streamId, "QUARANTINE_UNKNOWN_LAB_PACK");
});
