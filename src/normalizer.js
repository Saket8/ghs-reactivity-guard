import { REAGENTS_DATA } from "./datasets.js";

/**
 * Generic class nouns and partial substrings that MUST fail closed into QUARANTINE
 * rather than resolving via fuzzy or substring matching.
 */
const AMBIGUOUS_SINGLE_TOKENS = new Set([
  "acid",
  "acids",
  "base",
  "bases",
  "ether",
  "ethers",
  "acetate",
  "acetates",
  "alcohol",
  "alcohols",
  "ketone",
  "ketones",
  "ester",
  "esters",
  "solvent",
  "solvents",
  "peroxide",
  "peroxides",
  "oxidizer",
  "oxidizers",
  "reagent",
  "reagents",
  "chemical",
  "chemicals",
  "unknown",
  "mystery",
  "mixture",
  "mix",
  "waste",
  "solution",
  "hydride",
  "hydrides",
  "cyanide",
  "cyanides",
  "sulfide",
  "sulfides",
  "azide",
  "azides",
  "amine",
  "amines",
  "nitrile",
  "nitriles",
  "aldehyde",
  "aldehydes",
  "epoxide",
  "epoxides",
  "phenols",
  "chromate",
  "chromates",
  "dichromate",
  "permanganate",
  "chlorate",
  "perchlorate",
  "metal",
  "metals",
  "alkali",
  "caustic",
  "halogenated",
  "monomer",
  "nitrate",
  "chloride",
  "hydroxide",
  "oxide",
  "thiol",
  "mercaptan",
  "buffer"
]);

const CAS_PATTERN = /^(?:cas\s*:?\s*)?(\d{2,7}-\d{2}-\d)$/i;
const MULTI_SYMBOL_PATTERN = /[+&;]/;
const MIXTURE_WORD_PATTERN = /\b(?:mixture|mix|blend|solution\s+in|dissolved\s+in|mixed\s+with|and|plus|with)\b/i;

/**
 * Normalizes a chemical string into lowercase alphanumeric space-separated tokens.
 * @param {string} value
 * @returns {string}
 */
export function normalizeToken(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/['"`]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/**
 * Strips innocuous concentration, grade, and physical-state tags from a chemical label
 * while preserving core identity tokens. Never creates partial substring matches.
 * @param {string} value
 * @returns {string}
 */
function stripInnocuousTags(value) {
  return String(value)
    .normalize("NFKC")
    .replace(/\(\s*(?:aq|aqueous|l|s|g|w\/w|v\/v|w\/v|anhydrous|acs|hplc|reagent|technical|stabilized|unstabilized|inhibited|\d+(?:\.\d+)?\s*%)\s*\)/gi, " ")
    .replace(/\b(?:w\/w|v\/v|w\/v)\b/gi, " ")
    .replace(/\b\d+(?:\.\d+)?\s*%\b/g, " ")
    .replace(/\b(?:aq|aqueous|anhydrous|acs\s+grade|hplc\s+grade|reagent\s+grade|technical\s+grade|grade|pellets|granules|solution)\b/gi, " ")
    .trim();
}

/**
 * Checks whether an input string represents a multi-chemical mixture or compound formula.
 * Exempts benign concentration ratios like "w/w" or "v/v" and canonical "(Mixed Isomers)".
 * @param {string} raw
 * @returns {boolean}
 */
export function isCompoundMixtureString(raw) {
  const withoutBenignRatios = raw
    .replace(/\(\s*mixed\s+isomers\s*\)/gi, " ")
    .replace(/\b[wv]\/[wv]\b/gi, " ");
  if (MULTI_SYMBOL_PATTERN.test(withoutBenignRatios)) {
    return true;
  }
  if (withoutBenignRatios.includes("/")) {
    return true;
  }
  return MIXTURE_WORD_PATTERN.test(withoutBenignRatios);
}

const TOKEN_INDEX = new Map();
const CAS_INDEX = new Map();
const ID_INDEX = new Map();

function buildIndexes() {
  for (const reagent of REAGENTS_DATA) {
    ID_INDEX.set(reagent.id, reagent);
    CAS_INDEX.set(reagent.cas, reagent);

    const candidates = new Set([
      reagent.canonicalName,
      reagent.canonicalName.replace(/\s*\([^)]*\)\s*$/, "").trim(),
      ...reagent.synonyms
    ]);

    for (const candidate of candidates) {
      const normalized = normalizeToken(candidate);
      if (normalized && !AMBIGUOUS_SINGLE_TOKENS.has(normalized) && !TOKEN_INDEX.has(normalized)) {
        TOKEN_INDEX.set(normalized, reagent);
      }
      const stripped = normalizeToken(stripInnocuousTags(candidate));
      if (stripped && !AMBIGUOUS_SINGLE_TOKENS.has(stripped) && !TOKEN_INDEX.has(stripped)) {
        TOKEN_INDEX.set(stripped, reagent);
      }
    }
  }
}

buildIndexes();

function buildQuarantineResult(rawInput, reason, subReason) {
  return {
    matched: false,
    status: "QUARANTINE",
    reason,
    subReason,
    input: rawInput,
    id: null,
    canonicalName: null,
    cas: null,
    reactivityGroups: [],
    ghsHazards: [],
    peroxideGroup: null,
    maxMonthsOpened: null,
    inspectMonths: null,
    rcraCodes: [],
    halogenated: false,
    cabinetAffinity: null,
    densityGml: null
  };
}

function buildKnownResult(reagent, rawInput) {
  return {
    matched: true,
    status: "KNOWN",
    reason: null,
    subReason: null,
    input: rawInput,
    id: reagent.id,
    canonicalName: reagent.canonicalName,
    cas: reagent.cas,
    reactivityGroups: [...reagent.reactivityGroups],
    ghsHazards: [...reagent.ghsHazards],
    peroxideGroup: reagent.peroxideGroup,
    maxMonthsOpened: reagent.maxMonthsOpened,
    inspectMonths: reagent.inspectMonths ?? null,
    rcraCodes: [...reagent.rcraCodes],
    halogenated: reagent.halogenated,
    cabinetAffinity: reagent.cabinetAffinity,
    densityGml: reagent.densityGml
  };
}

/**
 * Resolves a chemical name, synonym, or CAS Registry Number using strict exact normalized token
 * matching. Fails closed to QUARANTINE on compound/mixture strings, partial/ambiguous substrings,
 * or unrecognized substances.
 *
 * @param {string} inputNameOrCas
 * @returns {object} Resolution record with matched, status ("KNOWN"|"QUARANTINE"), and metadata
 */
export function resolveChemical(inputNameOrCas) {
  if (typeof inputNameOrCas !== "string") {
    return buildQuarantineResult(String(inputNameOrCas ?? ""), "UNKNOWN_REAGENT", "INVALID_INPUT_TYPE");
  }

  const trimmed = inputNameOrCas.trim().replace(/\s+/g, " ");
  if (!trimmed) {
    return buildQuarantineResult(trimmed, "UNKNOWN_REAGENT", "EMPTY_INPUT");
  }

  // 1. Reject multi-chemical / mixture expressions before any token stripping.
  if (isCompoundMixtureString(trimmed)) {
    return buildQuarantineResult(trimmed, "COMPOUND_MIXTURE_QUARANTINE", "MULTI_CHEMICAL_EXPRESSION");
  }

  // 2. Exact CAS Registry Number lookup.
  const casMatch = CAS_PATTERN.exec(trimmed);
  if (casMatch) {
    const reagent = CAS_INDEX.get(casMatch[1]);
    if (reagent) {
      return buildKnownResult(reagent, trimmed);
    }
    return buildQuarantineResult(trimmed, "UNKNOWN_REAGENT", "UNREGISTERED_CAS");
  }

  // 3. Exact normalized token match (with optional trailing tag cleanup only if still exact).
  const directToken = normalizeToken(trimmed);
  if (!directToken || AMBIGUOUS_SINGLE_TOKENS.has(directToken)) {
    return buildQuarantineResult(trimmed, "UNKNOWN_REAGENT", "NO_PARTIAL_SUBSTRING_MATCH");
  }

  const directHit = TOKEN_INDEX.get(directToken);
  if (directHit) {
    return buildKnownResult(directHit, trimmed);
  }

  const strippedToken = normalizeToken(stripInnocuousTags(trimmed));
  if (!strippedToken || AMBIGUOUS_SINGLE_TOKENS.has(strippedToken)) {
    return buildQuarantineResult(trimmed, "UNKNOWN_REAGENT", "NO_PARTIAL_SUBSTRING_MATCH");
  }

  const strippedHit = TOKEN_INDEX.get(strippedToken);
  if (strippedHit) {
    return buildKnownResult(strippedHit, trimmed);
  }

  return buildQuarantineResult(trimmed, "UNKNOWN_REAGENT", "NO_PARTIAL_SUBSTRING_MATCH");
}

/**
 * Resolves a container/waste entry cleanly, failing closed if any descriptive name declares
 * a compound mixture even when a pure CAS Registry Number is also provided.
 * @param {object} raw
 * @returns {{ chemicalInput: string|null, resolved: object|null }}
 */
export function resolveContainerChemical(raw) {
  if (!raw || typeof raw !== "object") {
    return { chemicalInput: null, resolved: null };
  }
  const descriptiveCandidates = [raw.label, raw.name, raw.chemical]
    .filter((v) => typeof v === "string" && v.trim() !== "")
    .map((v) => v.trim());
  for (const text of descriptiveCandidates) {
    if (isCompoundMixtureString(text)) {
      return {
        chemicalInput: text,
        resolved: resolveChemical(text),
      };
    }
  }
  const cleanCas = typeof raw.cas === "string" && raw.cas.trim() !== "" ? raw.cas.trim() : null;
  if (cleanCas) {
    const casResolved = resolveChemical(cleanCas);
    if (descriptiveCandidates.length > 0) {
      const descResolved = resolveChemical(descriptiveCandidates[0]);
      if (!casResolved.matched || !descResolved.matched || descResolved.id !== casResolved.id) {
        const combined = `${descriptiveCandidates[0]} [CAS ${cleanCas}]`;
        return {
          chemicalInput: combined,
          resolved: buildQuarantineResult(
            combined,
            "CAS_LABEL_MISMATCH",
            !casResolved.matched ? casResolved.reason : "CONFLICTING_CAS_AND_LABEL",
          ),
        };
      }
    }
    return {
      chemicalInput: cleanCas,
      resolved: casResolved,
    };
  }
  if (descriptiveCandidates.length > 0) {
    return {
      chemicalInput: descriptiveCandidates[0],
      resolved: resolveChemical(descriptiveCandidates[0]),
    };
  }
  return { chemicalInput: null, resolved: null };
}

/**
 * Lists all curated reagents (shallow-cloned copies).
 * @returns {object[]}
 */
export function listReagents() {
  return REAGENTS_DATA.map((reagent) => ({
    ...reagent,
    synonyms: [...reagent.synonyms],
    reactivityGroups: [...reagent.reactivityGroups],
    ghsHazards: [...reagent.ghsHazards],
    rcraCodes: [...reagent.rcraCodes]
  }));
}

/**
 * Looks up a reagent strictly by canonical ID.
 * @param {string} id
 * @returns {object|null}
 */
export function getReagentById(id) {
  const found = ID_INDEX.get(id);
  return found ? buildKnownResult(found, found.canonicalName) : null;
}
