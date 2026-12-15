const ISO_DATE_PREFIX = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?(Z|[+-]\d{2}:\d{2})?)?$/;

/**
 * Validates and parses a date-only or ISO-8601 string into a UTC Date without silent
 * calendar rollover (e.g., rejects "2026-02-30").
 * @param {string|Date} raw
 * @returns {Date|null}
 */
export function parseStrictDate(raw) {
  if (raw instanceof Date) {
    return Number.isNaN(raw.getTime()) ? null : new Date(raw.getTime());
  }
  if (typeof raw !== "string") {
    return null;
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }
  const match = ISO_DATE_PREFIX.exec(trimmed);
  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  // Verify exact calendar date validity in UTC (prevents 2026-02-30 -> March 2 rollover).
  const checkUtc = new Date(Date.UTC(year, month - 1, day));
  if (
    checkUtc.getUTCFullYear() !== year ||
    checkUtc.getUTCMonth() !== month - 1 ||
    checkUtc.getUTCDate() !== day
  ) {
    return null;
  }

  if (trimmed.length === 10) {
    return checkUtc;
  }

  // Full timestamp must include explicit timezone or valid time fields.
  const hour = Number(match[4] ?? 0);
  const minute = Number(match[5] ?? 0);
  const second = Number(match[6] ?? 0);
  if (hour > 23 || minute > 59 || second > 59) {
    return null;
  }

  const normalizedIso = match[8] ? trimmed : `${trimmed}Z`;
  const parsed = new Date(normalizedIso);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/**
 * Parses the deterministic reference timestamp option `{ now }`.
 * @param {Date|string|number|undefined} nowOption
 * @returns {Date}
 */
export function parseReferenceNow(nowOption) {
  if (nowOption === undefined || nowOption === null) {
    return new Date();
  }
  if (typeof nowOption === "number") {
    const dt = new Date(nowOption);
    if (Number.isNaN(dt.getTime())) {
      throw new TypeError("Invalid numeric 'now' timestamp.");
    }
    return dt;
  }
  const parsed = parseStrictDate(nowOption);
  if (!parsed) {
    throw new TypeError(`Invalid 'now' reference date: ${String(nowOption)}`);
  }
  return parsed;
}

function daysInUtcMonth(year, zeroBasedMonth) {
  return new Date(Date.UTC(year, zeroBasedMonth + 1, 0)).getUTCDate();
}

/**
 * Computes deterministic elapsed age in calendar months between openedDate and nowDate (UTC).
 * Exact same day of month N months later yields exact integer N (e.g., 2026-09-14 -> 2026-12-14 = 3).
 *
 * @param {Date} openedDate
 * @param {Date} nowDate
 * @returns {number}
 */
export function computeAgeMonthsUtc(openedDate, nowDate) {
  const y1 = openedDate.getUTCFullYear();
  const m1 = openedDate.getUTCMonth();
  const d1 = openedDate.getUTCDate();

  const y2 = nowDate.getUTCFullYear();
  const m2 = nowDate.getUTCMonth();
  const d2 = nowDate.getUTCDate();

  let wholeMonths = (y2 - y1) * 12 + (m2 - m1);
  let fraction = 0;

  if (d2 >= d1) {
    const daysInCurr = daysInUtcMonth(y2, m2);
    fraction = (d2 - d1) / daysInCurr;
  } else {
    wholeMonths -= 1;
    const prevMonthDate = new Date(Date.UTC(y2, m2, 0));
    const daysInPrev = prevMonthDate.getUTCDate();
    fraction = (daysInPrev - d1 + d2) / daysInPrev;
  }

  return Math.round((wholeMonths + fraction) * 10000) / 10000;
}

/**
 * Evaluates peroxide-forming shelf-life policy (Group A/B/C) for a container.
 * Missing, unparseable, or future openedDate fails closed as PEROXIDE_UNKNOWN_AGE_QUARANTINE.
 *
 * @param {object} reagent - Resolved reagent object
 * @param {object} container - Workspace container ({ id, label, cabinet, openedDate })
 * @param {object} [options]
 * @param {Date|string|number} [options.now]
 * @param {boolean} [options.strict6MonthGroupB]
 * @returns {object|null} Peroxide evaluation result, or null if not a peroxide former
 */
export function evaluatePeroxideStatus(reagent, container = {}, options = {}) {
  if (!reagent || !reagent.matched || !reagent.peroxideGroup) {
    return null;
  }

  const group = reagent.peroxideGroup;
  const nowDate = parseReferenceNow(options.now);
  const strict6MonthGroupB = Boolean(options.strict6MonthGroupB);
  const cabinet = String(container.cabinet ?? "UNASSIGNED").trim() || "UNASSIGNED";
  const quarantineStatus = cabinet === "QUARANTINE" ? "ISOLATED" : "UNISOLATED";

  const openedRaw = container.openedDate;
  const openedDate = parseStrictDate(openedRaw);

  if (!openedDate || openedDate.getTime() > nowDate.getTime()) {
    const detail = !openedRaw
      ? "missing openedDate"
      : !openedDate
        ? "invalid openedDate format"
        : "future openedDate";
    return {
      applicable: true,
      containerId: container.id ?? null,
      label: container.label ?? container.name ?? reagent.canonicalName,
      canonicalName: reagent.canonicalName,
      peroxideGroup: group,
      openedDate: openedRaw ?? null,
      ageMonths: null,
      maxMonthsOpened: reagent.maxMonthsOpened,
      inspectMonths: reagent.inspectMonths ?? null,
      status: "QUARANTINE",
      severity: "CRITICAL",
      reason: "PEROXIDE_UNKNOWN_AGE_QUARANTINE",
      action: "ISOLATE_AND_TEST_OR_DISPOSE",
      quarantineStatus,
      explanation: `Group ${group} peroxide-forming chemical (${reagent.canonicalName}) has ${detail}; fail-closed quarantine required.`
    };
  }

  const ageMonths = computeAgeMonthsUtc(openedDate, nowDate);
  const base = {
    applicable: true,
    containerId: container.id ?? null,
    label: container.label ?? container.name ?? reagent.canonicalName,
    canonicalName: reagent.canonicalName,
    peroxideGroup: group,
    openedDate: openedRaw,
    ageMonths,
    maxMonthsOpened: reagent.maxMonthsOpened,
    inspectMonths: reagent.inspectMonths ?? null,
    quarantineStatus
  };

  if (group === "A") {
    if (ageMonths >= 3) {
      return {
        ...base,
        status: "EXPIRED",
        severity: "CRITICAL",
        reason: "PEROXIDE_GROUP_A_EXPIRED",
        action: "DO_NOT_OPEN_EHS_BOMB_SQUAD_DISPOSAL",
        explanation: `Group A severe peroxide former (${reagent.canonicalName}) opened ${ageMonths} months ago (>= 3.0 mo limit). Shock-sensitive crystals may exist.`
      };
    }
    if (ageMonths >= 2.5) {
      return {
        ...base,
        status: "WARNING",
        severity: "WARNING",
        reason: "PEROXIDE_GROUP_A_EXPIRING",
        action: "SCHEDULE_DISPOSAL_BEFORE_3_MONTHS",
        explanation: `Group A severe peroxide former (${reagent.canonicalName}) is ${ageMonths} months old (approaching 3.0 mo discard limit).`
      };
    }
    return {
      ...base,
      status: "OK",
      severity: null,
      reason: null,
      action: "MONITOR_3_MONTH_LIMIT",
      explanation: `Group A peroxide former (${reagent.canonicalName}) is within 3.0-month shelf limit (${ageMonths} mo).`
    };
  }

  if (group === "B") {
    if (ageMonths >= 12 || (strict6MonthGroupB && ageMonths >= 6)) {
      const strictTriggered = strict6MonthGroupB && ageMonths < 12;
      return {
        ...base,
        status: "EXPIRED",
        severity: "CRITICAL",
        reason: strictTriggered ? "PEROXIDE_GROUP_B_STRICT_6M_EXPIRED" : "PEROXIDE_GROUP_B_EXPIRED",
        action: "QUARANTINE_TEST_PEROXIDES_OR_DISPOSE",
        explanation: strictTriggered
          ? `Group B peroxide former (${reagent.canonicalName}) opened ${ageMonths} months ago (>= 6.0 mo strict disposal limit).`
          : `Group B peroxide former (${reagent.canonicalName}) opened ${ageMonths} months ago (>= 12.0 mo maximum discard limit).`
      };
    }
    if (ageMonths >= 6) {
      return {
        ...base,
        status: "INSPECT_REQUIRED",
        severity: "WARNING",
        reason: "PEROXIDE_GROUP_B_INSPECT_6M",
        action: "TEST_PEROXIDES_BEFORE_USE_OR_DISTILLATION",
        explanation: `Group B peroxide former (${reagent.canonicalName}) opened ${ageMonths} months ago (>= 6.0 mo peroxide strip test required; discard at 12 mo).`
      };
    }
    return {
      ...base,
      status: "OK",
      severity: null,
      reason: null,
      action: "MONITOR_6M_TEST_12M_DISCARD",
      explanation: `Group B peroxide former (${reagent.canonicalName}) is within 6-month inspection window (${ageMonths} mo).`
    };
  }

  // Group C: Auto-polymerizable vinyl monomers (12m discard + inhibitor check)
  if (ageMonths >= 12) {
    return {
      ...base,
      status: "EXPIRED",
      severity: "CRITICAL",
      reason: "PEROXIDE_GROUP_C_EXPIRED",
      action: "VERIFY_INHIBITOR_AND_DISCARD_BEFORE_POLYMERIZATION",
      explanation: `Group C polymerizable monomer (${reagent.canonicalName}) opened ${ageMonths} months ago (>= 12.0 mo limit). Inhibitor depletion risk.`
    };
  }
  if (ageMonths >= 9) {
    return {
      ...base,
      status: "INSPECT_REQUIRED",
      severity: "WARNING",
      reason: "PEROXIDE_GROUP_C_CHECK_INHIBITOR",
      action: "VERIFY_INHIBITOR_LEVEL",
      explanation: `Group C monomer (${reagent.canonicalName}) opened ${ageMonths} months ago; verify inhibitor concentration prior to storage beyond 12 mo.`
    };
  }
  return {
    ...base,
    status: "OK",
    severity: null,
    reason: null,
    action: "MONITOR_INHIBITOR_12_MONTH_LIMIT",
    explanation: `Group C monomer (${reagent.canonicalName}) is within 12-month shelf limit (${ageMonths} mo).`
  };
}
