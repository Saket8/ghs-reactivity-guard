import { REACTIVITY_DATA } from "./datasets.js";
import { resolveChemical } from "./normalizer.js";

const SEVERITY_RANK = Object.freeze({
  CRITICAL: 2,
  WARNING: 1
});

const GROUP_BY_ID = new Map();
const GROUP_BY_CODE = new Map();
const SYMMETRIC_PAIR_MAP = new Map();

function buildMatrix() {
  for (const group of REACTIVITY_DATA.groups) {
    GROUP_BY_ID.set(group.id, group);
    GROUP_BY_CODE.set(group.code, group);
  }

  for (const rule of REACTIVITY_DATA.rules) {
    const [rawA, rawB] = rule.pair;
    if (!GROUP_BY_ID.has(rawA) || !GROUP_BY_ID.has(rawB)) {
      throw new Error(`Invalid reactivity group pair in dataset: [${rawA}, ${rawB}]`);
    }
    if (rawA === rawB) {
      throw new Error(`Self-pair rule is disallowed in reactivity matrix: [${rawA}, ${rawB}]`);
    }
    const min = Math.min(rawA, rawB);
    const max = Math.max(rawA, rawB);
    const key = `${min}:${max}`;
    if (SYMMETRIC_PAIR_MAP.has(key)) {
      throw new Error(`Duplicate canonical reactivity pair rule: ${key}`);
    }
    SYMMETRIC_PAIR_MAP.set(key, Object.freeze({
      incompatible: true,
      pair: Object.freeze([min, max]),
      severity: rule.severity,
      hazard: rule.hazard,
      epaGroup: rule.epaGroup,
      explanation: rule.explanation
    }));
  }
}

buildMatrix();

/**
 * Normalizes a numeric reactivity group ID or string code to its numeric group ID.
 * @param {number|string} groupIdOrCode
 * @returns {number|null}
 */
function normalizeGroupId(groupIdOrCode) {
  if (typeof groupIdOrCode === "number" && Number.isInteger(groupIdOrCode)) {
    return GROUP_BY_ID.has(groupIdOrCode) ? groupIdOrCode : null;
  }
  if (typeof groupIdOrCode === "string") {
    const trimmed = groupIdOrCode.trim();
    if (/^\d+$/.test(trimmed)) {
      const num = Number(trimmed);
      return GROUP_BY_ID.has(num) ? num : null;
    }
    const byCode = GROUP_BY_CODE.get(trimmed.toUpperCase());
    return byCode ? byCode.id : null;
  }
  return null;
}

/**
 * Returns metadata for a single reactivity group ID or code.
 * @param {number|string} groupIdOrCode
 * @returns {object|null}
 */
export function getReactivityGroup(groupIdOrCode) {
  const id = normalizeGroupId(groupIdOrCode);
  if (id === null) {
    return null;
  }
  const group = GROUP_BY_ID.get(id);
  return group ? { ...group } : null;
}

/**
 * Lists all symmetric functional reactivity groups.
 * @returns {object[]}
 */
export function listReactivityGroups() {
  return REACTIVITY_DATA.groups.map((g) => ({ ...g }));
}

/**
 * Lists all 7 EPA 40 CFR 264 Appendix V paired incompatibility groups.
 * @returns {object[]}
 */
export function listEpaGroups() {
  return REACTIVITY_DATA.epaGroups.map((g) => ({ ...g }));
}

/**
 * Returns canonical symmetric incompatibility metadata for two reactivity groups,
 * or null if no incompatibility rule exists between the two classes.
 * Strictly symmetric: getPairHazard(a, b) deep-equals getPairHazard(b, a).
 *
 * @param {number|string} groupA
 * @param {number|string} groupB
 * @returns {object|null}
 */
export function getPairHazard(groupA, groupB) {
  const idA = normalizeGroupId(groupA);
  const idB = normalizeGroupId(groupB);
  if (idA === null || idB === null || idA === idB) {
    return null;
  }
  const min = Math.min(idA, idB);
  const max = Math.max(idA, idB);
  const hit = SYMMETRIC_PAIR_MAP.get(`${min}:${max}`);
  return hit
    ? {
        incompatible: true,
        pair: [...hit.pair],
        severity: hit.severity,
        hazard: hit.hazard,
        epaGroup: hit.epaGroup,
        explanation: hit.explanation
      }
    : null;
}

/**
 * Symmetric boolean check for reactivity group incompatibility.
 * Strictly satisfies isIncompatible(a, b) === isIncompatible(b, a).
 *
 * @param {number|string} groupA
 * @param {number|string} groupB
 * @returns {boolean}
 */
export function isIncompatible(groupA, groupB) {
  return getPairHazard(groupA, groupB) !== null;
}

/**
 * Evaluates pairwise reactivity compatibility between two chemicals (either resolved
 * reagent objects or raw name/CAS strings). Fails closed if either chemical is unknown.
 *
 * @param {object|string} inputA
 * @param {object|string} inputB
 * @returns {object}
 */
export function checkChemicalPair(inputA, inputB) {
  const chemA = typeof inputA === "string" ? resolveChemical(inputA) : inputA;
  const chemB = typeof inputB === "string" ? resolveChemical(inputB) : inputB;

  if (!chemA || !chemA.matched || !chemB || !chemB.matched) {
    return {
      incompatible: false,
      compatible: false,
      unknownQuarantine: true,
      severity: null,
      hazard: "UNKNOWN_QUARANTINE",
      epaGroup: null,
      explanation: "One or both reagents are unrecognized or mixtures; compatibility cannot be assumed (fail-closed QUARANTINE).",
      matchedRules: []
    };
  }

  if (chemA.id && chemB.id && chemA.id === chemB.id) {
    return {
      incompatible: false,
      compatible: true,
      unknownQuarantine: false,
      severity: null,
      hazard: null,
      epaGroup: null,
      explanation: null,
      matchedRules: []
    };
  }

  const matchedRules = [];
  const seenKeys = new Set();

  for (const gA of chemA.reactivityGroups) {
    for (const gB of chemB.reactivityGroups) {
      const rule = getPairHazard(gA, gB);
      if (rule) {
        const key = `${rule.pair[0]}:${rule.pair[1]}`;
        if (!seenKeys.has(key)) {
          seenKeys.add(key);
          matchedRules.push(rule);
        }
      }
    }
  }

  if (matchedRules.length === 0) {
    return {
      incompatible: false,
      compatible: true,
      unknownQuarantine: false,
      severity: null,
      hazard: null,
      epaGroup: null,
      explanation: null,
      matchedRules: []
    };
  }

  matchedRules.sort((r1, r2) => {
    const rankDiff = (SEVERITY_RANK[r2.severity] ?? 0) - (SEVERITY_RANK[r1.severity] ?? 0);
    if (rankDiff !== 0) {
      return rankDiff;
    }
    if (r1.pair[0] !== r2.pair[0]) {
      return r1.pair[0] - r2.pair[0];
    }
    return r1.pair[1] - r2.pair[1];
  });

  const primary = matchedRules[0];
  return {
    incompatible: true,
    compatible: false,
    unknownQuarantine: false,
    severity: primary.severity,
    hazard: primary.hazard,
    epaGroup: primary.epaGroup,
    explanation: primary.explanation,
    matchedRules
  };
}
