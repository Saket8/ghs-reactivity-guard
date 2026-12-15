import { WASTE_STREAMS_DATA } from "./datasets.js";
import { resolveContainerChemical } from "./normalizer.js";
import { evaluatePeroxideStatus } from "./peroxide.js";

const STREAM_DEF_MAP = new Map(
  WASTE_STREAMS_DATA.streamDefinitions.map((def) => [def.streamId, def])
);

const REACTIVE_GROUPS = new Set([8, 9, 10, 11, 20, 21, 23, 24, 29, 33, 35]);
const OXIDIZER_GROUPS = new Set([1, 2, 4, 30, 31, 32]);
const ACID_GROUPS = new Set([3, 5]);
const BASE_GROUPS = new Set([6, 7, 16, 17]);
const ORGANIC_SOLVENT_GROUPS = new Set([13, 14, 15, 18, 19, 22, 25, 26, 27, 28, 36, 37, 38, 39, 40]);

function classifyChemicalItem(item, options) {
  const { chemicalInput, resolved } = resolveContainerChemical(item);
  const explicitCodes = Array.isArray(item.rcraCodes) ? item.rcraCodes.map((c) => String(c).toUpperCase()) : [];

  if (resolved) {
    if (!resolved.matched) {
      return {
        streamId: "QUARANTINE_UNKNOWN_LAB_PACK",
        rcraCodes: explicitCodes,
        resolvedLabel: String(chemicalInput),
        reason: resolved.reason
      };
    }

    const combinedCodes = [...new Set([...resolved.rcraCodes, ...explicitCodes])].sort();
    const peroxide = evaluatePeroxideStatus(resolved, item, options);
    if (peroxide && peroxide.status === "QUARANTINE") {
      return {
        streamId: "QUARANTINE_UNKNOWN_LAB_PACK",
        rcraCodes: combinedCodes,
        resolvedLabel: resolved.canonicalName,
        reason: peroxide.reason
      };
    }
    if (peroxide && peroxide.status === "EXPIRED") {
      return {
        streamId: "D003_REACTIVE_LAB_PACK",
        rcraCodes: [...new Set([...combinedCodes, "D003"])].sort(),
        resolvedLabel: resolved.canonicalName,
        reason: peroxide.reason
      };
    }

    const groups = resolved.reactivityGroups;
    if (groups.some((g) => REACTIVE_GROUPS.has(g))) {
      return {
        streamId: "D003_REACTIVE_LAB_PACK",
        rcraCodes: combinedCodes,
        resolvedLabel: resolved.canonicalName,
        reason: null
      };
    }
    if (resolved.cabinetAffinity === "OXIDIZER" || groups.some((g) => OXIDIZER_GROUPS.has(g))) {
      // Concentrated Sulfuric Acid [3, 4] behaves as strong oxidizing/dehydrating acid.
      return {
        streamId: "D001_OXIDIZER",
        rcraCodes: combinedCodes,
        resolvedLabel: resolved.canonicalName,
        reason: null
      };
    }
    if (resolved.halogenated || combinedCodes.includes("F002")) {
      return {
        streamId: "F002_HALOGENATED",
        rcraCodes: combinedCodes,
        resolvedLabel: resolved.canonicalName,
        reason: null
      };
    }
    if (
      combinedCodes.includes("F003") ||
      resolved.cabinetAffinity === "FLAMMABLE" ||
      groups.some((g) => ORGANIC_SOLVENT_GROUPS.has(g))
    ) {
      return {
        streamId: "F003_NON_HALOGENATED",
        rcraCodes: combinedCodes,
        resolvedLabel: resolved.canonicalName,
        reason: null
      };
    }
    if (resolved.cabinetAffinity === "ACID" || groups.some((g) => ACID_GROUPS.has(g))) {
      return {
        streamId: "D002_ACID_AQUEOUS",
        rcraCodes: combinedCodes,
        resolvedLabel: resolved.canonicalName,
        reason: null
      };
    }
    if (resolved.cabinetAffinity === "BASE" || groups.some((g) => BASE_GROUPS.has(g))) {
      return {
        streamId: "D002_BASE_AQUEOUS",
        rcraCodes: combinedCodes,
        resolvedLabel: resolved.canonicalName,
        reason: null
      };
    }

    return {
      streamId: "D002_BASE_AQUEOUS",
      rcraCodes: combinedCodes,
      resolvedLabel: resolved.canonicalName,
      reason: null
    };
  }

  // Anonymized RCRA-code-only input (e.g., cross-origin EcoHaul payload).
  if (item.unknown === true) {
    return {
      streamId: "QUARANTINE_UNKNOWN_LAB_PACK",
      rcraCodes: explicitCodes,
      resolvedLabel: String(item.id ?? "Unknown Waste"),
      reason: "UNKNOWN_REAGENT"
    };
  }
  if (explicitCodes.includes("D003") || item.hasPeroxide === true) {
    return {
      streamId: "D003_REACTIVE_LAB_PACK",
      rcraCodes: explicitCodes.length > 0 ? explicitCodes : ["D003"],
      resolvedLabel: String(item.id ?? "D003 Reactive"),
      reason: null
    };
  }
  if (explicitCodes.includes("F002") || item.halogenated === true) {
    return {
      streamId: "F002_HALOGENATED",
      rcraCodes: explicitCodes.length > 0 ? explicitCodes : ["F002"],
      resolvedLabel: String(item.id ?? "F002 Halogenated"),
      reason: null
    };
  }
  if (
    item.isOxidizer === true ||
    (explicitCodes.includes("D001") && explicitCodes.includes("D002") && !explicitCodes.includes("F003"))
  ) {
    return {
      streamId: "D001_OXIDIZER",
      rcraCodes: explicitCodes,
      resolvedLabel: String(item.id ?? "D001 Oxidizer"),
      reason: null
    };
  }
  if (explicitCodes.includes("F003") || explicitCodes.includes("D001")) {
    return {
      streamId: "F003_NON_HALOGENATED",
      rcraCodes: explicitCodes,
      resolvedLabel: String(item.id ?? "F003 Non-Halogenated"),
      reason: null
    };
  }
  if (item.isBase === true) {
    return {
      streamId: "D002_BASE_AQUEOUS",
      rcraCodes: explicitCodes.length > 0 ? explicitCodes : ["D002"],
      resolvedLabel: String(item.id ?? "D002 Base"),
      reason: null
    };
  }
  if (explicitCodes.includes("D002")) {
    return {
      streamId: "D002_ACID_AQUEOUS",
      rcraCodes: explicitCodes,
      resolvedLabel: String(item.id ?? "D002 Acid"),
      reason: null
    };
  }

  return {
    streamId: "QUARANTINE_UNKNOWN_LAB_PACK",
    rcraCodes: explicitCodes,
    resolvedLabel: String(item.id ?? "Unclassified Waste"),
    reason: "UNCLASSIFIED_WASTE_STREAM"
  };
}

function matchesRule(ruleStreams, s1, s2) {
  const [rA, rB] = ruleStreams;
  if (rB === "*") {
    return (s1 === rA || s2 === rA) && s1 !== s2;
  }
  return (s1 === rA && s2 === rB) || (s1 === rB && s2 === rA);
}

/**
 * Evaluates EPA RCRA waste-stream compatibility across waste items (either named reagents
 * or anonymized RCRA code objects) and generates a compliant $0-surcharge split plan.
 *
 * @param {object[]} items
 * @param {object} [options]
 * @param {Date|string|number} [options.now]
 * @param {boolean} [options.strict6MonthGroupB]
 * @returns {object} Waste compatibility report and segregated stream plan
 */
export function evaluateWasteStreams(items, options = {}) {
  if (!Array.isArray(items)) {
    throw new TypeError("items must be an array.");
  }

  if (items.length === 0) {
    return {
      compatible: true,
      estimatedSurchargeUsd: WASTE_STREAMS_DATA.compliantSplitSurchargeUsd,
      recommendedSplitSurchargeUsd: WASTE_STREAMS_DATA.compliantSplitSurchargeUsd,
      streams: [],
      violations: [],
      violationDetails: [],
      rcraCodes: [],
      totalLiters: 0
    };
  }

  const allRcraCodes = new Set();
  const streamBuckets = new Map();
  const carboyGroups = new Map();
  let totalMl = 0;

  for (let i = 0; i < items.length; i += 1) {
    const raw = items[i];
    if (!raw || typeof raw !== "object") {
      throw new TypeError(`Waste item at index ${i} must be an object.`);
    }
    const id = String(raw.id ?? `WASTE-${i + 1}`);
    const liters = raw.liters === undefined || raw.liters === null ? 1 : Number(raw.liters);
    if (!Number.isFinite(liters) || liters < 0) {
      throw new TypeError(`Invalid waste volume (liters) on ${id}`);
    }
    totalMl += Math.round(liters * 1000);

    const classified = classifyChemicalItem(raw, options);
    for (const code of classified.rcraCodes) {
      allRcraCodes.add(code);
    }

    if (!streamBuckets.has(classified.streamId)) {
      const def = STREAM_DEF_MAP.get(classified.streamId);
      streamBuckets.set(classified.streamId, {
        streamId: classified.streamId,
        label: def?.label ?? classified.streamId,
        rcraCodes: new Set(def?.rcraCodes ?? []),
        allowStandardCarboy: def?.allowStandardCarboy ?? false,
        description: def?.description ?? "",
        itemIds: [],
        labels: [],
        totalMl: 0
      });
    }

    const bucket = streamBuckets.get(classified.streamId);
    bucket.itemIds.push(id);
    bucket.labels.push(classified.resolvedLabel);
    bucket.totalMl += Math.round(liters * 1000);
    for (const code of classified.rcraCodes) {
      bucket.rcraCodes.add(code);
    }

    const carboyKey = String(raw.carboy ?? raw.streamId ?? "MIXED_CARBOY");
    if (!carboyGroups.has(carboyKey)) {
      carboyGroups.set(carboyKey, []);
    }
    carboyGroups.get(carboyKey).push({ id, streamId: classified.streamId, reason: classified.reason });
  }

  const violationMap = new Map();

  for (const entries of carboyGroups.values()) {
    const uniqueStreams = [...new Set(entries.map((e) => e.streamId))];
    // Any quarantined unknown item on its own still fails closed for standard disposal.
    if (uniqueStreams.includes("QUARANTINE_UNKNOWN_LAB_PACK") && uniqueStreams.length === 1) {
      const rule = WASTE_STREAMS_DATA.incompatibilityRules.find(
        (r) => r.code === "UNKNOWN_OR_UNSTABLE_WASTE_QUARANTINE"
      );
      if (rule && !violationMap.has(rule.code)) {
        violationMap.set(rule.code, rule);
      }
    }

    for (let i = 0; i < uniqueStreams.length; i += 1) {
      for (let j = i + 1; j < uniqueStreams.length; j += 1) {
        const s1 = uniqueStreams[i];
        const s2 = uniqueStreams[j];
        for (const rule of WASTE_STREAMS_DATA.incompatibilityRules) {
          if (matchesRule(rule.streams, s1, s2)) {
            violationMap.set(rule.code, rule);
          }
        }
      }
    }
  }

  const violations = [...violationMap.keys()].sort();
  const violationDetails = violations.map((code) => {
    const r = violationMap.get(code);
    return {
      code: r.code,
      severity: r.severity,
      surchargeUsd: r.surchargeUsd,
      explanation: r.explanation
    };
  });

  const compatible = violations.length === 0;
  const estimatedSurchargeUsd = compatible
    ? WASTE_STREAMS_DATA.compliantSplitSurchargeUsd
    : WASTE_STREAMS_DATA.mixedSurchargeUsd;

  const streams = [...streamBuckets.values()]
    .sort((a, b) => (a.streamId < b.streamId ? -1 : a.streamId > b.streamId ? 1 : 0))
    .map((bucket) => ({
      streamId: bucket.streamId,
      label: bucket.label,
      rcraCodes: [...bucket.rcraCodes].sort(),
      allowStandardCarboy: bucket.allowStandardCarboy,
      description: bucket.description,
      itemIds: bucket.itemIds,
      itemLabels: bucket.labels,
      totalLiters: Math.round(bucket.totalMl) / 1000,
      surchargeUsd: WASTE_STREAMS_DATA.compliantSplitSurchargeUsd
    }));

  return {
    compatible,
    estimatedSurchargeUsd,
    recommendedSplitSurchargeUsd: WASTE_STREAMS_DATA.compliantSplitSurchargeUsd,
    streams,
    violations,
    violationDetails,
    rcraCodes: [...allRcraCodes].sort(),
    totalLiters: Math.round(totalMl) / 1000
  };
}
