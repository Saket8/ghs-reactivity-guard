import test from "node:test";
import assert from "node:assert/strict";
import { auditWorkspace } from "../src/index.js";

const REF_NOW = "2026-12-14T12:00:00Z";

test("auditWorkspace counts active same-cabinet conflicts and drops count to 0 after moving Nitric Acid", () => {
  const initial = [
    { id: "C1", label: "Nitric Acid (70%)", cabinet: "CAB-1", liters: 2.5 },
    { id: "C2", label: "Acetone", cabinet: "CAB-1", liters: 2.5 }
  ];
  const before = auditWorkspace(initial, { now: REF_NOW });
  assert.equal(before.status, "CRITICAL");
  assert.equal(before.summary.activeConflictCount, 1);
  assert.equal(before.summary.conflictCount, before.conflicts.length);

  const segregated = [
    { id: "C1", label: "Nitric Acid (70%)", cabinet: "CAB-3", liters: 2.5 },
    { id: "C2", label: "Acetone", cabinet: "CAB-1", liters: 2.5 }
  ];
  const after = auditWorkspace(segregated, { now: REF_NOW });
  assert.equal(after.status, "PASS");
  assert.equal(after.summary.activeConflictCount, 0);
  assert.equal(after.summary.allBenchConflictCount, 1); // Informational bench matrix edge still reported.
});

test("auditWorkspace precedence: CRITICAL > QUARANTINE > PASS and tracks isolated quarantines", () => {
  const mixed = [
    { id: "C1", label: "Hydrochloric Acid", cabinet: "CAB-2", liters: 2 },
    { id: "C2", label: "Sodium Hydroxide (NaOH)", cabinet: "CAB-2", liters: 2 },
    { id: "C3", label: "Mystery Vial X", cabinet: "CAB-1", liters: 0.5 }
  ];
  const criticalRes = auditWorkspace(mixed, { now: REF_NOW });
  assert.equal(criticalRes.status, "CRITICAL");
  assert.equal(criticalRes.summary.quarantineCount, 1);

  const quarantineOnly = [
    { id: "C1", label: "Acetone", cabinet: "CAB-1", liters: 2 },
    { id: "C2", label: "Tetrahydrofuran (THF)", cabinet: "QUARANTINE", liters: 1, openedDate: "2025-01-01" },
    { id: "C3", label: "Mystery Vial X", cabinet: "QUARANTINE", liters: 0.5 }
  ];
  const quarRes = auditWorkspace(quarantineOnly, { now: REF_NOW });
  assert.equal(quarRes.status, "QUARANTINE");
  assert.equal(quarRes.summary.activeExpiredPeroxideCount, 0);
  assert.equal(quarRes.summary.peroxideCount, 1);
  assert.equal(quarRes.summary.quarantineCount, 1);
  assert.equal(quarRes.summary.unisolatedQuarantineCount, 0);
  assert.equal(quarRes.allHazardsContained, true);
});

test("auditWorkspace rejects duplicate container IDs and negative volumes", () => {
  assert.throws(
    () => auditWorkspace([{ id: "D1", label: "Acetone" }, { id: "D1", label: "Ethanol" }]),
    TypeError
  );
  assert.throws(
    () => auditWorkspace([{ id: "D1", label: "Acetone", liters: -2 }]),
    TypeError
  );
});
