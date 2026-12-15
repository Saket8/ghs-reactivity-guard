import test from "node:test";
import assert from "node:assert/strict";
import {
  auditWorkspace,
  partitionCabinetsDSATUR,
  DEFAULT_CABINETS
} from "../src/index.js";

const REF_NOW = "2026-12-14T12:00:00Z";

function buildDemoContainers() {
  return [
    { id: "C-01", label: "Nitric Acid (70%)", cabinet: "CAB-1", liters: 2.5 },
    { id: "C-02", label: "Acetone", cabinet: "CAB-1", liters: 2.5 },
    { id: "C-03", label: "Tetrahydrofuran (THF)", cabinet: "CAB-1", liters: 1.0, openedDate: "2025-10-14" },
    { id: "C-04", label: "Mystery Vial X", cabinet: "CAB-1", liters: 0.5 },
    { id: "C-05", label: "Ethanol", cabinet: "CAB-1", liters: 3.0 },
    { id: "C-06", label: "Ethyl Acetate", cabinet: "CAB-1", liters: 2.5 },
    { id: "C-07", label: "Acetonitrile", cabinet: "CAB-1", liters: 2.0 },
    { id: "C-08", label: "Sodium Hydroxide (NaOH)", cabinet: "CAB-2", liters: 4.0 },
    { id: "C-09", label: "Sodium Carbonate", cabinet: "CAB-2", liters: 2.0 },
    { id: "C-10", label: "Potassium Nitrate", cabinet: "CAB-3", liters: 1.5 }
  ];
}

test("DSATUR produces 0-conflict feasible 3-cabinet + QUARANTINE partition on 10-container demo", () => {
  const containers = buildDemoContainers();
  const audit = auditWorkspace(containers, { now: REF_NOW });
  const plan = partitionCabinetsDSATUR(containers, DEFAULT_CABINETS, audit.allBenchConflicts, { now: REF_NOW });

  assert.equal(plan.solvable, true);
  assert.equal(plan.residualConflicts, 0);
  assert.deepStrictEqual(plan.unplacedQuarantined.sort(), ["C-03", "C-04"]);

  const targetById = new Map(plan.assignments.map((a) => [a.containerId, a.targetCabinet]));
  assert.equal(targetById.get("C-01"), "CAB-3"); // Nitric Acid -> Oxidizer isolation
  assert.equal(targetById.get("C-02"), "CAB-1"); // Acetone -> Flammable
  assert.equal(targetById.get("C-03"), "QUARANTINE"); // 14-month THF -> Quarantine
  assert.equal(targetById.get("C-04"), "QUARANTINE"); // Mystery Vial X -> Quarantine
  assert.equal(targetById.get("C-08"), "CAB-2"); // NaOH -> Base
  assert.notEqual(targetById.get("C-01"), targetById.get("C-02")); // Nitric Acid != Acetone

  // Re-auditing staged plan yields zero active conflicts & zero active unisolated hazards.
  const staged = containers.map((c) => ({ ...c, cabinet: targetById.get(c.id) }));
  const afterAudit = auditWorkspace(staged, { now: REF_NOW });
  assert.equal(afterAudit.summary.activeConflictCount, 0);
  assert.equal(afterAudit.summary.activeExpiredPeroxideCount, 0);
  assert.equal(afterAudit.allHazardsContained, true);

  for (const util of plan.cabinetUtilization) {
    assert.ok(util.usedLiters <= util.maxLiters);
  }
});

test("DSATUR is 100% deterministic regardless of container input order", () => {
  const forward = buildDemoContainers();
  const reversed = [...forward].reverse();

  const planA = partitionCabinetsDSATUR(forward, DEFAULT_CABINETS, undefined, { now: REF_NOW });
  const planB = partitionCabinetsDSATUR(reversed, DEFAULT_CABINETS, undefined, { now: REF_NOW });

  assert.equal(planA.moveCount, planB.moveCount);
  assert.deepStrictEqual(planA.assignments, planB.assignments);
});

test("DSATUR never places HCl + NaOH or Nitric Acid + Acetone in the same cabinet", () => {
  const cabinets4 = [
    ...DEFAULT_CABINETS,
    { id: "CAB-4", name: "Inorganic Non-Ox Acid", maxLiters: 12, allowedAffinities: ["ACID"] }
  ];
  const containers = [
    { id: "N1", label: "Nitric Acid (70%)", cabinet: "CAB-1", liters: 2 },
    { id: "A1", label: "Acetone", cabinet: "CAB-1", liters: 2 },
    { id: "H1", label: "Hydrochloric Acid", cabinet: "CAB-2", liters: 2 },
    { id: "B1", label: "NaOH", cabinet: "CAB-2", liters: 2 }
  ];

  const plan = partitionCabinetsDSATUR(containers, cabinets4);
  assert.equal(plan.solvable, true);
  assert.equal(plan.residualConflicts, 0);

  const byId = new Map(plan.assignments.map((a) => [a.containerId, a.targetCabinet]));
  assert.notEqual(byId.get("N1"), byId.get("A1"));
  assert.notEqual(byId.get("H1"), byId.get("B1"));
  assert.notEqual(byId.get("N1"), byId.get("H1"));
});

test("DSATUR fails closed when maxLiters capacity or 3-cabinet clique is unsatisfiable", () => {
  const overflow = [
    { id: "F1", label: "Acetone", cabinet: "CAB-1", liters: 8 },
    { id: "F2", label: "Ethanol", cabinet: "CAB-1", liters: 6 }
  ];
  const overflowPlan = partitionCabinetsDSATUR(overflow, DEFAULT_CABINETS);
  assert.equal(overflowPlan.solvable, false);
  assert.ok(overflowPlan.residualConflicts >= 1);

  // Nitric Acid, HCl, and NaOH form a 3-clique that cannot fit into {CAB-2, CAB-3} alone.
  const impossibleClique = [
    { id: "X-HNO3", label: "Nitric Acid (70%)", cabinet: "CAB-3", liters: 2 },
    { id: "X-HCL", label: "Hydrochloric Acid", cabinet: "CAB-2", liters: 2 },
    { id: "X-NAOH", label: "NaOH", cabinet: "CAB-2", liters: 2 }
  ];
  const cliquePlan = partitionCabinetsDSATUR(impossibleClique, DEFAULT_CABINETS);
  assert.equal(cliquePlan.solvable, false);
  assert.equal(cliquePlan.reason, "NO_FEASIBLE_CABINET_PARTITION");
  assert.ok(cliquePlan.blockerIds.length >= 1);
});

test("DSATUR respects bounded maxNodes and synthetic tie-breaking order", () => {
  const synthetic = [
    { id: "S2", cabinet: "C1", liters: 5, cabinetAffinity: "GENERAL" },
    { id: "S1", cabinet: "C1", liters: 5, cabinetAffinity: "GENERAL" },
    { id: "S3", cabinet: "C2", liters: 2, cabinetAffinity: "GENERAL" }
  ];
  const cabinets = [
    { id: "C1", name: "Cab 1", maxLiters: 10, allowedAffinities: ["GENERAL"] },
    { id: "C2", name: "Cab 2", maxLiters: 10, allowedAffinities: ["GENERAL"] }
  ];
  const conflicts = [
    { containerA: "S1", containerB: "S2" },
    { containerA: "S2", containerB: "S3" },
    { containerA: "S1", containerB: "S3" }
  ];

  // Triangle across 2 cabinets cannot be 2-colored -> fails closed within search limit.
  const failPlan = partitionCabinetsDSATUR(synthetic, cabinets, conflicts, { maxNodes: 50 });
  assert.equal(failPlan.solvable, false);
  assert.ok(failPlan.searchNodes <= 50);
});

test("DSATUR quarantines blank labels even with explicit conflicts & mixture labels even with pure CAS", () => {
  const mixed = [
    { id: "B1", label: "", cabinet: "CAB-1", liters: 1 },
    { id: "M1", label: "Nitric Acid + Acetone", cas: "67-64-1", cabinet: "CAB-1", liters: 1 },
    { id: "K1", label: "Ethanol", cas: "64-17-5", cabinet: "CAB-1", liters: 1 }
  ];
  const cabinets = [
    { id: "CAB-1", name: "Flammable", maxLiters: 10, allowedAffinities: ["FLAMMABLE", "GENERAL"] }
  ];
  const plan = partitionCabinetsDSATUR(mixed, cabinets, []);
  const b1 = plan.assignments.find((a) => a.containerId === "B1");
  const m1 = plan.assignments.find((a) => a.containerId === "M1");
  assert.equal(b1.targetCabinet, "QUARANTINE");
  assert.equal(b1.quarantineReason, "UNKNOWN_REAGENT");
  assert.equal(m1.targetCabinet, "QUARANTINE");
  assert.equal(m1.quarantineReason, "COMPOUND_MIXTURE_QUARANTINE");
});

test("DSATUR quarantines conflicting CAS + label mismatch and resolves empty-string cas cleanly", () => {
  const rows = [
    { id: "X1", label: "Nitric Acid 70%", cas: "67-64-1", cabinet: "CAB-1", liters: 1 },
    { id: "X2", label: "Nitric Acid 70%", cas: "", cabinet: "CAB-3", liters: 1 },
  ];
  const cabinets = [
    { id: "CAB-1", name: "Flammable", maxLiters: 10, allowedAffinities: ["FLAMMABLE"] },
    { id: "CAB-3", name: "Oxidizer", maxLiters: 10, allowedAffinities: ["OXIDIZER", "ACID"] },
  ];
  const plan = partitionCabinetsDSATUR(rows, cabinets, []);
  const x1 = plan.assignments.find((a) => a.containerId === "X1");
  const x2 = plan.assignments.find((a) => a.containerId === "X2");
  assert.equal(x1.targetCabinet, "QUARANTINE");
  assert.equal(x1.quarantineReason, "CAS_LABEL_MISMATCH");
  assert.equal(x2.targetCabinet, "CAB-3");
  assert.equal(x2.quarantineReason, null);
});
