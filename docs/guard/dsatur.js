import { resolveContainerChemical } from "./normalizer.js";
import { checkChemicalPair } from "./matrix.js";
import { evaluatePeroxideStatus } from "./peroxide.js";

export const DEFAULT_CABINETS = Object.freeze([
  Object.freeze({
    id: "CAB-1",
    name: "Flammable Cabinet",
    maxLiters: 12,
    allowedAffinities: Object.freeze(["FLAMMABLE"])
  }),
  Object.freeze({
    id: "CAB-2",
    name: "Corrosive Base / Organic Cabinet",
    maxLiters: 20,
    allowedAffinities: Object.freeze(["BASE", "GENERAL", "HALOGENATED", "ACID"])
  }),
  Object.freeze({
    id: "CAB-3",
    name: "Oxidizer & Oxidizing Acid Isolation",
    maxLiters: 12,
    allowedAffinities: Object.freeze(["OXIDIZER", "ACID"])
  })
]);

const DEFAULT_MAX_NODES = 10_000;

function compareCodeUnits(a, b) {
  if (a < b) {
    return -1;
  }
  if (a > b) {
    return 1;
  }
  return 0;
}

function toMl(liters) {
  return Math.round(liters * 1000);
}

function fromMl(ml) {
  return Math.round(ml) / 1000;
}

function extractEdgeIds(edge) {
  if (!edge || typeof edge !== "object") {
    return null;
  }
  const a = edge.containerA ?? edge.a ?? edge.source ?? edge.idA ?? null;
  const b = edge.containerB ?? edge.b ?? edge.target ?? edge.idB ?? null;
  if (typeof a === "string" && typeof b === "string" && a && b && a !== b) {
    return [a, b];
  }
  return null;
}

function normalizeCabinets(cabinetsInput) {
  const source = Array.isArray(cabinetsInput) && cabinetsInput.length > 0
    ? cabinetsInput
    : DEFAULT_CABINETS;

  return source.map((cab, idx) => {
    const id = String(cab.id ?? `CAB-${idx + 1}`).trim();
    const maxLiters = Number(cab.maxLiters ?? 20);
    if (!id || !Number.isFinite(maxLiters) || maxLiters <= 0) {
      throw new TypeError(`Invalid cabinet configuration for ${id || idx}`);
    }
    const allowed = Array.isArray(cab.allowedAffinities)
      ? cab.allowedAffinities.map((x) => String(x).toUpperCase())
      : [];
    return {
      index: idx,
      id,
      name: String(cab.name ?? id),
      maxLiters,
      maxMl: toMl(maxLiters),
      allowedAffinities: new Set(allowed)
    };
  });
}

function isCabinetAffinityAllowed(cabinet, affinity) {
  if (cabinet.allowedAffinities.size === 0) {
    return true;
  }
  return cabinet.allowedAffinities.has(String(affinity ?? "GENERAL").toUpperCase());
}

/**
 * Deterministic DSATUR graph-coloring + bounded branch-and-bound backtracking solver
 * for chemical storage cabinet partitioning.
 *
 * Tie-breaking order:
 *   (saturationDegree DESC, conflictDegree DESC, volumeLiters DESC, containerId ASC)
 *
 * @param {object[]} containers
 * @param {object[]} [cabinets]
 * @param {object[]} [conflicts]
 * @param {object} [options]
 * @param {number} [options.maxNodes=10000]
 * @param {Date|string|number} [options.now]
 * @param {boolean} [options.strict6MonthGroupB]
 * @returns {object} Partition plan or fail-closed unsolvable diagnostic
 */
export function partitionCabinetsDSATUR(containers, cabinets, conflicts, options = {}) {
  if (!Array.isArray(containers)) {
    throw new TypeError("containers must be an array.");
  }

  const maxNodes = Number.isInteger(options.maxNodes) && options.maxNodes > 0
    ? options.maxNodes
    : DEFAULT_MAX_NODES;

  const normCabinets = normalizeCabinets(cabinets);
  const cabinetById = new Map(normCabinets.map((c) => [c.id, c]));
  const hasExplicitConflicts = Array.isArray(conflicts);

  const quarantinedNodes = [];
  const activeNodes = [];
  const nodeById = new Map();

  for (let i = 0; i < containers.length; i += 1) {
    const raw = containers[i];
    if (!raw || typeof raw !== "object") {
      throw new TypeError(`Container at index ${i} must be an object.`);
    }
    const id = String(raw.id ?? `CONT-${i + 1}`).trim();
    if (!id || nodeById.has(id)) {
      throw new TypeError(`Duplicate or empty container id: ${id}`);
    }
    const liters = raw.liters === undefined || raw.liters === null ? 1 : Number(raw.liters);
    if (!Number.isFinite(liters) || liters < 0) {
      throw new TypeError(`Invalid container volume (liters) on ${id}`);
    }
    const fromCabinet = String(raw.cabinet ?? "UNASSIGNED").trim() || "UNASSIGNED";
    const rawLabel = String(raw.label ?? raw.name ?? raw.chemical ?? raw.cas ?? id);
    const hasChemicalField = ["cas", "label", "name", "chemical"].some((k) => raw[k] !== undefined);
    const { resolved } = resolveContainerChemical(raw);

    let peroxide = null;
    let quarantineReason = null;
    let affinity = raw.cabinetAffinity ?? raw.affinity ?? null;

    if (resolved) {
      if (!resolved.matched) {
        quarantineReason = resolved.reason;
      } else {
        affinity = affinity ?? resolved.cabinetAffinity;
        peroxide = evaluatePeroxideStatus(resolved, raw, options);
        if (peroxide && (peroxide.status === "QUARANTINE" || peroxide.status === "EXPIRED")) {
          quarantineReason = peroxide.reason;
        }
      }
    } else if (!hasExplicitConflicts || hasChemicalField) {
      quarantineReason = "UNKNOWN_REAGENT";
    }

    const node = {
      id,
      label: rawLabel,
      fromCabinet,
      liters,
      ml: toMl(liters),
      resolved,
      peroxide,
      cabinetAffinity: String(affinity ?? "GENERAL").toUpperCase(),
      quarantineReason
    };
    nodeById.set(id, node);

    if (quarantineReason) {
      quarantinedNodes.push(node);
    } else {
      activeNodes.push(node);
    }
  }

  // Build symmetric incompatibility adjacency list over active nodes.
  const adj = new Map(activeNodes.map((n) => [n.id, new Set()]));

  for (let i = 0; i < activeNodes.length; i += 1) {
    for (let j = i + 1; j < activeNodes.length; j += 1) {
      const a = activeNodes[i];
      const b = activeNodes[j];
      if (a.resolved && b.resolved) {
        const pairCheck = checkChemicalPair(a.resolved, b.resolved);
        if (pairCheck.incompatible) {
          adj.get(a.id).add(b.id);
          adj.get(b.id).add(a.id);
        }
      }
    }
  }

  if (hasExplicitConflicts) {
    for (const edge of conflicts) {
      const ids = extractEdgeIds(edge);
      if (!ids) {
        continue;
      }
      const [idA, idB] = ids;
      if (adj.has(idA) && adj.has(idB)) {
        adj.get(idA).add(idB);
        adj.get(idB).add(idA);
      }
    }
  }

  const quarantineAssignments = quarantinedNodes.map((q) => ({
    containerId: q.id,
    label: q.label,
    fromCabinet: q.fromCabinet,
    targetCabinet: "QUARANTINE",
    moved: q.fromCabinet !== "QUARANTINE",
    liters: q.liters,
    cabinetAffinity: q.resolved?.cabinetAffinity ?? null,
    quarantineReason: q.quarantineReason
  }));
  const unplacedQuarantined = quarantinedNodes.map((q) => q.id);

  // Compute eligible cabinets per active node.
  const eligibleCabinetsByNode = new Map();
  const initialBlockers = [];

  for (const node of activeNodes) {
    const eligible = normCabinets.filter(
      (cab) => isCabinetAffinityAllowed(cab, node.cabinetAffinity) && node.ml <= cab.maxMl
    );
    eligibleCabinetsByNode.set(node.id, eligible);
    if (eligible.length === 0) {
      initialBlockers.push(node.id);
    }
  }

  if (initialBlockers.length > 0) {
    initialBlockers.sort(compareCodeUnits);
    return {
      solvable: false,
      reason: "CAPACITY_OR_AFFINITY_UNSATISFIABLE",
      blockerIds: initialBlockers,
      assignments: [],
      moveCount: 0,
      residualConflicts: initialBlockers.length,
      unplacedQuarantined,
      cabinetUtilization: normCabinets.map((cab) => ({
        cabinetId: cab.id,
        name: cab.name,
        usedLiters: 0,
        maxLiters: cab.maxLiters,
        containerIds: []
      })),
      searchNodes: 0
    };
  }

  const residualExistingConflicts = (() => {
    let count = 0;
    for (let i = 0; i < activeNodes.length; i += 1) {
      for (let j = i + 1; j < activeNodes.length; j += 1) {
        const a = activeNodes[i];
        const b = activeNodes[j];
        if (
          a.fromCabinet !== "QUARANTINE" &&
          a.fromCabinet === b.fromCabinet &&
          adj.get(a.id).has(b.id)
        ) {
          count += 1;
        }
      }
    }
    return count;
  })();

  if (activeNodes.length === 0) {
    const qMoves = quarantineAssignments.filter((a) => a.moved).length;
    return {
      solvable: true,
      assignments: quarantineAssignments,
      moveCount: qMoves,
      residualConflicts: 0,
      unplacedQuarantined,
      cabinetUtilization: normCabinets.map((cab) => ({
        cabinetId: cab.id,
        name: cab.name,
        usedLiters: 0,
        maxLiters: cab.maxLiters,
        containerIds: []
      })),
      searchNodes: 0
    };
  }

  const assigned = new Map();
  const usedMl = new Map(normCabinets.map((c) => [c.id, 0]));

  function getSaturationDegree(nodeId) {
    const neighborCabs = new Set();
    for (const nbrId of adj.get(nodeId)) {
      const cabId = assigned.get(nbrId);
      if (cabId !== undefined) {
        neighborCabs.add(cabId);
      }
    }
    return neighborCabs.size;
  }

  function pickNextUnassignedNode() {
    let best = null;
    let bestSat = -1;
    let bestDeg = -1;

    for (const node of activeNodes) {
      if (assigned.has(node.id)) {
        continue;
      }
      const sat = getSaturationDegree(node.id);
      const deg = adj.get(node.id).size;

      if (!best) {
        best = node;
        bestSat = sat;
        bestDeg = deg;
        continue;
      }

      if (sat !== bestSat) {
        if (sat > bestSat) {
          best = node;
          bestSat = sat;
          bestDeg = deg;
        }
        continue;
      }
      if (deg !== bestDeg) {
        if (deg > bestDeg) {
          best = node;
          bestSat = sat;
          bestDeg = deg;
        }
        continue;
      }
      if (node.ml !== best.ml) {
        if (node.ml > best.ml) {
          best = node;
          bestSat = sat;
          bestDeg = deg;
        }
        continue;
      }
      if (compareCodeUnits(node.id, best.id) < 0) {
        best = node;
        bestSat = sat;
        bestDeg = deg;
      }
    }
    return best;
  }

  function isCandidateValid(node, cab) {
    if (usedMl.get(cab.id) + node.ml > cab.maxMl) {
      return false;
    }
    for (const nbrId of adj.get(node.id)) {
      if (assigned.get(nbrId) === cab.id) {
        return false;
      }
    }
    return true;
  }

  function orderedValidCabinets(node) {
    const valid = eligibleCabinetsByNode.get(node.id).filter((cab) => isCandidateValid(node, cab));
    // Prioritize preserving current cabinet (0 move delta), then deterministic cabinet order.
    valid.sort((c1, c2) => {
      const keep1 = c1.id === node.fromCabinet ? 0 : 1;
      const keep2 = c2.id === node.fromCabinet ? 0 : 1;
      if (keep1 !== keep2) {
        return keep1 - keep2;
      }
      return c1.index - c2.index;
    });
    return valid;
  }

  // Phase 1: Fast deterministic DSATUR greedy pass to establish an initial upper bound.
  function runGreedyDsatur() {
    const greedyMap = new Map();
    const greedyUsed = new Map(normCabinets.map((c) => [c.id, 0]));
    let moves = 0;

    while (greedyMap.size < activeNodes.length) {
      const node = pickNextUnassignedNode();
      const candidates = orderedValidCabinets(node);
      if (candidates.length === 0) {
        assigned.clear();
        for (const cab of normCabinets) {
          usedMl.set(cab.id, 0);
        }
        return null;
      }
      const chosen = candidates[0];
      assigned.set(node.id, chosen.id);
      greedyMap.set(node.id, chosen.id);
      usedMl.set(chosen.id, usedMl.get(chosen.id) + node.ml);
      greedyUsed.set(chosen.id, usedMl.get(chosen.id));
      if (chosen.id !== node.fromCabinet) {
        moves += 1;
      }
    }

    assigned.clear();
    for (const cab of normCabinets) {
      usedMl.set(cab.id, 0);
    }
    return { map: greedyMap, moves };
  }

  const greedy = runGreedyDsatur();
  let bestMoves = greedy ? greedy.moves : Infinity;
  let bestMap = greedy ? new Map(greedy.map) : null;
  let searchNodes = 0;
  let hitNodeLimit = false;
  const blockerCounts = new Map();

  function recordBlocker(nodeId) {
    blockerCounts.set(nodeId, (blockerCounts.get(nodeId) ?? 0) + 1);
  }

  function lowerBoundAdditionalMoves() {
    let minMoves = 0;
    for (const node of activeNodes) {
      if (assigned.has(node.id)) {
        continue;
      }
      const curCab = cabinetById.get(node.fromCabinet);
      if (!curCab || !isCabinetAffinityAllowed(curCab, node.cabinetAffinity) || !isCandidateValid(node, curCab)) {
        minMoves += 1;
      }
    }
    return minMoves;
  }

  function hasForwardDeadEnd() {
    for (const node of activeNodes) {
      if (assigned.has(node.id)) {
        continue;
      }
      const valid = eligibleCabinetsByNode.get(node.id).some((cab) => isCandidateValid(node, cab));
      if (!valid) {
        recordBlocker(node.id);
        return true;
      }
    }
    return false;
  }

  function backtrack(movesSoFar) {
    if (searchNodes >= maxNodes) {
      hitNodeLimit = true;
      return;
    }

    if (assigned.size === activeNodes.length) {
      if (movesSoFar < bestMoves) {
        bestMoves = movesSoFar;
        bestMap = new Map(assigned);
      }
      return;
    }

    if (movesSoFar + lowerBoundAdditionalMoves() >= bestMoves) {
      return;
    }

    searchNodes += 1;
    const node = pickNextUnassignedNode();
    const candidates = orderedValidCabinets(node);

    if (candidates.length === 0) {
      recordBlocker(node.id);
      return;
    }

    for (const cab of candidates) {
      if (searchNodes >= maxNodes) {
        hitNodeLimit = true;
        return;
      }

      const nextMoves = movesSoFar + (cab.id === node.fromCabinet ? 0 : 1);
      if (nextMoves >= bestMoves) {
        continue;
      }

      assigned.set(node.id, cab.id);
      usedMl.set(cab.id, usedMl.get(cab.id) + node.ml);

      if (!hasForwardDeadEnd()) {
        backtrack(nextMoves);
      }

      usedMl.set(cab.id, usedMl.get(cab.id) - node.ml);
      assigned.delete(node.id);

      // Optimal zero-move shortcut when bestMoves === 0 is achieved.
      if (bestMoves === 0) {
        return;
      }
    }
  }

  // Only invoke backtracking if greedy didn't already achieve 0 moves, or if greedy failed.
  if (!greedy || greedy.moves > 0) {
    backtrack(0);
  }

  if (!bestMap) {
    const rankedBlockers = [...blockerCounts.entries()]
      .sort((a, b) => (b[1] !== a[1] ? b[1] - a[1] : compareCodeUnits(a[0], b[0])))
      .map(([id]) => id);
    const fallbackBlockers = activeNodes
      .filter((n) => adj.get(n.id).size > 0)
      .sort((a, b) => compareCodeUnits(a.id, b.id))
      .map((n) => n.id);

    const blockerIds = rankedBlockers.length > 0 ? rankedBlockers : fallbackBlockers;
    return {
      solvable: false,
      reason: hitNodeLimit ? "SEARCH_LIMIT_EXCEEDED" : "NO_FEASIBLE_CABINET_PARTITION",
      blockerIds,
      assignments: [],
      moveCount: 0,
      residualConflicts: Math.max(1, residualExistingConflicts),
      unplacedQuarantined,
      cabinetUtilization: normCabinets.map((cab) => ({
        cabinetId: cab.id,
        name: cab.name,
        usedLiters: 0,
        maxLiters: cab.maxLiters,
        containerIds: []
      })),
      searchNodes
    };
  }

  const activeAssignments = activeNodes.map((node) => {
    const targetCabinet = bestMap.get(node.id);
    return {
      containerId: node.id,
      label: node.label,
      fromCabinet: node.fromCabinet,
      targetCabinet,
      moved: targetCabinet !== node.fromCabinet,
      liters: node.liters,
      cabinetAffinity: node.cabinetAffinity,
      quarantineReason: null
    };
  });

  const assignments = [...activeAssignments, ...quarantineAssignments].sort((a, b) =>
    compareCodeUnits(a.containerId, b.containerId)
  );
  const totalMoves = assignments.filter((a) => a.moved).length;

  const cabinetUsage = new Map(normCabinets.map((c) => [c.id, { usedMl: 0, containerIds: [] }]));
  for (const item of activeAssignments) {
    const bucket = cabinetUsage.get(item.targetCabinet);
    bucket.usedMl += toMl(item.liters);
    bucket.containerIds.push(item.containerId);
  }

  return {
    solvable: true,
    assignments,
    moveCount: totalMoves,
    residualConflicts: 0,
    unplacedQuarantined,
    cabinetUtilization: normCabinets.map((cab) => {
      const usage = cabinetUsage.get(cab.id);
      return {
        cabinetId: cab.id,
        name: cab.name,
        usedLiters: fromMl(usage.usedMl),
        maxLiters: cab.maxLiters,
        containerIds: usage.containerIds
      };
    }),
    searchNodes
  };
}
