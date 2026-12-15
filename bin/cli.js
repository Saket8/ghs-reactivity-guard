#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import {
  VERSION,
  resolveChemical,
  auditWorkspace,
  partitionCabinetsDSATUR,
  evaluateWasteStreams
} from "../src/index.js";

const HELP_TEXT = `ghs-reactivity-guard v${VERSION}
EPA 40 CFR 264 App V Reactivity, Peroxide Group A/B/C, DSATUR & RCRA Waste CLI

Usage:
  ghs-reactivity-guard audit <file.json|-> [--now <ISO>] [--strict-6m] [--format json|table]
  ghs-reactivity-guard partition <file.json|-> [--now <ISO>] [--strict-6m] [--format json|table]
  ghs-reactivity-guard waste <file.json|-> [--now <ISO>] [--strict-6m] [--format json|table]
  ghs-reactivity-guard resolve <chemical-name-or-cas> [--format json|table]
  ghs-reactivity-guard --version | --help

Exit Codes:
  0  Clean / KNOWN / Solvable / Compatible
  1  Invalid arguments, unreadable file, or malformed JSON input
  2  CRITICAL reactivity conflict, active expired peroxide, unsolvable partition, or RCRA violation
  3  QUARANTINE (unknown chemical, mixture string, or unknown-age peroxide)
`;

function parseArgs(argv) {
  const positionals = [];
  const flags = {
    format: "json",
    now: undefined,
    strict6MonthGroupB: false,
    help: false,
    version: false
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      flags.help = true;
    } else if (arg === "--version" || arg === "-v") {
      flags.version = true;
    } else if (arg === "--strict-6m") {
      flags.strict6MonthGroupB = true;
    } else if (arg === "--format") {
      const next = argv[i + 1];
      if (!next || (next !== "json" && next !== "table")) {
        throw new Error("--format must be 'json' or 'table'.");
      }
      flags.format = next;
      i += 1;
    } else if (arg.startsWith("--format=")) {
      const val = arg.slice("--format=".length);
      if (val !== "json" && val !== "table") {
        throw new Error("--format must be 'json' or 'table'.");
      }
      flags.format = val;
    } else if (arg === "--now") {
      const next = argv[i + 1];
      if (!next) {
        throw new Error("--now requires an ISO timestamp or YYYY-MM-DD value.");
      }
      flags.now = next;
      i += 1;
    } else if (arg.startsWith("--now=")) {
      flags.now = arg.slice("--now=".length);
    } else if (arg.startsWith("-")) {
      if (arg === "-" && positionals.length === 1) {
        positionals.push(arg);
      } else {
        throw new Error(`Unknown flag: ${arg}`);
      }
    } else {
      positionals.push(arg);
    }
  }

  return { positionals, flags };
}

function readJsonInput(source) {
  if (!source) {
    throw new Error("Input file path or '-' (stdin) is required.");
  }
  const rawText =
    source === "-"
      ? fs.readFileSync(0, "utf8")
      : fs.readFileSync(path.resolve(process.cwd(), source), "utf8");
  return JSON.parse(rawText);
}

function formatTable(rows, columns) {
  if (rows.length === 0) {
    return "(none)";
  }
  const widths = columns.map((col) =>
    Math.max(col.label.length, ...rows.map((r) => String(r[col.key] ?? "").length))
  );
  const pad = (val, width) => String(val ?? "").padEnd(width, " ");
  const header = columns.map((c, idx) => pad(c.label, widths[idx])).join(" | ");
  const divider = widths.map((w) => "-".repeat(w)).join("-+-");
  const body = rows.map((row) => columns.map((c, idx) => pad(row[c.key], widths[idx])).join(" | "));
  return [header, divider, ...body].join("\n");
}

function printResolveTable(res) {
  if (!res.matched) {
    console.log(`Status: ${res.status} (${res.reason})`);
    console.log(`Input : ${res.input}`);
    return;
  }
  console.log(`Status          : ${res.status}`);
  console.log(`Canonical Name  : ${res.canonicalName}`);
  console.log(`CAS             : ${res.cas}`);
  console.log(`Reactivity Grps : ${res.reactivityGroups.join(", ")}`);
  console.log(`GHS Hazards     : ${res.ghsHazards.join(", ") || "None"}`);
  console.log(`Peroxide Group  : ${res.peroxideGroup ?? "None"}`);
  console.log(`RCRA Codes      : ${res.rcraCodes.join(", ") || "None"}`);
  console.log(`Cabinet Affinity: ${res.cabinetAffinity}`);
}

function printAuditTable(report) {
  console.log(`Status: ${report.status} | Containers: ${report.summary.containerCount} | Conflicts: ${report.summary.activeConflictCount} | Active Expired Peroxides: ${report.summary.activeExpiredPeroxideCount} | Quarantined: ${report.summary.quarantineCount}`);
  if (report.conflicts.length > 0) {
    console.log("\nCRITICAL Cabinet Conflicts:");
    console.log(
      formatTable(
        report.conflicts.map((c) => ({
          cabinet: c.cabinetA,
          pair: `${c.labelA} + ${c.labelB}`,
          hazard: c.hazard,
          epa: c.epaGroup
        })),
        [
          { key: "cabinet", label: "Cabinet" },
          { key: "pair", label: "Incompatible Pair" },
          { key: "hazard", label: "Hazard" },
          { key: "epa", label: "EPA Group" }
        ]
      )
    );
  }
  if (report.peroxideAlerts.length > 0) {
    console.log("\nPeroxide Alerts:");
    console.log(
      formatTable(
        report.peroxideAlerts.map((p) => ({
          id: p.containerId,
          chemical: p.canonicalName,
          group: p.peroxideGroup,
          age: p.ageMonths === null ? "UNKNOWN" : `${p.ageMonths}m`,
          status: p.status,
          reason: p.reason
        })),
        [
          { key: "id", label: "ID" },
          { key: "chemical", label: "Chemical" },
          { key: "group", label: "Grp" },
          { key: "age", label: "Age" },
          { key: "status", label: "Status" },
          { key: "reason", label: "Reason" }
        ]
      )
    );
  }
  if (report.quarantined.length > 0) {
    console.log("\nQuarantined Items:");
    console.log(
      formatTable(
        report.quarantined.map((q) => ({
          id: q.containerId,
          label: q.label,
          cabinet: q.cabinet,
          state: q.quarantineStatus,
          reason: q.reason
        })),
        [
          { key: "id", label: "ID" },
          { key: "label", label: "Label" },
          { key: "cabinet", label: "Cabinet" },
          { key: "state", label: "State" },
          { key: "reason", label: "Reason" }
        ]
      )
    );
  }
}

function printPartitionTable(plan) {
  console.log(`Solvable: ${plan.solvable} | Moves: ${plan.moveCount} | Residual Conflicts: ${plan.residualConflicts}`);
  if (!plan.solvable) {
    console.log(`Reason  : ${plan.reason}`);
    console.log(`Blockers: ${(plan.blockerIds ?? []).join(", ")}`);
    return;
  }
  console.log(
    formatTable(
      plan.assignments.map((a) => ({
        id: a.containerId,
        label: a.label,
        from: a.fromCabinet,
        to: a.targetCabinet,
        moved: a.moved ? "MOVE" : "KEEP",
        liters: a.liters
      })),
      [
        { key: "id", label: "ID" },
        { key: "label", label: "Reagent" },
        { key: "from", label: "From" },
        { key: "to", label: "Target" },
        { key: "moved", label: "Action" },
        { key: "liters", label: "Liters" }
      ]
    )
  );
}

function printWasteTable(waste) {
  console.log(`Compatible: ${waste.compatible} | Mixed Surcharge: $${waste.estimatedSurchargeUsd} | Split Surcharge: $${waste.recommendedSplitSurchargeUsd} | RCRA: ${waste.rcraCodes.join(", ") || "None"}`);
  if (waste.violations.length > 0) {
    console.log(`Violations: ${waste.violations.join(", ")}`);
  }
  console.log(
    formatTable(
      waste.streams.map((s) => ({
        stream: s.streamId,
        rcra: s.rcraCodes.join(","),
        liters: s.totalLiters,
        items: s.itemLabels.join(", ")
      })),
      [
        { key: "stream", label: "Segregated Stream" },
        { key: "rcra", label: "RCRA" },
        { key: "liters", label: "Liters" },
        { key: "items", label: "Contents" }
      ]
    )
  );
}

function main() {
  let parsed;
  try {
    parsed = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }

  const { positionals, flags } = parsed;
  if (flags.version) {
    console.log(VERSION);
    process.exit(0);
  }
  if (flags.help || positionals.length === 0) {
    console.log(HELP_TEXT);
    process.exit(0);
  }

  const [command, target] = positionals;
  const evalOptions = {
    ...(flags.now !== undefined ? { now: flags.now } : {}),
    strict6MonthGroupB: flags.strict6MonthGroupB
  };

  try {
    if (command === "resolve") {
      if (!target) {
        throw new Error("resolve requires a chemical name or CAS number.");
      }
      const query = positionals.slice(1).join(" ");
      const res = resolveChemical(query);
      if (flags.format === "json") {
        console.log(JSON.stringify(res, null, 2));
      } else {
        printResolveTable(res);
      }
      process.exit(res.matched ? 0 : 3);
    }

    if (command === "audit") {
      const payload = readJsonInput(target);
      const containers = Array.isArray(payload) ? payload : payload?.containers;
      if (!Array.isArray(containers)) {
        throw new Error("Audit input must be a container array or { containers: [...] }.");
      }
      const report = auditWorkspace(containers, {
        ...(payload && !Array.isArray(payload) && payload.options ? payload.options : {}),
        ...evalOptions
      });
      if (flags.format === "json") {
        console.log(JSON.stringify(report, null, 2));
      } else {
        printAuditTable(report);
      }
      if (report.status === "CRITICAL") {
        process.exit(2);
      }
      if (report.status === "QUARANTINE") {
        process.exit(3);
      }
      process.exit(0);
    }

    if (command === "partition") {
      const payload = readJsonInput(target);
      const containers = Array.isArray(payload) ? payload : payload?.containers;
      if (!Array.isArray(containers)) {
        throw new Error("Partition input must be a container array or { containers: [...] }.");
      }
      const cabinets = Array.isArray(payload) ? undefined : payload?.cabinets;
      const mergedOptions = {
        ...(payload && !Array.isArray(payload) && payload.options ? payload.options : {}),
        ...evalOptions
      };
      const audit = auditWorkspace(containers, mergedOptions);
      const plan = partitionCabinetsDSATUR(containers, cabinets, audit.allBenchConflicts, mergedOptions);
      if (flags.format === "json") {
        console.log(JSON.stringify(plan, null, 2));
      } else {
        printPartitionTable(plan);
      }
      process.exit(plan.solvable ? 0 : 2);
    }

    if (command === "waste") {
      const payload = readJsonInput(target);
      const items = Array.isArray(payload) ? payload : (payload?.items ?? payload?.containers);
      if (!Array.isArray(items)) {
        throw new Error("Waste input must be an items array or { items: [...] }.");
      }
      const waste = evaluateWasteStreams(items, evalOptions);
      if (flags.format === "json") {
        console.log(JSON.stringify(waste, null, 2));
      } else {
        printWasteTable(waste);
      }
      process.exit(waste.compatible ? 0 : 2);
    }

    throw new Error(`Unknown command: ${command}`);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

main();
