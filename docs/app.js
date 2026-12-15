import {
  VERSION,
  resolveChemical,
  listReagents,
  listReactivityGroups,
  checkChemicalPair,
  auditWorkspace,
  partitionCabinetsDSATUR,
  evaluateWasteStreams,
  DEFAULT_CABINETS
} from "./guard/index.js";

const PRESET_DEMO_WORKSPACE = {
  cabinets: DEFAULT_CABINETS,
  containers: [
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
  ]
};

const PRESET_PEROXIDE_WORKSPACE = {
  cabinets: DEFAULT_CABINETS,
  containers: [
    { id: "P-01", label: "Isopropyl Ether", cabinet: "CAB-1", liters: 1.0, openedDate: "2026-09-01" },
    { id: "P-02", label: "Diethyl Ether", cabinet: "CAB-1", liters: 2.0, openedDate: "2026-05-01" },
    { id: "P-03", label: "1,4-Dioxane", cabinet: "CAB-1", liters: 1.0, openedDate: "2025-11-01" },
    { id: "P-04", label: "Acrylic Acid", cabinet: "CAB-2", liters: 1.0, openedDate: "2025-10-01" },
    { id: "P-05", label: "Cumene", cabinet: "CAB-1", liters: 1.0 }
  ]
};

const PRESET_OVERCONSTRAINED_WORKSPACE = {
  cabinets: DEFAULT_CABINETS,
  containers: [
    { id: "X-01", label: "Nitric Acid (70%)", cabinet: "CAB-3", liters: 2.0 },
    { id: "X-02", label: "Hydrochloric Acid (37%)", cabinet: "CAB-2", liters: 2.0 },
    { id: "X-03", label: "Sodium Hydroxide (NaOH)", cabinet: "CAB-2", liters: 2.0 },
    { id: "X-04", label: "Acetone", cabinet: "CAB-1", liters: 4.0 },
    { id: "X-05", label: "Chloroform", cabinet: "CAB-2", liters: 2.0 }
  ]
};

const elDatasetBadge = document.getElementById("dataset-badge");
const elResolveForm = document.getElementById("resolve-form");
const elChemicalInput = document.getElementById("chemical-input");
const elResolveOutput = document.getElementById("resolve-output");
const elWorkspaceJson = document.getElementById("workspace-json");
const elReferenceDate = document.getElementById("reference-date");
const elStrict6m = document.getElementById("strict-6m-toggle");
const elRunAuditBtn = document.getElementById("run-audit-btn");
const elAuditError = document.getElementById("audit-error");
const elResultsSection = document.getElementById("results-section");
const elOverallStatusBadge = document.getElementById("overall-status-badge");
const elSummaryMetrics = document.getElementById("summary-metrics");
const elConflictsPanel = document.getElementById("conflicts-panel");
const elPeroxidePanel = document.getElementById("peroxide-panel");
const elQuarantinePanel = document.getElementById("quarantine-panel");
const elMatrixWrapper = document.getElementById("matrix-wrapper");
const elDsaturStatusBadge = document.getElementById("dsatur-status-badge");
const elDsaturOutput = document.getElementById("dsatur-output");
const elWasteStatusBadge = document.getElementById("waste-status-badge");
const elWasteOutput = document.getElementById("waste-output");

function createEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) {
    node.className = className;
  }
  if (text !== undefined && text !== null) {
    node.textContent = String(text);
  }
  return node;
}

function clearElement(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}

function buildTable(headers, rows) {
  const table = createEl("table", "data-table");
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  for (const heading of headers) {
    const th = createEl("th", "", heading);
    th.scope = "col";
    headRow.appendChild(th);
  }
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  for (const rowValues of rows) {
    const tr = document.createElement("tr");
    for (const val of rowValues) {
      const td = document.createElement("td");
      if (val instanceof Node) {
        td.appendChild(val);
      } else {
        td.textContent = String(val ?? "");
      }
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  return table;
}

function renderResolveResult(query) {
  clearElement(elResolveOutput);
  const result = resolveChemical(query);
  const card = createEl(
    "div",
    `resolve-card ${result.matched ? "is-known" : "is-quarantine"}`
  );

  const header = createEl("div", "section-head");
  const title = createEl(
    "strong",
    "",
    result.matched ? result.canonicalName : `QUARANTINE: ${result.input || "(empty)"}`
  );
  const badge = createEl(
    "span",
    `badge ${result.matched ? "badge-pass" : "badge-quar"}`,
    result.matched ? "[KNOWN]" : `[QUAR] ${result.reason}`
  );
  header.appendChild(title);
  header.appendChild(badge);
  card.appendChild(header);

  const list = createEl("ul", "kv-list");
  if (result.matched) {
    const entries = [
      ["CAS", result.cas],
      ["Affinity", result.cabinetAffinity],
      ["Reactivity Groups", result.reactivityGroups.join(", ")],
      ["GHS Hazards", result.ghsHazards.join(", ") || "None"],
      ["Peroxide Group", result.peroxideGroup ?? "None"],
      ["RCRA Codes", result.rcraCodes.join(", ") || "None"],
      ["Halogenated", result.halogenated ? "Yes" : "No"],
      ["Density (g/mL)", result.densityGml]
    ];
    for (const [k, v] of entries) {
      const li = createEl("li");
      li.appendChild(createEl("strong", "", `${k}: `));
      li.appendChild(document.createTextNode(String(v)));
      list.appendChild(li);
    }
  } else {
    const li = createEl("li");
    li.appendChild(createEl("strong", "", "Fail-Closed Policy: "));
    li.appendChild(
      document.createTextNode(
        `${result.reason} (${result.subReason}). Never assumed compatible.`
      )
    );
    list.appendChild(li);
  }

  card.appendChild(list);
  elResolveOutput.appendChild(card);
}

function statusBadgeClass(status) {
  if (status === "PASS") {
    return "badge badge-pass";
  }
  if (status === "CRITICAL") {
    return "badge badge-crit";
  }
  return "badge badge-quar";
}

function renderAuditSummary(audit) {
  elOverallStatusBadge.className = statusBadgeClass(audit.status);
  elOverallStatusBadge.textContent = `[${audit.status}]`;

  clearElement(elSummaryMetrics);
  const metrics = [
    ["Containers", audit.summary.containerCount],
    ["Active Cabinet Conflicts", audit.summary.activeConflictCount],
    ["All Bench Pair Conflicts", audit.summary.allBenchConflictCount],
    ["Active Expired Peroxides", audit.summary.activeExpiredPeroxideCount],
    ["Quarantined Items", audit.summary.quarantineCount],
    ["RCRA Codes", audit.rcraCodes.join(", ") || "None"]
  ];

  for (const [label, val] of metrics) {
    const box = createEl("div", "metric-box");
    box.appendChild(createEl("span", "metric-label", label));
    box.appendChild(createEl("span", "metric-value", val));
    elSummaryMetrics.appendChild(box);
  }

  clearElement(elConflictsPanel);
  const cHead = createEl("h3", "", `Co-Located Cabinet Conflicts (${audit.conflicts.length})`);
  elConflictsPanel.appendChild(cHead);
  if (audit.conflicts.length === 0) {
    elConflictsPanel.appendChild(createEl("p", "helper-text", "No co-located CRITICAL cabinet conflicts."));
  } else {
    elConflictsPanel.appendChild(
      buildTable(
        ["Cabinet", "Pair", "Severity", "Hazard", "EPA Group", "Mechanism"],
        audit.conflicts.map((c) => [
          c.cabinetA,
          `${c.labelA} + ${c.labelB}`,
          `[${c.severity}]`,
          c.hazard,
          c.epaGroup,
          c.explanation
        ])
      )
    );
  }

  clearElement(elPeroxidePanel);
  elPeroxidePanel.appendChild(createEl("h3", "", `Peroxide Group A/B/C Alerts (${audit.peroxideAlerts.length})`));
  if (audit.peroxideAlerts.length === 0) {
    elPeroxidePanel.appendChild(createEl("p", "helper-text", "No expired or overdue peroxide-formers."));
  } else {
    elPeroxidePanel.appendChild(
      buildTable(
        ["ID", "Reagent", "Group", "Age (mo)", "Status", "Isolation", "Action"],
        audit.peroxideAlerts.map((p) => [
          p.containerId,
          p.canonicalName,
          p.peroxideGroup,
          p.ageMonths === null ? "UNKNOWN" : p.ageMonths,
          `[${p.status}]`,
          p.quarantineStatus,
          p.action
        ])
      )
    );
  }

  clearElement(elQuarantinePanel);
  elQuarantinePanel.appendChild(createEl("h3", "", `Fail-Closed Quarantine Queue (${audit.quarantined.length})`));
  if (audit.quarantined.length === 0) {
    elQuarantinePanel.appendChild(createEl("p", "helper-text", "All containers resolved with verified ages."));
  } else {
    elQuarantinePanel.appendChild(
      buildTable(
        ["ID", "Input Label", "Current Cabinet", "Isolation", "Reason"],
        audit.quarantined.map((q) => [
          q.containerId,
          q.label,
          q.cabinet,
          q.quarantineStatus,
          q.reason
        ])
      )
    );
  }
}

function renderMatrixGrid(containers, audit) {
  clearElement(elMatrixWrapper);
  const elMatrixDetail = document.getElementById("matrix-detail");
  if (elMatrixDetail) {
    elMatrixDetail.textContent = "Click or select any matrix cell to inspect the EPA 40 CFR 264 Appendix V compatibility rule and hazard basis.";
  }
  const table = createEl("table", "data-table");
  const caption = createEl("caption", "sr-only", "Symmetric pairwise chemical compatibility matrix across all bench containers");
  table.appendChild(caption);
  const thead = document.createElement("thead");
  const hRow = document.createElement("tr");
  const corner = createEl("th", "", "Container");
  corner.scope = "col";
  hRow.appendChild(corner);

  const resolvedList = containers.map((c) => ({
    ...c,
    resolved: resolveChemical(c.cas ?? c.label ?? c.name ?? ""),
    quarantinedEntry: audit.quarantined.find((q) => q.containerId === c.id)
  }));

  for (const col of resolvedList) {
    const th = createEl("th", "", col.id);
    th.scope = "col";
    th.title = col.label ?? col.id;
    hRow.appendChild(th);
  }
  thead.appendChild(hRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  for (let i = 0; i < resolvedList.length; i += 1) {
    const rowItem = resolvedList[i];
    const tr = document.createElement("tr");
    const rowHead = createEl("th", "", `${rowItem.id}: ${rowItem.label ?? rowItem.name}`);
    rowHead.scope = "row";
    tr.appendChild(rowHead);

    for (let j = 0; j < resolvedList.length; j += 1) {
      const colItem = resolvedList[j];
      const td = createEl("td", "matrix-cell");

      if (i === j) {
        td.classList.add("cell-self");
        td.textContent = "—";
      } else {
        let cellClass = "cell-ok";
        let badgeLabel = "[OK]";
        let detailMessage = `${rowItem.id} — ${rowItem.label ?? rowItem.name} + ${colItem.id} — ${colItem.label ?? colItem.name}: Compatible — no EPA 40 CFR 264 Appendix V or UN GHS conflict flagged.`;

        if (
          !rowItem.resolved.matched ||
          !colItem.resolved.matched ||
          rowItem.quarantinedEntry ||
          colItem.quarantinedEntry
        ) {
          cellClass = "cell-quar";
          badgeLabel = "[QUAR]";
          const reasonA = rowItem.quarantinedEntry?.reason || rowItem.resolved?.reason || "";
          const reasonB = colItem.quarantinedEntry?.reason || colItem.resolved?.reason || "";
          const reasons = [reasonA, reasonB].filter(Boolean).join(" / ") || "QUARANTINE";
          detailMessage = `${rowItem.id} + ${colItem.id}: QUARANTINED fail-closed (${reasons}). Never co-store until classified or dated.`;
        } else {
          const pair = checkChemicalPair(rowItem.resolved, colItem.resolved);
          if (pair.incompatible) {
            cellClass = pair.severity === "CRITICAL" ? "cell-crit" : "cell-warn";
            badgeLabel = pair.severity === "CRITICAL" ? "[CRIT]" : "[WARN]";
            detailMessage = `${rowItem.id} — ${rowItem.label ?? rowItem.name} + ${colItem.id} — ${colItem.label ?? colItem.name}: ${pair.severity} — ${pair.hazard} (${pair.epaGroup}): ${pair.explanation}`;
          }
        }

        td.classList.add(cellClass);
        td.title = detailMessage;
        const cellBtn = createEl("button", "matrix-cell-btn", badgeLabel);
        cellBtn.type = "button";
        cellBtn.setAttribute("aria-label", detailMessage);
        cellBtn.addEventListener("click", () => {
          if (elMatrixDetail) {
            elMatrixDetail.textContent = detailMessage;
          }
        });
        td.appendChild(cellBtn);
      }
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  elMatrixWrapper.appendChild(table);
}

function renderDsatur(plan) {
  clearElement(elDsaturOutput);
  elDsaturStatusBadge.className = plan.solvable ? "badge badge-pass" : "badge badge-crit";
  elDsaturStatusBadge.textContent = plan.solvable
    ? `[SOLVABLE] ${plan.moveCount} move(s), 0 conflicts`
    : `[UNSOLVABLE] ${plan.reason}`;

  if (!plan.solvable) {
    const msg = createEl(
      "p",
      "error-banner",
      `Fail-closed DSATUR result: ${plan.reason}. Blocker containers: ${(plan.blockerIds ?? []).join(", ") || "N/A"}.`
    );
    elDsaturOutput.appendChild(msg);
    return;
  }

  const grid = createEl("div", "cabinet-grid");
  for (const util of plan.cabinetUtilization) {
    const card = createEl("div", "cabinet-card");
    card.appendChild(createEl("strong", "", `${util.cabinetId} — ${util.name}`));
    card.appendChild(
      createEl("p", "helper-text", `Fill: ${util.usedLiters}L / ${util.maxLiters}L`)
    );
    const bar = document.createElement("progress");
    bar.value = util.usedLiters;
    bar.max = util.maxLiters;
    bar.setAttribute("aria-label", `${util.cabinetId} ${util.name} capacity utilization: ${util.usedLiters} of ${util.maxLiters} liters`);
    card.appendChild(bar);

    const list = createEl("ul", "item-list");
    const items = plan.assignments.filter((a) => a.targetCabinet === util.cabinetId);
    if (items.length === 0) {
      list.appendChild(createEl("li", "", "(empty)"));
    } else {
      for (const item of items) {
        const suffix = item.moved ? ` (moved from ${item.fromCabinet})` : "";
        list.appendChild(createEl("li", "", `${item.containerId}: ${item.label} (${item.liters}L)${suffix}`));
      }
    }
    card.appendChild(list);
    grid.appendChild(card);
  }

  const quarItems = plan.assignments.filter((a) => a.targetCabinet === "QUARANTINE");
  const quarCard = createEl("div", "cabinet-card is-quarantine");
  quarCard.appendChild(createEl("strong", "", "QUARANTINE — Isolation Hold"));
  quarCard.appendChild(createEl("p", "helper-text", `${quarItems.length} container(s) isolated fail-closed`));
  const qList = createEl("ul", "item-list");
  if (quarItems.length === 0) {
    qList.appendChild(createEl("li", "", "(none)"));
  } else {
    for (const q of quarItems) {
      qList.appendChild(
        createEl("li", "", `${q.containerId}: ${q.label} [${q.quarantineReason}]`)
      );
    }
  }
  quarCard.appendChild(qList);
  grid.appendChild(quarCard);
  elDsaturOutput.appendChild(grid);

  elDsaturOutput.appendChild(
    buildTable(
      ["ID", "Label", "From", "Target", "Action", "Liters", "Note"],
      plan.assignments.map((a) => [
        a.containerId,
        a.label,
        a.fromCabinet,
        a.targetCabinet,
        a.moved ? "MOVE" : "KEEP",
        a.liters,
        a.quarantineReason ?? a.cabinetAffinity ?? ""
      ])
    )
  );
}

function renderWaste(waste) {
  clearElement(elWasteOutput);
  elWasteStatusBadge.className = waste.compatible ? "badge badge-pass" : "badge badge-crit";
  elWasteStatusBadge.textContent = waste.compatible
    ? "[COMPATIBLE] $0 Surcharge"
    : `[SPLIT REQUIRED] $${waste.estimatedSurchargeUsd} Mixed Penalty -> $0 Split`;

  if (waste.violations.length > 0) {
    elWasteOutput.appendChild(
      createEl(
        "p",
        "error-banner",
        `Single-carboy violations detected: ${waste.violations.join(", ")}. Segregate into ${waste.streams.length} compliant streams below to eliminate the $${waste.estimatedSurchargeUsd} surcharge.`
      )
    );
  }

  elWasteOutput.appendChild(
    buildTable(
      ["Recommended Stream", "RCRA Codes", "Standard Carboy", "Liters", "Contents"],
      waste.streams.map((s) => [
        s.label,
        s.rcraCodes.join(", ") || "Quarantine",
        s.allowStandardCarboy ? "Yes" : "Lab-Pack Only",
        s.totalLiters,
        s.itemLabels.join(", ")
      ])
    )
  );
}

function runFullAudit() {
  elAuditError.hidden = true;
  elAuditError.textContent = "";

  let parsed;
  try {
    parsed = JSON.parse(elWorkspaceJson.value);
  } catch (err) {
    elAuditError.textContent = `Invalid JSON: ${err.message}`;
    elAuditError.hidden = false;
    elResultsSection.hidden = true;
    return;
  }

  const containers = Array.isArray(parsed) ? parsed : parsed?.containers;
  const cabinets = Array.isArray(parsed) ? undefined : parsed?.cabinets;
  if (!Array.isArray(containers)) {
    elAuditError.textContent = "Workspace JSON must be an array of containers or an object with a containers array.";
    elAuditError.hidden = false;
    elResultsSection.hidden = true;
    return;
  }

  const options = {
    now: elReferenceDate.value ? `${elReferenceDate.value}T12:00:00Z` : undefined,
    strict6MonthGroupB: elStrict6m.checked
  };

  try {
    const audit = auditWorkspace(containers, options);
    const plan = partitionCabinetsDSATUR(containers, cabinets, audit.allBenchConflicts, options);
    const waste = evaluateWasteStreams(containers, options);

    renderAuditSummary(audit);
    renderMatrixGrid(containers, audit);
    renderDsatur(plan);
    renderWaste(waste);
    elResultsSection.hidden = false;
  } catch (err) {
    elAuditError.textContent = `Audit Error: ${err.message}`;
    elAuditError.hidden = false;
    elResultsSection.hidden = true;
  }
}

function loadPreset(preset) {
  elWorkspaceJson.value = JSON.stringify(preset, null, 2);
  runFullAudit();
}

function init() {
  const reagents = listReagents();
  const groups = listReactivityGroups();
  elDatasetBadge.textContent = `v${VERSION} • ${reagents.length} Reagents • ${groups.length} Classes`;

  elResolveForm.addEventListener("submit", (event) => {
    event.preventDefault();
    renderResolveResult(elChemicalInput.value);
  });

  document.querySelectorAll(".btn-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sample = btn.getAttribute("data-sample") ?? "";
      elChemicalInput.value = sample;
      renderResolveResult(sample);
    });
  });

  document.getElementById("preset-demo-btn").addEventListener("click", () => loadPreset(PRESET_DEMO_WORKSPACE));
  document.getElementById("preset-peroxide-btn").addEventListener("click", () => loadPreset(PRESET_PEROXIDE_WORKSPACE));
  document.getElementById("preset-overconstrained-btn").addEventListener("click", () => loadPreset(PRESET_OVERCONSTRAINED_WORKSPACE));
  elRunAuditBtn.addEventListener("click", runFullAudit);

  elChemicalInput.value = "Nitric Acid 70%";
  renderResolveResult("Nitric Acid 70%");
  loadPreset(PRESET_DEMO_WORKSPACE);
}

init();
