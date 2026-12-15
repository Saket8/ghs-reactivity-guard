import test from "node:test";
import assert from "node:assert/strict";
import { resolveChemical, evaluatePeroxideStatus } from "../src/index.js";

const REF_NOW = "2026-12-14T12:00:00Z";

test("Group A (Isopropyl Ether): 2.5m WARNING, 3.0m CRITICAL", () => {
  const ipe = resolveChemical("Isopropyl Ether");

  const ok = evaluatePeroxideStatus(ipe, { id: "A1", openedDate: "2026-10-15" }, { now: REF_NOW });
  assert.equal(ok.status, "OK");
  assert.equal(ok.severity, null);

  const warn = evaluatePeroxideStatus(ipe, { id: "A2", openedDate: "2026-09-29" }, { now: REF_NOW });
  assert.equal(warn.ageMonths, 2.5);
  assert.equal(warn.status, "WARNING");
  assert.equal(warn.severity, "WARNING");
  assert.equal(warn.reason, "PEROXIDE_GROUP_A_EXPIRING");

  const expiredExact = evaluatePeroxideStatus(ipe, { id: "A3", openedDate: "2026-09-14" }, { now: REF_NOW });
  assert.equal(expiredExact.ageMonths, 3);
  assert.equal(expiredExact.status, "EXPIRED");
  assert.equal(expiredExact.severity, "CRITICAL");
  assert.equal(expiredExact.reason, "PEROXIDE_GROUP_A_EXPIRED");
});

test("Group B (THF, Diethyl Ether, 1,4-Dioxane): 6m INSPECT WARNING, 12m CRITICAL, strict6MonthGroupB", () => {
  const thf = resolveChemical("THF");

  const ok = evaluatePeroxideStatus(thf, { id: "B1", openedDate: "2026-07-01" }, { now: REF_NOW });
  assert.equal(ok.status, "OK");

  const inspect6m = evaluatePeroxideStatus(thf, { id: "B2", openedDate: "2026-06-14" }, { now: REF_NOW });
  assert.equal(inspect6m.ageMonths, 6);
  assert.equal(inspect6m.status, "INSPECT_REQUIRED");
  assert.equal(inspect6m.severity, "WARNING");
  assert.equal(inspect6m.reason, "PEROXIDE_GROUP_B_INSPECT_6M");

  const strict6m = evaluatePeroxideStatus(
    thf,
    { id: "B2", openedDate: "2026-06-14" },
    { now: REF_NOW, strict6MonthGroupB: true }
  );
  assert.equal(strict6m.status, "EXPIRED");
  assert.equal(strict6m.severity, "CRITICAL");
  assert.equal(strict6m.reason, "PEROXIDE_GROUP_B_STRICT_6M_EXPIRED");

  const expired12m = evaluatePeroxideStatus(thf, { id: "B3", openedDate: "2025-12-14" }, { now: REF_NOW });
  assert.equal(expired12m.ageMonths, 12);
  assert.equal(expired12m.status, "EXPIRED");
  assert.equal(expired12m.severity, "CRITICAL");
  assert.equal(expired12m.reason, "PEROXIDE_GROUP_B_EXPIRED");
});

test("Group C (Acrylic Acid, Styrene): 9m check inhibitor WARNING, 12m CRITICAL", () => {
  const acrylic = resolveChemical("Acrylic Acid");

  const warn = evaluatePeroxideStatus(acrylic, { id: "C1", openedDate: "2026-03-14" }, { now: REF_NOW });
  assert.equal(warn.status, "INSPECT_REQUIRED");
  assert.equal(warn.severity, "WARNING");

  const expired = evaluatePeroxideStatus(acrylic, { id: "C2", openedDate: "2025-11-01" }, { now: REF_NOW });
  assert.equal(expired.status, "EXPIRED");
  assert.equal(expired.severity, "CRITICAL");
  assert.equal(expired.reason, "PEROXIDE_GROUP_C_EXPIRED");
});

test("missing, invalid-calendar, unparseable, or future openedDate fails closed as PEROXIDE_UNKNOWN_AGE_QUARANTINE", () => {
  const ether = resolveChemical("Diethyl Ether");
  const badDates = [undefined, null, "", "not-a-date", "2026-02-30", "2026-13-01", "2026-12-15"];

  for (const openedDate of badDates) {
    const res = evaluatePeroxideStatus(ether, { id: "Q1", openedDate, cabinet: "CAB-1" }, { now: REF_NOW });
    assert.equal(res.status, "QUARANTINE", `Failed on openedDate=${String(openedDate)}`);
    assert.equal(res.severity, "CRITICAL");
    assert.equal(res.reason, "PEROXIDE_UNKNOWN_AGE_QUARANTINE");
    assert.equal(res.quarantineStatus, "UNISOLATED");
  }

  const isolated = evaluatePeroxideStatus(ether, { id: "Q2", cabinet: "QUARANTINE" }, { now: REF_NOW });
  assert.equal(isolated.quarantineStatus, "ISOLATED");

  const nonPeroxide = resolveChemical("Acetone");
  assert.equal(evaluatePeroxideStatus(nonPeroxide, { id: "N1" }, { now: REF_NOW }), null);
});
