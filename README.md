# ghs-reactivity-guard

> Zero-dependency ES2022 JavaScript library, Node.js CLI, and static web verifier for laboratory chemical segregation (**U.S. EPA 40 CFR Part 264 Appendix V** + **UN GHS `H2xx` Physical Hazards**), **Peroxide-Former Group A/B/C** shelf-life limits, fail-closed unknown chemical quarantine, **DSATUR** cabinet graph-coloring partitioning, and **EPA RCRA** waste-carboy splitting.

- **Interactive Web Checker (GitHub Pages):** [`https://saket8.github.io/ghs-reactivity-guard/`](https://saket8.github.io/ghs-reactivity-guard/)
- **License:** Apache-2.0 (`Copyright 2026 Saket8`)
- **Runtime Dependencies:** **0** (Pure ES2022 + Node >= 22 built-ins / browser Web APIs)

---

## Safety Disclaimer

**Decision-support verification tool only.** `ghs-reactivity-guard` is grounded in public federal/UN safety classifications over a curated 103-reagent academic/industrial reference set and enforces fail-closed `QUARANTINE` for unrecognized chemicals, mixtures, and undated peroxides. It is **not** a substitute for manufacturer Safety Data Sheets (SDS), certified Institutional EHS Officer review, or licensed RCRA waste manifesting.

---

## Why This Exists

Existing NOAA CAMEO Chemicals has no lightweight zero-dependency JavaScript/ESM package, and RDKit requires heavy native/Python toolchains. Academic laboratories, makerspaces, teaching labs, and open LIMS tools need a transparent, auditable, fail-closed library that:

1. **Never guesses compatibility** on unknown labels (`"Mystery Vial X"`), compound mixtures (`"Nitric Acid + Acetone"`), or partial substrings (`"acid"`, `"ether"`, `"acetate"`).
2. **Guarantees strict reactivity symmetry** (`isIncompatible(A, B) === isIncompatible(B, A)`) across **41 functional reactivity classes** and all **7 EPA 40 CFR 264 Appendix V** paired groups (`1-A/1-B` through `7-A`).
3. **Enforces deterministic Peroxide Group A/B/C shelf-life limits** with an explicit `{ now }` reference clock and fail-closed `PEROXIDE_UNKNOWN_AGE_QUARANTINE` when `openedDate` is missing, invalid, or in the future.
4. **Computes conflict-free cabinet storage plans** using deterministic **DSATUR** graph coloring `(saturationDegree DESC, conflictDegree DESC, volumeLiters DESC, containerId ASC)` plus bounded backtracking (`maxNodes = 10,000`) minimizing moves while respecting cabinet affinity and `12L` flammable limits.
5. **Prevents `$1,200` RCRA mixed-carboy penalties** (`F002` halogenated vs `F003` non-halogenated vs `D001` oxidizer vs `D002` acid/base vs `D003` reactives) with `$0`-surcharge split plans.

---

## Installation & Quick Start

```bash
npm install ghs-reactivity-guard
```

### ESM API

```js
import {
  resolveChemical,
  isIncompatible,
  getPairHazard,
  auditWorkspace,
  partitionCabinetsDSATUR,
  evaluateWasteStreams
} from "ghs-reactivity-guard";

// 1. Fail-closed normalizer (exact normalized token or CAS only)
resolveChemical("Nitric Acid 70%");        // -> { matched: true, status: "KNOWN", cas: "7697-37-2", reactivityGroups: [4], ... }
resolveChemical("Nitric Acid + Acetone");  // -> { matched: false, status: "QUARANTINE", reason: "COMPOUND_MIXTURE_QUARANTINE" }
resolveChemical("acid");                   // -> { matched: false, status: "QUARANTINE", reason: "UNKNOWN_REAGENT" }

// 2. Symmetric reactivity lookup
isIncompatible(4, 13); // true (Oxidizing Mineral Acid vs Ketone)
isIncompatible(13, 4); // true
getPairHazard(4, 13);  // { incompatible: true, severity: "CRITICAL", hazard: "HEAT_FIRE_EXPLOSION", epaGroup: "6-A/6-B", ... }

// 3. Deterministic workspace audit (with deterministic { now })
const containers = [
  { id: "C-1", label: "Nitric Acid (70%)", cabinet: "CAB-1", liters: 2.5 },
  { id: "C-2", label: "Acetone", cabinet: "CAB-1", liters: 2.5 },
  { id: "C-3", label: "Tetrahydrofuran (THF)", cabinet: "CAB-1", liters: 1.0, openedDate: "2025-10-14" },
  { id: "C-4", label: "Mystery Vial X", cabinet: "CAB-1", liters: 0.5 }
];

const audit = auditWorkspace(containers, { now: "2026-12-14T12:00:00Z" });
// audit.status -> "CRITICAL" (Nitric Acid + Acetone in CAB-1 + 14-month expired THF)

// 4. Constrained DSATUR cabinet partitioning
const plan = partitionCabinetsDSATUR(containers, undefined, audit.allBenchConflicts, {
  now: "2026-12-14T12:00:00Z"
});
// plan.solvable -> true, plan.residualConflicts -> 0, C-3 & C-4 isolated in "QUARANTINE"

// 5. RCRA waste-carboy compatibility & split planner
const waste = evaluateWasteStreams([
  { id: "W-1", label: "Chloroform", liters: 2 },
  { id: "W-2", label: "Acetone", liters: 4 }
]);
// waste.compatible -> false, waste.estimatedSurchargeUsd -> 1200, waste.streams -> 2 segregated $0-surcharge streams
```

---

## CLI Usage

```bash
npx ghs-reactivity-guard resolve "Nitric Acid 70%" --format table
npx ghs-reactivity-guard audit ./bench.json --now 2026-12-14 --format json
npx ghs-reactivity-guard partition ./bench.json --now 2026-12-14 --format table
npx ghs-reactivity-guard waste ./waste.json --format table
cat ./bench.json | node ./bin/cli.js audit - --format json
```

### CLI Flags & Exit Codes

| Flag | Description |
|---|---|
| `--now <ISO\|YYYY-MM-DD>` | Deterministic reference date for Peroxide Group A/B/C evaluation |
| `--strict-6m` | Enforce 6-month CRITICAL disposal on Peroxide Group B (instead of 6m inspect / 12m discard) |
| `--format json\|table` | Output JSON (default) or human-readable terminal table |

| Exit Code | Meaning |
|---|---|
| `0` | `PASS` / `KNOWN` / feasible partition / compatible waste stream |
| `1` | Invalid CLI arguments, unreadable file, or malformed JSON |
| `2` | `CRITICAL` reactivity conflict, active expired peroxide, unsolvable DSATUR partition, or RCRA violation |
| `3` | `QUARANTINE` (unknown reagent, mixture string, or unknown-age peroxide) without critical conflicts |

---

## Grounded Data Sources & Citations

- **U.S. EPA 40 CFR Part 264 Appendix V** — *Examples of Potentially Incompatible Waste* (`1-A/1-B` Caustics/Acids, `2-A/2-B` Metals/Hydrides, `3-A/3-B` Water-Reactives, `4-A/4-B` Reactive Organics, `5-A/5-B` Cyanides/Sulfides, `6-A/6-B` Strong Oxidizers/Combustibles, `7-A` Shock-Sensitive/Polymerizable).
- **U.S. EPA RCRA 40 CFR Part 261** — Characteristic (`D001`, `D002`, `D003`) & Listed Solvent (`F002`, `F003`) waste codes.
- **UN GHS Rev. 10** — Physical Hazard Statements (`H200`–`H290`).
- **National Academies Press — *Prudent Practices in the Laboratory* & ACS CHAS** — Peroxide-forming Group A (`3 mo`), Group B (`6 mo inspect / 12 mo discard`), and Group C (`12 mo + inhibitor check`) schedules.

---

## Development & Tests

```bash
node scripts/sync-artifacts.mjs --check
node --test test/*.test.mjs
```
