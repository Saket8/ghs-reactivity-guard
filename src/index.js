import { resolveChemical, resolveContainerChemical, listReagents, getReagentById, normalizeToken } from "./normalizer.js";
import {
  isIncompatible,
  getPairHazard,
  checkChemicalPair,
  getReactivityGroup,
  listReactivityGroups,
  listEpaGroups
} from "./matrix.js";
import {
  evaluatePeroxideStatus,
  parseStrictDate,
  parseReferenceNow,
  computeAgeMonthsUtc
} from "./peroxide.js";
import { partitionCabinetsDSATUR, DEFAULT_CABINETS } from "./dsatur.js";
import { evaluateWasteStreams } from "./waste-carboy.js";

export const VERSION = "1.0.0";

/**
 * Audits a workspace inventory of chemical containers against EPA 40 CFR 264 Appendix V
 * reactivity rules, UN GHS H2xx physical hazards, Peroxide Group A/B/C shelf-life limits,
 * and fail-closed unknown chemical quarantine.
 *
 * Precedence for top-level status:
 *   - "CRITICAL": any co-located CRITICAL cabinet conflict OR unisolated expired peroxide
 *   - "QUARANTINE": no active CRITICAL conflicts/expired peroxides, >= 1 quarantined item
 *   - "PASS": 0 conflicts, 0 active expired peroxides, 0 quarantined items
 *
 * @param {object[]} containers
 * @param {object} [options]
 * @param {Date|string|number} [options.now]
 * @param {boolean} [options.strict6MonthGroupB=false]
 * @returns {object} Structured audit report
 */
export function auditWorkspace(containers, options = {}) {
  if (!Array.isArray(containers)) {
    throw new TypeError("containers must be an array.");
  }

  const referenceNow = parseReferenceNow(options.now);
  const strict6MonthGroupB = Boolean(options.strict6MonthGroupB);
  const evalOptions = { now: referenceNow, strict6MonthGroupB };

  const seenIds = new Set();
  const entries = [];
  const quarantined = [];
  const peroxideAlerts = [];
  const rcraSet = new Set();
  let halogenated = false;
  let knownCount = 0;

  for (let i = 0; i < containers.length; i += 1) {
    const raw = containers[i];
    if (!raw || typeof raw !== "object") {
      throw new TypeError(`Container at index ${i} must be an object.`);
    }

    const id = String(raw.id ?? `CONT-${i + 1}`).trim();
    if (!id || seenIds.has(id)) {
      throw new TypeError(`Duplicate or empty container id: ${id}`);
    }
    seenIds.add(id);

    const liters = raw.liters === undefined || raw.liters === null ? 1 : Number(raw.liters);
    if (!Number.isFinite(liters) || liters < 0) {
      throw new TypeError(`Invalid container volume (liters) on ${id}`);
    }

    const cabinet = String(raw.cabinet ?? "UNASSIGNED").trim() || "UNASSIGNED";
    const label = String(raw.label ?? raw.name ?? raw.chemical ?? raw.cas ?? id);
    const { resolved: maybeResolved } = resolveContainerChemical(raw);
    const resolved = maybeResolved ?? resolveChemical("");

    if (!resolved.matched) {
      quarantined.push({
        containerId: id,
        label,
        cabinet,
        liters,
        quarantineStatus: cabinet === "QUARANTINE" ? "ISOLATED" : "UNISOLATED",
        reason: resolved.reason,
        subReason: resolved.subReason,
        explanation:
          resolved.reason === "COMPOUND_MIXTURE_QUARANTINE"
            ? `Container "${label}" specifies a multi-chemical mixture and must be quarantined fail-closed.`
            : `Container "${label}" could not be matched to a curated reagent and must be quarantined fail-closed.`
      });
      entries.push({ id, label, cabinet, liters, resolved, peroxide: null });
      continue;
    }

    knownCount += 1;
    if (resolved.halogenated) {
      halogenated = true;
    }
    for (const code of resolved.rcraCodes) {
      rcraSet.add(code);
    }

    const peroxide = evaluatePeroxideStatus(resolved, { ...raw, id, label, cabinet }, evalOptions);
    if (peroxide) {
      if (peroxide.reason === "PEROXIDE_UNKNOWN_AGE_QUARANTINE") {
        quarantined.push({
          containerId: id,
          label,
          canonicalName: resolved.canonicalName,
          cabinet,
          liters,
          peroxideGroup: peroxide.peroxideGroup,
          quarantineStatus: peroxide.quarantineStatus,
          reason: peroxide.reason,
          subReason: "MISSING_OR_FUTURE_OPENED_DATE",
          explanation: peroxide.explanation
        });
      }
      if (peroxide.status !== "OK") {
        peroxideAlerts.push(peroxide);
      }
    }

    entries.push({ id, label, cabinet, liters, resolved, peroxide });
  }

  const conflicts = [];
  const warningConflicts = [];
  const allBenchConflicts = [];

  for (let i = 0; i < entries.length; i += 1) {
    for (let j = i + 1; j < entries.length; j += 1) {
      const a = entries[i];
      const b = entries[j];
      if (!a.resolved.matched || !b.resolved.matched) {
        continue;
      }

      const pair = checkChemicalPair(a.resolved, b.resolved);
      if (!pair.incompatible) {
        continue;
      }

      const coLocated =
        a.cabinet === b.cabinet && a.cabinet !== "QUARANTINE" && b.cabinet !== "QUARANTINE";

      const edge = {
        containerA: a.id,
        containerB: b.id,
        labelA: a.resolved.canonicalName,
        labelB: b.resolved.canonicalName,
        cabinetA: a.cabinet,
        cabinetB: b.cabinet,
        coLocated,
        severity: pair.severity,
        hazard: pair.hazard,
        epaGroup: pair.epaGroup,
        explanation: pair.explanation
      };

      allBenchConflicts.push(edge);
      if (coLocated) {
        if (pair.severity === "CRITICAL") {
          conflicts.push(edge);
        } else {
          warningConflicts.push(edge);
        }
      }
    }
  }

  const activeExpiredPeroxideCount = peroxideAlerts.filter(
    (p) => p.status === "EXPIRED" && p.quarantineStatus !== "ISOLATED"
  ).length;
  const warningPeroxideCount = peroxideAlerts.filter(
    (p) => p.severity === "WARNING"
  ).length;
  const unisolatedQuarantineCount = quarantined.filter(
    (q) => q.quarantineStatus !== "ISOLATED"
  ).length;
  const isolatedQuarantineCount = quarantined.length - unisolatedQuarantineCount;

  let status = "PASS";
  if (conflicts.length > 0 || activeExpiredPeroxideCount > 0) {
    status = "CRITICAL";
  } else if (quarantined.length > 0) {
    status = "QUARANTINE";
  }

  return {
    version: VERSION,
    evaluatedAt: referenceNow.toISOString(),
    status,
    allHazardsContained:
      conflicts.length === 0 &&
      activeExpiredPeroxideCount === 0 &&
      unisolatedQuarantineCount === 0,
    conflicts,
    warningConflicts,
    allBenchConflicts,
    peroxideAlerts,
    quarantined,
    rcraCodes: [...rcraSet].sort(),
    halogenated,
    summary: {
      containerCount: containers.length,
      knownCount,
      conflictCount: conflicts.length,
      activeConflictCount: conflicts.length,
      warningConflictCount: warningConflicts.length,
      allBenchConflictCount: allBenchConflicts.length,
      peroxideCount: peroxideAlerts.length,
      activeExpiredPeroxideCount,
      warningPeroxideCount,
      quarantineCount: quarantined.length,
      unisolatedQuarantineCount,
      isolatedQuarantineCount
    }
  };
}

export {
  resolveChemical,
  listReagents,
  getReagentById,
  normalizeToken,
  isIncompatible,
  getPairHazard,
  checkChemicalPair,
  getReactivityGroup,
  listReactivityGroups,
  listEpaGroups,
  evaluatePeroxideStatus,
  parseStrictDate,
  parseReferenceNow,
  computeAgeMonthsUtc,
  partitionCabinetsDSATUR,
  DEFAULT_CABINETS,
  evaluateWasteStreams
};
