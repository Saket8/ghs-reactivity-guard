// AUTO-GENERATED FILE — DO NOT EDIT DIRECTLY.
// Run `node scripts/sync-artifacts.mjs` after modifying files in data/.
export const REACTIVITY_DATA = {
  "version": "1.0.0",
  "sources": [
    "U.S. EPA 40 CFR Part 264 Appendix V (Examples of Potentially Incompatible Waste, Groups 1-A/1-B through 7-A)",
    "UN Globally Harmonized System (GHS) Rev. 10 Physical Hazards (H200-H290)",
    "Prudent Practices in the Laboratory (National Academies Press) & NFPA 45 / 491"
  ],
  "epaGroups": [
    {
      "code": "1-A/1-B",
      "title": "Alkaline Caustics (1-A) vs. Corrosive Acids (1-B)",
      "consequences": "Heat generation; violent exothermic neutralization reaction"
    },
    {
      "code": "2-A/2-B",
      "title": "Reactive Metals & Hydrides (2-A) vs. Alkaline/Acidic Liquids (2-B)",
      "consequences": "Fire or explosion; generation of flammable hydrogen gas"
    },
    {
      "code": "3-A/3-B",
      "title": "Water & Alcohols (3-A) vs. Water-Reactive Concentrates & Acid Halides (3-B)",
      "consequences": "Fire, explosion, or heat generation; generation of flammable or toxic gases"
    },
    {
      "code": "4-A/4-B",
      "title": "Reactive Organics & Solvents (4-A) vs. Concentrated Caustics, Acids & Metals (4-B)",
      "consequences": "Fire, explosion, or violent reaction"
    },
    {
      "code": "5-A/5-B",
      "title": "Cyanides & Sulfides (5-A) vs. Acids (5-B)",
      "consequences": "Generation of lethal hydrogen cyanide (HCN) or hydrogen sulfide (H2S) gas"
    },
    {
      "code": "6-A/6-B",
      "title": "Strong Oxidizers (6-A) vs. Organics, Reducers & Combustibles (6-B)",
      "consequences": "Fire, explosion, or violent exothermic reaction"
    },
    {
      "code": "7-A",
      "title": "Unstable, Shock-Sensitive, Explosive & Polymerizable Reagents (7-A)",
      "consequences": "Detonation, shock-sensitive initiation, or runaway violent polymerization"
    }
  ],
  "groups": [
    {
      "id": 1,
      "code": "OX_STRONG",
      "name": "Strong Oxidizers (Peroxides, Hypochlorites, Persulfates, Halogens)",
      "epaGroup": "6-A",
      "description": "Vigorous oxygen donors and strong inorganic oxidants capable of igniting organics on contact."
    },
    {
      "id": 2,
      "code": "OX_WEAK",
      "name": "Weak / Mild Oxidizers (Ferric/Cupric Salts, Dilute Nitrates)",
      "epaGroup": "6-A",
      "description": "Moderate oxidizing salts and dilute oxidants incompatible with strong reducers, cyanides, and reactive metals."
    },
    {
      "id": 3,
      "code": "ACID_MINERAL_NON_OX",
      "name": "Mineral Acids, Non-Oxidizing (HCl, H3PO4, HF, HBr)",
      "epaGroup": "1-B",
      "description": "Strong non-oxidizing inorganic acids reactive with bases, metals, cyanides, sulfides, and oxidizing acids."
    },
    {
      "id": 4,
      "code": "ACID_MINERAL_OX",
      "name": "Mineral Acids, Oxidizing (Nitric, Perchloric, Chromic, Conc. Sulfuric)",
      "epaGroup": "6-A/1-B",
      "description": "Oxidizing and strongly dehydrating mineral acids reactive with organics, flammables, reducing agents, and halide acids."
    },
    {
      "id": 5,
      "code": "ACID_ORGANIC",
      "name": "Organic Carboxylic Acids (Acetic, Formic, Oxalic, TFA)",
      "epaGroup": "1-B/6-B",
      "description": "Combustible organic acids incompatible with caustics, oxidizing acids, oxidizers, and reactive metals."
    },
    {
      "id": 6,
      "code": "BASE_STRONG",
      "name": "Strong Bases & Caustics (NaOH, KOH, Ca(OH)2, Alkoxides)",
      "epaGroup": "1-A",
      "description": "Concentrated caustic alkalies reactive with acids, amphoteric/alkali metals, halogenated solvents, and aldehydes."
    },
    {
      "id": 7,
      "code": "BASE_WEAK",
      "name": "Weak Bases, Carbonates & Aqueous Ammonia (NH4OH, Na2CO3)",
      "epaGroup": "1-A",
      "description": "Mild alkaline solutions and carbonate salts incompatible with acids, oxidizers, and reactive metals."
    },
    {
      "id": 8,
      "code": "METAL_ALKALI_REACTIVE",
      "name": "Alkali & Water-Reactive Metals (Na, K, Li, Ca, Mg, Zn/Al Powder)",
      "epaGroup": "2-A/3-B",
      "description": "Pyrophoric or hydrogen-evolving reactive metals violently incompatible with water, alcohols, acids, halogenated solvents, and oxidizers."
    },
    {
      "id": 9,
      "code": "HYDRIDE_WATER_REACTIVE",
      "name": "Metal Hydrides (LAH, NaBH4, NaH, CaH2)",
      "epaGroup": "2-A/3-B",
      "description": "Moisture-sensitive hydride reducing agents evolving flammable hydrogen rapidly on contact with protic solvents, water, acids, or oxidizers."
    },
    {
      "id": 10,
      "code": "CYANIDE",
      "name": "Cyanides & Cyanide Salts (NaCN, KCN)",
      "epaGroup": "5-A",
      "description": "Inorganic cyanide salts liberating lethal HCN gas upon contact with even weak acids or acid vapors."
    },
    {
      "id": 11,
      "code": "SULFIDE",
      "name": "Sulfides & Polysulfides (Na2S, K2S, (NH4)2S)",
      "epaGroup": "5-A",
      "description": "Inorganic sulfide salts liberating toxic, flammable H2S gas upon acidification."
    },
    {
      "id": 12,
      "code": "HALOGENATED_SOLVENT",
      "name": "Halogenated Hydrocarbons & Solvents (CHCl3, DCM, CCl4, TCE)",
      "epaGroup": "4-A",
      "description": "Chlorinated/brominated solvents incompatible with strong bases, alkali metals, azides, and strong oxidizers."
    },
    {
      "id": 13,
      "code": "KETONE",
      "name": "Ketones (Acetone, MEK, MIBK, Cyclohexanone)",
      "epaGroup": "4-A/6-B",
      "description": "Flammable carbonyl solvents forming explosive peroxides with H2O2/oxidizers and reacting violently with nitric acid and strong bases."
    },
    {
      "id": 14,
      "code": "ESTER",
      "name": "Esters (Ethyl Acetate, Butyl Acetate, Methyl Acetate)",
      "epaGroup": "4-A/6-B",
      "description": "Flammable carboxylic esters incompatible with strong oxidizers, concentrated mineral acids, and strong caustics."
    },
    {
      "id": 15,
      "code": "ALCOHOL",
      "name": "Alcohols & Glycols (Methanol, Ethanol, Isopropanol)",
      "epaGroup": "3-A/4-A/6-B",
      "description": "Protic flammable solvents reactive with alkali metals, hydrides, acid halides, isocyanates, and oxidizers."
    },
    {
      "id": 16,
      "code": "AMINE_ALIPHATIC",
      "name": "Primary & Secondary Aliphatic Amines (Ethylenediamine, Diethylamine)",
      "epaGroup": "1-A/4-A",
      "description": "Basic nucleophilic amines reacting exothermically with acids, acid halides, epoxides, isocyanates, and oxidizers."
    },
    {
      "id": 17,
      "code": "AMINE_TERT_AROMATIC",
      "name": "Tertiary & Aromatic Amines (Triethylamine, Pyridine, Aniline)",
      "epaGroup": "1-A/4-A",
      "description": "Organic nitrogen bases incompatible with strong acids, oxidizing acids, oxidizers, and acylating reagents."
    },
    {
      "id": 18,
      "code": "ETHER_PEROXIDE_FORMER",
      "name": "Peroxide-Forming Ethers & Alkenes (THF, Diethyl Ether, Isopropyl Ether, 1,4-Dioxane)",
      "epaGroup": "4-A/7-A",
      "description": "Air-autoxidizable cyclic/acyclic ethers forming shock-sensitive organic peroxides; incompatible with oxidizers and concentrated acids."
    },
    {
      "id": 19,
      "code": "ETHER_NON_PEROXIDE",
      "name": "Non-Peroxide Ethers (MTBE, Anisole)",
      "epaGroup": "4-A/6-B",
      "description": "Flammable ethers resistant to rapid peroxidation yet incompatible with strong oxidizers and oxidizing mineral acids."
    },
    {
      "id": 20,
      "code": "PEROXIDE_ORGANIC",
      "name": "Organic Peroxides (Benzoyl Peroxide, tert-Butyl Hydroperoxide)",
      "epaGroup": "6-A/7-A",
      "description": "Thermally unstable self-reactive oxidizers sensitive to shock, heat, acids, bases, reducers, metals, and organic contamination."
    },
    {
      "id": 21,
      "code": "ISOCYANATE",
      "name": "Isocyanates (TDI, MDI, HDI)",
      "epaGroup": "3-B/4-A",
      "description": "Moisture-reactive electrophiles polymerizing or evolving CO2 violently with water, alcohols, amines, acids, and bases."
    },
    {
      "id": 22,
      "code": "NITRILE",
      "name": "Nitriles (Acetonitrile, Propionitrile)",
      "epaGroup": "4-A/6-B",
      "description": "Flammable aprotic organonitriles releasing cyanide-derived toxic gases on contact with strong acids, bases, hydrides, or oxidizers."
    },
    {
      "id": 23,
      "code": "AZIDE",
      "name": "Azides (Sodium Azide)",
      "epaGroup": "7-A",
      "description": "Shock-sensitive azides liberating explosive hydrazoic acid (HN3) with acids and forming explosive diazidomethane with DCM."
    },
    {
      "id": 24,
      "code": "HYDRAZINE",
      "name": "Hydrazines (Hydrazine, Phenylhydrazine)",
      "epaGroup": "6-B/7-A",
      "description": "Hypergolic reducing bases igniting spontaneously with oxidizers, porous metals, acids, and peroxides."
    },
    {
      "id": 25,
      "code": "ALDEHYDE",
      "name": "Aldehydes (Formaldehyde, Acetaldehyde, Glutaraldehyde)",
      "epaGroup": "4-A",
      "description": "Polymerizable reducing carbonyls reacting exothermically with bases, amines, acids, and oxidizers."
    },
    {
      "id": 26,
      "code": "EPOXIDE",
      "name": "Epoxides & Strained Cyclic Ethers (Epichlorohydrin, Propylene Oxide)",
      "epaGroup": "4-A/7-A",
      "description": "Ring-strained alkylating reagents undergoing runaway exothermic ring-opening polymerization with acids, bases, amines, and water-reactives."
    },
    {
      "id": 27,
      "code": "THIOL",
      "name": "Mercaptans & Thiols (Ethanethiol, 2-Mercaptoethanol)",
      "epaGroup": "4-A/5-A",
      "description": "Malodorous organosulfur reducers incompatible with oxidizers, strong acids, alkali metals, and acid halides."
    },
    {
      "id": 28,
      "code": "PHENOL",
      "name": "Phenols & Cresols (Phenol, m-Cresol)",
      "epaGroup": "4-A/6-B",
      "description": "Corrosive weak-acid aromatics incompatible with oxidizers, strong bases, aldehydes, and oxidizing mineral acids."
    },
    {
      "id": 29,
      "code": "NITRO_ORGANIC",
      "name": "Nitrated & Polynitro Organics (Nitromethane, Picric Acid)",
      "epaGroup": "4-A/7-A",
      "description": "Energetic nitro compounds sensitized to detonation by amines, bases, metals, acids, and oxidizers."
    },
    {
      "id": 30,
      "code": "PERCHLORATE_CHLORATE",
      "name": "Perchlorates & Chlorates (Perchloric Acid, Potassium Chlorate)",
      "epaGroup": "6-A/7-A",
      "description": "High-energy oxidizers forming friction- and shock-sensitive explosive mixtures with organics, acids, sulfur, and metal powders."
    },
    {
      "id": 31,
      "code": "PERMANGANATE",
      "name": "Permanganates (KMnO4)",
      "epaGroup": "6-A",
      "description": "Strong inorganic oxidizers forming explosive Mn2O7 with sulfuric acid and igniting alcohols, glycols, and organics on contact."
    },
    {
      "id": 32,
      "code": "CHROMATE",
      "name": "Chromates & Dichromates (K2Cr2O7, CrO3)",
      "epaGroup": "6-A",
      "description": "Hexavalent chromium oxidizers igniting organics, hydrazines, alcohols, and reducing agents."
    },
    {
      "id": 33,
      "code": "PYROPHORIC_ORGANOMETALLIC",
      "name": "Pyrophorics & Organometallics (n-BuLi, Et2Zn, White Phosphorus)",
      "epaGroup": "2-A/3-B/7-A",
      "description": "Spontaneously air/moisture-igniting organometallics and pyrophoric reagents incompatible with almost all protic, acidic, halogenated, or oxidizing reagents."
    },
    {
      "id": 34,
      "code": "REDUCER_STRONG",
      "name": "Non-Hydride Reducing Agents (Thiosulfates, Sulfites, Hydroquinone)",
      "epaGroup": "6-B",
      "description": "Chemical reducers reactive with strong oxidizers, peroxides, and mineral acids."
    },
    {
      "id": 35,
      "code": "ACID_HALIDE_ANHYDRIDE",
      "name": "Acid Halides & Anhydrides (Acetyl Chloride, Thionyl Chloride, Acetic Anhydride, PCl3)",
      "epaGroup": "3-B",
      "description": "Violently water-reactive acylating/halogenating reagents evolving HCl/SO2 gas with water, alcohols, amines, bases, and DMSO."
    },
    {
      "id": 36,
      "code": "HYDROCARBON_ALIPHATIC",
      "name": "Aliphatic Hydrocarbons (Hexane, Pentane, Heptane)",
      "epaGroup": "4-A/6-B",
      "description": "Non-polar flammable alkanes incompatible with strong oxidizers, oxidizing acids, and halogens."
    },
    {
      "id": 37,
      "code": "HYDROCARBON_AROMATIC",
      "name": "Aromatic Hydrocarbons (Toluene, Xylene, Benzene)",
      "epaGroup": "4-A/6-B",
      "description": "Flammable aromatic hydrocarbons incompatible with strong oxidizers and oxidizing mineral acids."
    },
    {
      "id": 38,
      "code": "REACTIVE_MONOMER",
      "name": "Polymerizable Vinyl Monomers — Group C (Acrylic Acid, Styrene, MMA)",
      "epaGroup": "7-A",
      "description": "Unsaturated monomers capable of exothermic runaway auto-polymerization upon exposure to peroxides, oxidizers, acids, bases, or metals."
    },
    {
      "id": 39,
      "code": "AMIDE_APROTIC",
      "name": "Polar Aprotic Amides & Sulfoxides (DMF, DMSO)",
      "epaGroup": "4-A/6-B",
      "description": "High-boiling aprotic solvents incompatible with acid halides, perchlorates, strong oxidizers, and strong hydrides."
    },
    {
      "id": 40,
      "code": "STABILIZER_INHIBITOR",
      "name": "Radical Inhibitors & Peroxide Stabilizers (BHT, MEHQ)",
      "epaGroup": "6-B",
      "description": "Phenolic polymerization/peroxide stabilizers reactive with strong oxidizers and organic peroxides."
    },
    {
      "id": 41,
      "code": "AQUEOUS_WATER",
      "name": "Water & Neutral Aqueous Buffers",
      "epaGroup": "3-A",
      "description": "Aqueous media incompatible with alkali metals, metal hydrides, pyrophorics, acid halides, isocyanates, and concentrated dehydrating acids."
    }
  ],
  "rules": [
    {
      "pair": [
        1,
        3
      ],
      "severity": "WARNING",
      "hazard": "TOXIC_GAS",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers (e.g., hypochlorites) liberate toxic chlorine gas on contact with non-oxidizing mineral acids."
    },
    {
      "pair": [
        1,
        4
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong peroxides and oxidizers react violently with concentrated oxidizing/dehydrating acids (e.g., piranha/peroxynitric mixtures)."
    },
    {
      "pair": [
        1,
        5
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers and hydrogen peroxide form explosive peracids and ignite organic acids."
    },
    {
      "pair": [
        1,
        6
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong caustics catalyze exothermic decomposition and oxygen evolution of strong peroxides/oxidizers."
    },
    {
      "pair": [
        1,
        8
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers ignite or explode on contact with alkali and reactive metal powders."
    },
    {
      "pair": [
        1,
        9
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers react explosively with metal hydrides."
    },
    {
      "pair": [
        1,
        10
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_HCN_GAS",
      "epaGroup": "5-A/6-A",
      "explanation": "Strong oxidizers react violently with cyanides, generating heat and toxic cyanogen/HCN vapors."
    },
    {
      "pair": [
        1,
        11
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "5-A/6-A",
      "explanation": "Strong oxidizers oxidize sulfides exothermically, liberating SO2/H2S gas and igniting."
    },
    {
      "pair": [
        1,
        12
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_CHLORINE_PHOSGENE_GAS",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers decompose halogenated solvents, liberating toxic chlorine and phosgene gases."
    },
    {
      "pair": [
        1,
        13
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers and H2O2 form shock-sensitive explosive peroxides (e.g., acetone peroxide) with ketones."
    },
    {
      "pair": [
        1,
        14
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers ignite flammable esters and generate intense heat."
    },
    {
      "pair": [
        1,
        15
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers rapidly oxidize and ignite alcohols."
    },
    {
      "pair": [
        1,
        16
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers react violently and can ignite aliphatic amines."
    },
    {
      "pair": [
        1,
        17
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers react exothermically and may ignite aromatic/tertiary amines."
    },
    {
      "pair": [
        1,
        18
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Strong oxidizers accelerate formation of shock-sensitive ether peroxides and ignite ethers."
    },
    {
      "pair": [
        1,
        19
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers ignite flammable non-peroxide ethers."
    },
    {
      "pair": [
        1,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Strong oxidizers destabilize organic peroxides violently."
    },
    {
      "pair": [
        1,
        21
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers react violently with reactive isocyanates."
    },
    {
      "pair": [
        1,
        22
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers ignite nitriles and generate toxic nitrogen/cyanide oxidation products."
    },
    {
      "pair": [
        1,
        23
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Strong oxidizers react explosively with shock-sensitive azides."
    },
    {
      "pair": [
        1,
        24
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers ignite hypergolically with hydrazines."
    },
    {
      "pair": [
        1,
        25
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers oxidize aldehydes violently with fire/explosion risk."
    },
    {
      "pair": [
        1,
        26
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "6-A/7-A",
      "explanation": "Strong oxidizers initiate exothermic decomposition and polymerization of epoxides."
    },
    {
      "pair": [
        1,
        27
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers ignite volatile thiols/mercaptans."
    },
    {
      "pair": [
        1,
        28
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers react violently and exothermically with phenols."
    },
    {
      "pair": [
        1,
        29
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Strong oxidizers sensitize nitrated organics into detonable mixtures."
    },
    {
      "pair": [
        1,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong peroxides react violently with permanganates, evolving rapid oxygen gas and heat."
    },
    {
      "pair": [
        1,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "6-A/7-A",
      "explanation": "Strong oxidizers detonate or ignite instantaneously with pyrophoric organometallics."
    },
    {
      "pair": [
        1,
        34
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers undergo rapid exothermic redox reactions with reducing agents."
    },
    {
      "pair": [
        1,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/3-B",
      "explanation": "Strong oxidizers react violently with acid halides and anhydrides, evolving toxic fumes."
    },
    {
      "pair": [
        1,
        36
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers ignite flammable aliphatic hydrocarbons."
    },
    {
      "pair": [
        1,
        37
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers ignite aromatic hydrocarbons."
    },
    {
      "pair": [
        1,
        38
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "6-A/7-A",
      "explanation": "Strong oxidizers initiate runaway exothermic polymerization of vinyl monomers."
    },
    {
      "pair": [
        1,
        39
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers react explosively with DMSO and aprotic amides."
    },
    {
      "pair": [
        1,
        40
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizers consume radical stabilizers exothermically."
    },
    {
      "pair": [
        2,
        8
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/6-A",
      "explanation": "Mild oxidizing salts and aqueous oxidants react violently with alkali and reactive metals."
    },
    {
      "pair": [
        2,
        9
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/6-A",
      "explanation": "Metal hydrides react exothermically with mild oxidizers, evolving hydrogen."
    },
    {
      "pair": [
        2,
        10
      ],
      "severity": "WARNING",
      "hazard": "TOXIC_HCN_GAS",
      "epaGroup": "5-A/6-A",
      "explanation": "Acidic oxidizing salts (e.g., FeCl3) can liberate HCN from cyanides."
    },
    {
      "pair": [
        2,
        11
      ],
      "severity": "WARNING",
      "hazard": "TOXIC_H2S_GAS",
      "epaGroup": "5-A/6-A",
      "explanation": "Oxidizing salts react with sulfides to liberate H2S or sulfur."
    },
    {
      "pair": [
        2,
        24
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Even mild oxidizers react vigorously and can ignite hydrazines."
    },
    {
      "pair": [
        2,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "6-A/7-A",
      "explanation": "Pyrophorics ignite violently with oxidizing metal salts."
    },
    {
      "pair": [
        2,
        34
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "6-A/6-B",
      "explanation": "Mild oxidizers undergo exothermic redox reactions with strong reducers."
    },
    {
      "pair": [
        3,
        4
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_CHLORINE_PHOSGENE_GAS",
      "epaGroup": "6-A/6-B",
      "explanation": "Oxidizing/dehydrating mineral acids (nitric/chromic/perchloric/conc. sulfuric) react violently with halide mineral acids (HCl/HBr), evolving corrosive HCl or toxic chlorine and nitrosyl chloride gases."
    },
    {
      "pair": [
        3,
        6
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "1-A/1-B",
      "explanation": "Non-oxidizing mineral acids react violently and exothermically with strong caustics/bases."
    },
    {
      "pair": [
        3,
        7
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "1-A/1-B",
      "explanation": "Mineral acids react vigorously with weak bases and carbonates, generating heat and CO2/NH3 pressure."
    },
    {
      "pair": [
        3,
        8
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/2-B",
      "explanation": "Mineral acids react explosively with reactive metals, evolving flammable hydrogen gas."
    },
    {
      "pair": [
        3,
        9
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/2-B",
      "explanation": "Mineral acids react violently with metal hydrides, liberating flammable hydrogen gas."
    },
    {
      "pair": [
        3,
        10
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_HCN_GAS",
      "epaGroup": "5-A/5-B",
      "explanation": "Acids react with cyanides to liberate lethal hydrogen cyanide (HCN) gas."
    },
    {
      "pair": [
        3,
        11
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_H2S_GAS",
      "epaGroup": "5-A/5-B",
      "explanation": "Acids react with sulfides to liberate lethal hydrogen sulfide (H2S) gas."
    },
    {
      "pair": [
        3,
        16
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "1-A/1-B",
      "explanation": "Mineral acids undergo vigorous exothermic neutralization with aliphatic amines."
    },
    {
      "pair": [
        3,
        17
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "1-A/1-B",
      "explanation": "Mineral acids react exothermically with aromatic and tertiary amines."
    },
    {
      "pair": [
        3,
        18
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "4-A/4-B",
      "explanation": "Strong mineral acids can cleave and polymerize cyclic ethers such as THF exothermically."
    },
    {
      "pair": [
        3,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Mineral acids catalyze explosive decomposition of organic peroxides."
    },
    {
      "pair": [
        3,
        21
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "3-B/4-A",
      "explanation": "Mineral acids cause violent polymerization and CO2 gas evolution with isocyanates."
    },
    {
      "pair": [
        3,
        22
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "4-A/4-B",
      "explanation": "Strong mineral acids hydrolyze nitriles exothermically on heating or mixing."
    },
    {
      "pair": [
        3,
        23
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "7-A",
      "explanation": "Acids liberate volatile, shock-sensitive, and toxic hydrazoic acid (HN3) from azides."
    },
    {
      "pair": [
        3,
        24
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "1-A/1-B",
      "explanation": "Strong acids react violently and exothermically with basic hydrazines."
    },
    {
      "pair": [
        3,
        25
      ],
      "severity": "WARNING",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "4-A/4-B",
      "explanation": "Strong acids catalyze exothermic aldol condensation/polymerization of aldehydes."
    },
    {
      "pair": [
        3,
        26
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "7-A",
      "explanation": "Mineral acids trigger violent exothermic ring-opening polymerization of epoxides."
    },
    {
      "pair": [
        3,
        27
      ],
      "severity": "WARNING",
      "hazard": "TOXIC_H2S_GAS",
      "epaGroup": "5-A/5-B",
      "explanation": "Strong acids accelerate release of toxic thiol/H2S vapors from mercaptans."
    },
    {
      "pair": [
        3,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong acids liberate unstable chlorine dioxide or anhydrous chloric/perchloric acid from chlorates/perchlorates."
    },
    {
      "pair": [
        3,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_CHLORINE_PHOSGENE_GAS",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates oxidize HCl/halide acids to chlorine gas and react explosively with concentrated mineral acids."
    },
    {
      "pair": [
        3,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "2-A/7-A",
      "explanation": "Mineral acids ignite pyrophoric organometallics violently."
    },
    {
      "pair": [
        3,
        35
      ],
      "severity": "WARNING",
      "hazard": "TOXIC_GAS",
      "epaGroup": "3-B",
      "explanation": "Aqueous mineral acids hydrolyze acid halides vigorously, liberating HCl/SO2 fumes."
    },
    {
      "pair": [
        3,
        38
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "7-A",
      "explanation": "Mineral acids catalyze runaway exothermic polymerization of reactive vinyl monomers."
    },
    {
      "pair": [
        4,
        5
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Oxidizing mineral acids (nitric/perchloric/chromic) form explosive acetyl nitrate or ignite organic acids like acetic and formic acid."
    },
    {
      "pair": [
        4,
        6
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "1-A/1-B",
      "explanation": "Oxidizing mineral acids react explosively with strong bases/caustics."
    },
    {
      "pair": [
        4,
        7
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "1-A/1-B",
      "explanation": "Oxidizing mineral acids react violently with weak bases, ammonia, and carbonates."
    },
    {
      "pair": [
        4,
        8
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/6-A",
      "explanation": "Oxidizing acids explode on contact with alkali and water-reactive metals."
    },
    {
      "pair": [
        4,
        9
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/6-A",
      "explanation": "Oxidizing acids detonate on contact with metal hydrides."
    },
    {
      "pair": [
        4,
        10
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_HCN_GAS",
      "epaGroup": "5-A/5-B",
      "explanation": "Oxidizing acids violently liberate lethal HCN gas and heat from cyanides."
    },
    {
      "pair": [
        4,
        11
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_H2S_GAS",
      "epaGroup": "5-A/5-B",
      "explanation": "Oxidizing acids violently oxidize sulfides, evolving toxic H2S/SO2 gases and igniting."
    },
    {
      "pair": [
        4,
        12
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_CHLORINE_PHOSGENE_GAS",
      "epaGroup": "6-A/6-B",
      "explanation": "Oxidizing acids decompose halogenated solvents to toxic phosgene and chlorine gases."
    },
    {
      "pair": [
        4,
        13
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Oxidizing mineral acids (nitric acid) react violently and explosively with ketones (acetone), evolving NOx gas and heat."
    },
    {
      "pair": [
        4,
        14
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Oxidizing acids ignite and decompose flammable esters exothermically."
    },
    {
      "pair": [
        4,
        15
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Oxidizing acids oxidize alcohols explosively (forming alkyl nitrates or igniting)."
    },
    {
      "pair": [
        4,
        16
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "1-A/6-A",
      "explanation": "Oxidizing acids ignite aliphatic amines hypergolically."
    },
    {
      "pair": [
        4,
        17
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "1-A/6-A",
      "explanation": "Oxidizing acids react explosively and ignite aromatic/tertiary amines (e.g., aniline/pyridine + nitric acid)."
    },
    {
      "pair": [
        4,
        18
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Oxidizing acids ignite peroxide-forming ethers violently."
    },
    {
      "pair": [
        4,
        19
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Oxidizing acids ignite flammable ethers."
    },
    {
      "pair": [
        4,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Oxidizing acids detonate organic peroxides on contact."
    },
    {
      "pair": [
        4,
        21
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Oxidizing acids react violently with isocyanates."
    },
    {
      "pair": [
        4,
        22
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Oxidizing acids react exothermically with nitriles and liberate toxic nitrogen/cyanide fumes."
    },
    {
      "pair": [
        4,
        23
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "7-A",
      "explanation": "Oxidizing acids detonate azides and liberate hydrazoic acid."
    },
    {
      "pair": [
        4,
        24
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Fuming nitric/oxidizing acids ignite hypergolically on contact with hydrazines."
    },
    {
      "pair": [
        4,
        25
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Oxidizing acids oxidize aldehydes violently with fire/explosion risk."
    },
    {
      "pair": [
        4,
        26
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "6-A/7-A",
      "explanation": "Oxidizing acids ignite and polymerize epoxides explosively."
    },
    {
      "pair": [
        4,
        27
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Oxidizing acids ignite thiols/mercaptans."
    },
    {
      "pair": [
        4,
        28
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Nitric/oxidizing acids nitrate and oxidize phenols violently (picric acid/fire risk)."
    },
    {
      "pair": [
        4,
        29
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Oxidizing acids form shock-sensitive explosives with nitrated organics."
    },
    {
      "pair": [
        4,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Oxidizing acids liberate unstable explosive chlorine dioxide from chlorates and require isolated washdown."
    },
    {
      "pair": [
        4,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Concentrated sulfuric/oxidizing acids react with permanganates to form explosive manganese heptoxide (Mn2O7)."
    },
    {
      "pair": [
        4,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "6-A/7-A",
      "explanation": "Oxidizing acids explode on contact with pyrophoric organometallics."
    },
    {
      "pair": [
        4,
        34
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Oxidizing acids react violently with chemical reducing agents."
    },
    {
      "pair": [
        4,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/3-B",
      "explanation": "Oxidizing acids react violently with acid halides and anhydrides."
    },
    {
      "pair": [
        4,
        36
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong oxidizing acids ignite aliphatic hydrocarbons."
    },
    {
      "pair": [
        4,
        37
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Oxidizing acids nitrate/oxidize aromatic hydrocarbons with runaway heat and explosion hazard."
    },
    {
      "pair": [
        4,
        38
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "6-A/7-A",
      "explanation": "Oxidizing acids initiate violent polymerization and combustion of monomers."
    },
    {
      "pair": [
        4,
        39
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Perchloric/nitric acids react explosively with DMSO and DMF."
    },
    {
      "pair": [
        4,
        40
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Oxidizing acids oxidize phenolic radical inhibitors violently."
    },
    {
      "pair": [
        4,
        41
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "3-A/3-B",
      "explanation": "Concentrated sulfuric/oxidizing acids evolve intense heat upon rapid dilution with water; never add water to concentrated acid."
    },
    {
      "pair": [
        5,
        6
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "1-A/1-B",
      "explanation": "Organic acids react exothermically with strong caustics/bases."
    },
    {
      "pair": [
        5,
        7
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "1-A/1-B",
      "explanation": "Organic acids react vigorously with carbonates and aqueous ammonia, releasing heat and gas."
    },
    {
      "pair": [
        5,
        8
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/2-B",
      "explanation": "Organic acids react with alkali and reactive metals, liberating flammable hydrogen gas."
    },
    {
      "pair": [
        5,
        9
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/2-B",
      "explanation": "Organic acids react violently with metal hydrides, liberating flammable hydrogen."
    },
    {
      "pair": [
        5,
        10
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_HCN_GAS",
      "epaGroup": "5-A/5-B",
      "explanation": "Even weak organic acids liberate lethal HCN gas from cyanide salts."
    },
    {
      "pair": [
        5,
        11
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_H2S_GAS",
      "epaGroup": "5-A/5-B",
      "explanation": "Organic acids liberate toxic H2S gas from sulfide salts."
    },
    {
      "pair": [
        5,
        16
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "1-A/1-B",
      "explanation": "Organic acids neutralize aliphatic amines with strong exothermic heat release."
    },
    {
      "pair": [
        5,
        17
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "1-A/1-B",
      "explanation": "Organic acids form salts exothermically with aromatic and tertiary amines."
    },
    {
      "pair": [
        5,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic acids destabilize organic peroxides."
    },
    {
      "pair": [
        5,
        21
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_GAS",
      "epaGroup": "4-A/4-B",
      "explanation": "Carboxylic acids react with isocyanates to evolve CO2 and heat."
    },
    {
      "pair": [
        5,
        23
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "7-A",
      "explanation": "Acids liberate explosive, toxic hydrazoic acid (HN3) from azides."
    },
    {
      "pair": [
        5,
        24
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "1-A/6-B",
      "explanation": "Acids react violently with basic hydrazines."
    },
    {
      "pair": [
        5,
        26
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "7-A",
      "explanation": "Organic acids catalyze exothermic ring opening of epoxides."
    },
    {
      "pair": [
        5,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Acetic/organic acids form shock-sensitive explosive mixtures with perchlorates and chlorates."
    },
    {
      "pair": [
        5,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates oxidize organic acids violently with fire risk."
    },
    {
      "pair": [
        5,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates oxidize organic acids (e.g., glacial acetic/formic acid) exothermically."
    },
    {
      "pair": [
        5,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "2-A/7-A",
      "explanation": "Protic organic acids react violently with pyrophoric organometallics."
    },
    {
      "pair": [
        5,
        35
      ],
      "severity": "WARNING",
      "hazard": "TOXIC_GAS",
      "epaGroup": "3-B",
      "explanation": "Carboxylic acids react with acid halides to evolve corrosive HCl/SO2 fumes."
    },
    {
      "pair": [
        6,
        8
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/2-B",
      "explanation": "Strong caustics react violently with amphoteric metals (Al, Zn) and aqueous/alkali metals, evolving flammable hydrogen."
    },
    {
      "pair": [
        6,
        9
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/2-B",
      "explanation": "Aqueous/moist strong bases react violently with metal hydrides to liberate hydrogen."
    },
    {
      "pair": [
        6,
        12
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_CHLORINE_PHOSGENE_GAS",
      "epaGroup": "4-A/4-B",
      "explanation": "Strong caustics react with halogenated solvents (chloroform/DCM/TCE) to generate dichlorocarbene, carbon monoxide, and explosive chloracetylenes."
    },
    {
      "pair": [
        6,
        13
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "4-A/4-B",
      "explanation": "Strong bases catalyze exothermic aldol condensation of ketones and violent haloform reactions if halogenated solvents are present."
    },
    {
      "pair": [
        6,
        14
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "4-A/4-B",
      "explanation": "Strong caustics saponify esters exothermically, generating heat and flammable alcohols."
    },
    {
      "pair": [
        6,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Strong bases accelerate decomposition of organic peroxides."
    },
    {
      "pair": [
        6,
        21
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "4-A/4-B",
      "explanation": "Strong bases initiate exothermic polymerization of isocyanates."
    },
    {
      "pair": [
        6,
        22
      ],
      "severity": "WARNING",
      "hazard": "TOXIC_GAS",
      "epaGroup": "4-A/4-B",
      "explanation": "Strong bases hydrolyze nitriles to ammonia gas and carboxylates."
    },
    {
      "pair": [
        6,
        25
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "4-A/4-B",
      "explanation": "Strong bases cause violent exothermic polymerization/aldol condensation of aldehydes (e.g., acetaldehyde)."
    },
    {
      "pair": [
        6,
        26
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "7-A",
      "explanation": "Strong bases initiate explosive anionic polymerization of epoxides."
    },
    {
      "pair": [
        6,
        28
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "1-A/1-B",
      "explanation": "Strong caustics neutralize corrosive phenols exothermically."
    },
    {
      "pair": [
        6,
        29
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "4-A/7-A",
      "explanation": "Strong bases react with nitromethane and picric acid to form shock-sensitive explosive salts (sodium nitromethide/picrates)."
    },
    {
      "pair": [
        6,
        30
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "6-A/7-A",
      "explanation": "Concentrated caustics can destabilize chlorate/perchlorate mixtures."
    },
    {
      "pair": [
        6,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "2-A/7-A",
      "explanation": "Caustic bases/moisture react explosively with pyrophoric organometallics."
    },
    {
      "pair": [
        6,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "1-A/3-B",
      "explanation": "Strong bases react violently with acid halides and anhydrides."
    },
    {
      "pair": [
        6,
        38
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "7-A",
      "explanation": "Strong bases neutralize inhibitors or initiate violent polymerization of reactive monomers."
    },
    {
      "pair": [
        7,
        8
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/2-B",
      "explanation": "Aqueous weak bases react violently with alkali metals to evolve hydrogen gas."
    },
    {
      "pair": [
        7,
        9
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/2-B",
      "explanation": "Aqueous weak bases react with hydrides to evolve flammable hydrogen."
    },
    {
      "pair": [
        7,
        21
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "3-B/4-A",
      "explanation": "Aqueous/basic ammonia and carbonates polymerize isocyanates with gas evolution."
    },
    {
      "pair": [
        7,
        25
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "4-A/4-B",
      "explanation": "Weak bases/ammonia condense exothermically with aldehydes."
    },
    {
      "pair": [
        7,
        26
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "7-A",
      "explanation": "Ammonia and weak bases trigger exothermic ring-opening polymerization of epoxides."
    },
    {
      "pair": [
        7,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "2-A/7-A",
      "explanation": "Aqueous weak bases ignite pyrophoric organometallics."
    },
    {
      "pair": [
        7,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "3-B",
      "explanation": "Weak bases and aqueous ammonia react violently with acid halides and anhydrides."
    },
    {
      "pair": [
        8,
        12
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "2-A/4-A",
      "explanation": "Alkali and reactive metals form shock-sensitive impact explosives with halogenated solvents (Na/K + CHCl3/CCl4/DCM)."
    },
    {
      "pair": [
        8,
        13
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/4-A",
      "explanation": "Alkali metals react vigorously and can ignite ketones."
    },
    {
      "pair": [
        8,
        14
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/4-A",
      "explanation": "Alkali metals react vigorously with esters, liberating flammable gas and heat."
    },
    {
      "pair": [
        8,
        15
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "3-A/3-B",
      "explanation": "Alkali metals react vigorously with alcohols, liberating flammable hydrogen gas and igniting."
    },
    {
      "pair": [
        8,
        16
      ],
      "severity": "WARNING",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/4-A",
      "explanation": "Alkali metals react exothermically with protic primary/secondary amines."
    },
    {
      "pair": [
        8,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Reactive metals explode on contact with organic peroxides."
    },
    {
      "pair": [
        8,
        21
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/4-A",
      "explanation": "Alkali metals react violently with isocyanates."
    },
    {
      "pair": [
        8,
        22
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/4-A",
      "explanation": "Alkali metals react vigorously with nitriles, evolving flammable gas and cyanide salts."
    },
    {
      "pair": [
        8,
        25
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/4-A",
      "explanation": "Alkali metals ignite aldehydes."
    },
    {
      "pair": [
        8,
        26
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "2-A/7-A",
      "explanation": "Alkali metals polymerize epoxides violently."
    },
    {
      "pair": [
        8,
        27
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/4-A",
      "explanation": "Alkali metals react vigorously with thiols, liberating hydrogen gas."
    },
    {
      "pair": [
        8,
        28
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/4-A",
      "explanation": "Alkali metals react vigorously with phenols, evolving hydrogen."
    },
    {
      "pair": [
        8,
        29
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "2-A/7-A",
      "explanation": "Alkali metals form shock-sensitive explosive salts with picric acid and nitromethane."
    },
    {
      "pair": [
        8,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Reactive metal powders form friction-sensitive explosive mixtures with chlorates and perchlorates."
    },
    {
      "pair": [
        8,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/2-A",
      "explanation": "Reactive metals ignite explosively with permanganates."
    },
    {
      "pair": [
        8,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/2-A",
      "explanation": "Reactive metals ignite violently with chromates."
    },
    {
      "pair": [
        8,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/3-B",
      "explanation": "Alkali metals react explosively with acid halides and anhydrides."
    },
    {
      "pair": [
        8,
        38
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "2-A/7-A",
      "explanation": "Alkali metals initiate violent anionic polymerization of monomers."
    },
    {
      "pair": [
        8,
        39
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/4-A",
      "explanation": "Alkali metals react violently with DMSO and aprotic amides."
    },
    {
      "pair": [
        8,
        41
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "3-A/3-B",
      "explanation": "Alkali and water-reactive metals react explosively with water, generating hydrogen gas and self-igniting."
    },
    {
      "pair": [
        9,
        12
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/4-A",
      "explanation": "Metal hydrides react exothermically and can explode with halogenated solvents."
    },
    {
      "pair": [
        9,
        13
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/4-A",
      "explanation": "Strong hydrides (LAH) reduce ketones violently with intense heat."
    },
    {
      "pair": [
        9,
        14
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/4-A",
      "explanation": "Strong hydrides reduce esters vigorously with heat and gas generation."
    },
    {
      "pair": [
        9,
        15
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "3-A/3-B",
      "explanation": "Metal hydrides react violently with alcohols, liberating flammable hydrogen gas."
    },
    {
      "pair": [
        9,
        16
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/4-A",
      "explanation": "Reactive metal hydrides evolve hydrogen gas on contact with primary/secondary amines."
    },
    {
      "pair": [
        9,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Metal hydrides react explosively with organic peroxides."
    },
    {
      "pair": [
        9,
        21
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/4-A",
      "explanation": "Metal hydrides react violently with isocyanates."
    },
    {
      "pair": [
        9,
        22
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/4-A",
      "explanation": "Strong hydrides reduce nitriles exothermically."
    },
    {
      "pair": [
        9,
        25
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/4-A",
      "explanation": "Metal hydrides reduce aldehydes violently."
    },
    {
      "pair": [
        9,
        26
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "2-A/7-A",
      "explanation": "Metal hydrides react explosively with epoxides."
    },
    {
      "pair": [
        9,
        27
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/4-A",
      "explanation": "Metal hydrides liberate hydrogen gas on contact with thiols."
    },
    {
      "pair": [
        9,
        28
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "2-A/4-A",
      "explanation": "Metal hydrides liberate hydrogen gas on contact with phenols."
    },
    {
      "pair": [
        9,
        29
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "2-A/7-A",
      "explanation": "Metal hydrides react explosively with nitrated organics."
    },
    {
      "pair": [
        9,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Metal hydrides detonate with perchlorates and chlorates."
    },
    {
      "pair": [
        9,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/6-A",
      "explanation": "Metal hydrides ignite explosively with permanganates."
    },
    {
      "pair": [
        9,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/6-A",
      "explanation": "Metal hydrides ignite violently with chromates."
    },
    {
      "pair": [
        9,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/3-B",
      "explanation": "Metal hydrides react violently with acid halides and anhydrides."
    },
    {
      "pair": [
        9,
        38
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "2-A/7-A",
      "explanation": "Metal hydrides initiate exothermic polymerization of monomers."
    },
    {
      "pair": [
        9,
        39
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "2-A/4-A",
      "explanation": "Strong hydrides (NaH/LAH) react explosively with DMSO and DMF upon warming."
    },
    {
      "pair": [
        9,
        41
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_HYDROGEN_GAS",
      "epaGroup": "3-A/3-B",
      "explanation": "Metal hydrides react violently with water, releasing large volumes of flammable hydrogen and igniting."
    },
    {
      "pair": [
        10,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_HCN_GAS",
      "epaGroup": "5-A/6-A",
      "explanation": "Organic peroxides react violently with cyanides, liberating toxic fumes."
    },
    {
      "pair": [
        10,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "5-A/6-A",
      "explanation": "Cyanides react explosively with chlorates and perchlorates."
    },
    {
      "pair": [
        10,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_HCN_GAS",
      "epaGroup": "5-A/6-A",
      "explanation": "Permanganates oxidize cyanides violently."
    },
    {
      "pair": [
        10,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_HCN_GAS",
      "epaGroup": "5-A/6-A",
      "explanation": "Chromates oxidize cyanides exothermically."
    },
    {
      "pair": [
        10,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_HCN_GAS",
      "epaGroup": "5-A/3-B",
      "explanation": "Acid halides hydrolyze and react with cyanides to liberate HCN gas."
    },
    {
      "pair": [
        11,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "5-A/6-A",
      "explanation": "Sulfides react violently with organic peroxides."
    },
    {
      "pair": [
        11,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "5-A/6-A",
      "explanation": "Sulfides form explosive mixtures with chlorates and perchlorates."
    },
    {
      "pair": [
        11,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "5-A/6-A",
      "explanation": "Permanganates oxidize sulfides violently."
    },
    {
      "pair": [
        11,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "5-A/6-A",
      "explanation": "Chromates react exothermically with sulfides."
    },
    {
      "pair": [
        11,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_H2S_GAS",
      "epaGroup": "5-A/3-B",
      "explanation": "Acid halides liberate toxic H2S/SO2 gases from sulfides."
    },
    {
      "pair": [
        12,
        13
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "CAMEO/GHS",
      "explanation": "Halogenated solvents (e.g., chloroform) react violently with ketones (acetone) if trace base contaminates the mixture (haloform exotherm); segregate from bases."
    },
    {
      "pair": [
        12,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_CHLORINE_PHOSGENE_GAS",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides react dangerously with halogenated solvents."
    },
    {
      "pair": [
        12,
        23
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "7-A",
      "explanation": "Halogenated solvents (especially DCM) react with azides to form shock-sensitive explosive diazidomethane."
    },
    {
      "pair": [
        12,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_CHLORINE_PHOSGENE_GAS",
      "epaGroup": "6-A/7-A",
      "explanation": "Perchlorates/chlorates react violently with halogenated hydrocarbons under heat/acid."
    },
    {
      "pair": [
        12,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_CHLORINE_PHOSGENE_GAS",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates oxidize halogenated solvents with toxic gas risk."
    },
    {
      "pair": [
        12,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_CHLORINE_PHOSGENE_GAS",
      "epaGroup": "6-A/6-B",
      "explanation": "Strong chromate oxidizers react with halogenated solvents to evolve phosgene/chlorine."
    },
    {
      "pair": [
        12,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "2-A/7-A",
      "explanation": "Organometallics and pyrophorics explode on contact with halogenated solvents."
    },
    {
      "pair": [
        13,
        16
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "CAMEO/GHS",
      "explanation": "Ketones undergo exothermic imine condensation with primary/secondary aliphatic amines."
    },
    {
      "pair": [
        13,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Ketones react with peroxides to form shock-sensitive cyclic peroxides."
    },
    {
      "pair": [
        13,
        24
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "CAMEO/GHS",
      "explanation": "Ketones condense exothermically with hydrazines."
    },
    {
      "pair": [
        13,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Ketones form explosive mixtures with perchlorates and chlorates."
    },
    {
      "pair": [
        13,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates oxidize and ignite ketones."
    },
    {
      "pair": [
        13,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates react exothermically with ketones, risking ignition."
    },
    {
      "pair": [
        13,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "2-A/7-A",
      "explanation": "Pyrophoric organometallics react violently and ignite with ketones."
    },
    {
      "pair": [
        14,
        16
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "CAMEO/GHS",
      "explanation": "Esters undergo exothermic aminolysis with primary aliphatic amines."
    },
    {
      "pair": [
        14,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides react violently with flammable esters."
    },
    {
      "pair": [
        14,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Esters form explosive mixtures with perchlorates and chlorates."
    },
    {
      "pair": [
        14,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates ignite flammable esters."
    },
    {
      "pair": [
        14,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates ignite flammable esters."
    },
    {
      "pair": [
        14,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "2-A/7-A",
      "explanation": "Pyrophorics react violently and ignite with esters."
    },
    {
      "pair": [
        15,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides ignite alcohols violently."
    },
    {
      "pair": [
        15,
        21
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "3-A/3-B",
      "explanation": "Alcohols react exothermically with isocyanates, generating heat and pressure."
    },
    {
      "pair": [
        15,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Alcohols form friction- and shock-sensitive explosive mixtures with perchlorates and chlorates."
    },
    {
      "pair": [
        15,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates ignite alcohols violently."
    },
    {
      "pair": [
        15,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates oxidize and ignite alcohols."
    },
    {
      "pair": [
        15,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "3-A/3-B",
      "explanation": "Pyrophoric organometallics ignite instantaneously on contact with alcohols."
    },
    {
      "pair": [
        15,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "3-A/3-B",
      "explanation": "Alcohols react violently with acid halides and anhydrides, liberating HCl fumes and heat."
    },
    {
      "pair": [
        16,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Amines cause explosive decomposition of organic peroxides."
    },
    {
      "pair": [
        16,
        21
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "4-A/4-B",
      "explanation": "Aliphatic amines react violently and polymerize isocyanates."
    },
    {
      "pair": [
        16,
        25
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "4-A/4-B",
      "explanation": "Aliphatic amines condense exothermically with aldehydes."
    },
    {
      "pair": [
        16,
        26
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "7-A",
      "explanation": "Aliphatic amines trigger runaway exothermic curing/polymerization of epoxides."
    },
    {
      "pair": [
        16,
        29
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "4-A/7-A",
      "explanation": "Amines sensitize nitromethane and nitro-organics to detonation."
    },
    {
      "pair": [
        16,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Amines ignite violently with perchlorates and chlorates."
    },
    {
      "pair": [
        16,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates ignite aliphatic amines."
    },
    {
      "pair": [
        16,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates ignite aliphatic amines."
    },
    {
      "pair": [
        16,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "2-A/7-A",
      "explanation": "Pyrophoric organometallics ignite with protic amines."
    },
    {
      "pair": [
        16,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "3-B",
      "explanation": "Aliphatic amines react violently with acid halides and anhydrides."
    },
    {
      "pair": [
        16,
        38
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "7-A",
      "explanation": "Amines initiate exothermic Michael addition or polymerization of reactive monomers."
    },
    {
      "pair": [
        17,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Tertiary and aromatic amines accelerate explosive decomposition of organic peroxides."
    },
    {
      "pair": [
        17,
        21
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "4-A/4-B",
      "explanation": "Tertiary amines catalyze violent trimerization/polymerization of isocyanates."
    },
    {
      "pair": [
        17,
        26
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "7-A",
      "explanation": "Tertiary amines catalyze exothermic polymerization of epoxides."
    },
    {
      "pair": [
        17,
        29
      ],
      "severity": "WARNING",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "4-A/7-A",
      "explanation": "Aromatic/tertiary amines sensitize nitrated organics."
    },
    {
      "pair": [
        17,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Aromatic amines ignite violently with perchlorates and chlorates."
    },
    {
      "pair": [
        17,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates ignite pyridine and aromatic amines."
    },
    {
      "pair": [
        17,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates ignite pyridine and aniline."
    },
    {
      "pair": [
        17,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "2-A/7-A",
      "explanation": "Pyrophorics react violently with aromatic amines."
    },
    {
      "pair": [
        17,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "3-B",
      "explanation": "Tertiary and aromatic amines react vigorously with acid halides."
    },
    {
      "pair": [
        18,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides and peroxide-forming ethers present extreme detonation/fire risk together."
    },
    {
      "pair": [
        18,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Perchlorates form explosive mixtures with peroxide-forming ethers."
    },
    {
      "pair": [
        18,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates ignite ethers."
    },
    {
      "pair": [
        18,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates ignite ethers."
    },
    {
      "pair": [
        18,
        35
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "3-B",
      "explanation": "Acid halides and Lewis acids can cleave cyclic ethers (THF) exothermically."
    },
    {
      "pair": [
        19,
        20
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides ignite flammable ethers."
    },
    {
      "pair": [
        19,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Perchlorates ignite ethers."
    },
    {
      "pair": [
        19,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates ignite ethers."
    },
    {
      "pair": [
        19,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates ignite ethers."
    },
    {
      "pair": [
        20,
        22
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides react violently with nitriles."
    },
    {
      "pair": [
        20,
        23
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "7-A",
      "explanation": "Organic peroxides detonate with azides."
    },
    {
      "pair": [
        20,
        24
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides ignite hypergolically with hydrazines."
    },
    {
      "pair": [
        20,
        25
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides ignite aldehydes."
    },
    {
      "pair": [
        20,
        26
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "7-A",
      "explanation": "Organic peroxides initiate violent polymerization of epoxides."
    },
    {
      "pair": [
        20,
        27
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides oxidize thiols explosively."
    },
    {
      "pair": [
        20,
        28
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides react violently with phenols."
    },
    {
      "pair": [
        20,
        29
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "7-A",
      "explanation": "Organic peroxides form shock-sensitive mixtures with nitrated organics."
    },
    {
      "pair": [
        20,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides react violently with perchlorates and chlorates."
    },
    {
      "pair": [
        20,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides react violently with permanganates."
    },
    {
      "pair": [
        20,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides decompose violently on contact with chromates."
    },
    {
      "pair": [
        20,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "7-A",
      "explanation": "Organic peroxides explode with pyrophorics."
    },
    {
      "pair": [
        20,
        34
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides react violently with chemical reducers."
    },
    {
      "pair": [
        20,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides react explosively with acid halides and anhydrides."
    },
    {
      "pair": [
        20,
        36
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides ignite flammable hydrocarbons."
    },
    {
      "pair": [
        20,
        37
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides ignite aromatic hydrocarbons."
    },
    {
      "pair": [
        20,
        38
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "7-A",
      "explanation": "Organic peroxides initiate explosive free-radical polymerization of reactive monomers."
    },
    {
      "pair": [
        20,
        39
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides react violently with DMSO and DMF."
    },
    {
      "pair": [
        20,
        40
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Organic peroxides react exothermically with radical inhibitors."
    },
    {
      "pair": [
        21,
        24
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "4-A/4-B",
      "explanation": "Isocyanates react violently with hydrazines."
    },
    {
      "pair": [
        21,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Perchlorates react violently with isocyanates."
    },
    {
      "pair": [
        21,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates oxidize isocyanates exothermically."
    },
    {
      "pair": [
        21,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates react violently with isocyanates."
    },
    {
      "pair": [
        21,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "2-A/7-A",
      "explanation": "Pyrophorics react violently with isocyanates."
    },
    {
      "pair": [
        21,
        41
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_GAS",
      "epaGroup": "3-A/3-B",
      "explanation": "Isocyanates react with water to generate carbon dioxide gas, pressurizing sealed containers."
    },
    {
      "pair": [
        22,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Nitriles form explosive mixtures with perchlorates."
    },
    {
      "pair": [
        22,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates oxidize nitriles violently."
    },
    {
      "pair": [
        22,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates react exothermically with nitriles."
    },
    {
      "pair": [
        22,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "2-A/7-A",
      "explanation": "Pyrophorics react violently with nitriles."
    },
    {
      "pair": [
        23,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "7-A",
      "explanation": "Azides and perchlorates/chlorates form impact-detonable mixtures."
    },
    {
      "pair": [
        23,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "7-A",
      "explanation": "Permanganates react explosively with azides."
    },
    {
      "pair": [
        23,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "7-A",
      "explanation": "Chromates react dangerously with azides."
    },
    {
      "pair": [
        23,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "7-A",
      "explanation": "Acid halides generate volatile explosive acyl azides and hydrazoic acid with azides."
    },
    {
      "pair": [
        24,
        25
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "CAMEO/GHS",
      "explanation": "Hydrazines condense exothermically with aldehydes."
    },
    {
      "pair": [
        24,
        26
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "7-A",
      "explanation": "Hydrazines polymerize epoxides violently."
    },
    {
      "pair": [
        24,
        29
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-B/7-A",
      "explanation": "Hydrazines form hypergolic/explosive mixtures with nitromethane and nitro compounds."
    },
    {
      "pair": [
        24,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Hydrazines ignite explosively with perchlorates and chlorates."
    },
    {
      "pair": [
        24,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates ignite hydrazines on contact."
    },
    {
      "pair": [
        24,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates ignite hydrazines on contact."
    },
    {
      "pair": [
        24,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "3-B",
      "explanation": "Hydrazines react violently with acid halides."
    },
    {
      "pair": [
        25,
        28
      ],
      "severity": "WARNING",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "4-A",
      "explanation": "Aldehydes and phenols undergo exothermic phenolic resin polymerization when catalyzed."
    },
    {
      "pair": [
        25,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Aldehydes ignite violently with perchlorates and chlorates."
    },
    {
      "pair": [
        25,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates oxidize and ignite aldehydes."
    },
    {
      "pair": [
        25,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates ignite aldehydes."
    },
    {
      "pair": [
        25,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "2-A/7-A",
      "explanation": "Pyrophorics react violently with aldehydes."
    },
    {
      "pair": [
        26,
        28
      ],
      "severity": "WARNING",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "7-A",
      "explanation": "Phenols initiate exothermic ring opening of epoxides."
    },
    {
      "pair": [
        26,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "6-A/7-A",
      "explanation": "Perchlorates initiate explosive polymerization of epoxides."
    },
    {
      "pair": [
        26,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Permanganates ignite and polymerize epoxides."
    },
    {
      "pair": [
        26,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Chromates react violently with epoxides."
    },
    {
      "pair": [
        26,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "2-A/7-A",
      "explanation": "Pyrophorics react explosively with epoxides."
    },
    {
      "pair": [
        26,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "7-A",
      "explanation": "Acid halides catalyze violent polymerization of epoxides."
    },
    {
      "pair": [
        26,
        41
      ],
      "severity": "WARNING",
      "hazard": "HEAT_EXOTHERM",
      "epaGroup": "7-A",
      "explanation": "Water slowly hydrolyzes reactive epoxides exothermically, risking pressure buildup in sealed drums."
    },
    {
      "pair": [
        27,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Thiols ignite violently with perchlorates and chlorates."
    },
    {
      "pair": [
        27,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates ignite thiols."
    },
    {
      "pair": [
        27,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates ignite thiols."
    },
    {
      "pair": [
        27,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "2-A/7-A",
      "explanation": "Pyrophorics react violently with protic thiols."
    },
    {
      "pair": [
        27,
        35
      ],
      "severity": "WARNING",
      "hazard": "TOXIC_GAS",
      "epaGroup": "3-B",
      "explanation": "Acid halides react with thiols, liberating HCl and malodorous fumes."
    },
    {
      "pair": [
        28,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Phenols form explosive mixtures with perchlorates and chlorates."
    },
    {
      "pair": [
        28,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates oxidize phenols violently."
    },
    {
      "pair": [
        28,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates react exothermically with phenols."
    },
    {
      "pair": [
        28,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "2-A/7-A",
      "explanation": "Pyrophorics react violently with acidic phenols."
    },
    {
      "pair": [
        28,
        35
      ],
      "severity": "WARNING",
      "hazard": "TOXIC_GAS",
      "epaGroup": "3-B",
      "explanation": "Phenols react with acid halides to evolve corrosive HCl fumes."
    },
    {
      "pair": [
        29,
        30
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "7-A",
      "explanation": "Nitrated organics + perchlorates/chlorates form detonable explosive mixtures."
    },
    {
      "pair": [
        29,
        31
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Permanganates destabilize nitrated organics."
    },
    {
      "pair": [
        29,
        32
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Chromates react violently with nitrated organics."
    },
    {
      "pair": [
        29,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "7-A",
      "explanation": "Pyrophorics detonate on contact with nitrated organics."
    },
    {
      "pair": [
        30,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Perchlorates and chlorates detonate with pyrophoric organometallics."
    },
    {
      "pair": [
        30,
        34
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Perchlorates/chlorates react explosively with reducing agents."
    },
    {
      "pair": [
        30,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/3-B",
      "explanation": "Perchlorates react violently with acid halides and anhydrides."
    },
    {
      "pair": [
        30,
        36
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Perchlorates form explosive mixtures with hydrocarbons."
    },
    {
      "pair": [
        30,
        37
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Perchlorates react explosively with aromatic hydrocarbons."
    },
    {
      "pair": [
        30,
        38
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "6-A/7-A",
      "explanation": "Perchlorates initiate explosive polymerization/ignition of monomers."
    },
    {
      "pair": [
        30,
        39
      ],
      "severity": "CRITICAL",
      "hazard": "SHOCK_SENSITIVE",
      "epaGroup": "6-A/7-A",
      "explanation": "Perchlorates form violently explosive mixtures with DMSO and DMF."
    },
    {
      "pair": [
        30,
        40
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/7-A",
      "explanation": "Perchlorates react violently with phenolic inhibitors."
    },
    {
      "pair": [
        31,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "6-A/7-A",
      "explanation": "Permanganates explode with pyrophorics."
    },
    {
      "pair": [
        31,
        34
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates react violently with reducing agents."
    },
    {
      "pair": [
        31,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/3-B",
      "explanation": "Permanganates react violently with acid halides and acetic anhydride."
    },
    {
      "pair": [
        31,
        36
      ],
      "severity": "WARNING",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates are incompatible with flammable hydrocarbons."
    },
    {
      "pair": [
        31,
        37
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates ignite aromatic hydrocarbons."
    },
    {
      "pair": [
        31,
        38
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "6-A/7-A",
      "explanation": "Permanganates ignite and polymerize monomers."
    },
    {
      "pair": [
        31,
        39
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates ignite DMSO and DMF vigorously."
    },
    {
      "pair": [
        31,
        40
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Permanganates oxidize phenolic stabilizers violently."
    },
    {
      "pair": [
        32,
        33
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "6-A/7-A",
      "explanation": "Chromates explode with pyrophorics."
    },
    {
      "pair": [
        32,
        34
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates react violently with chemical reducers."
    },
    {
      "pair": [
        32,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/3-B",
      "explanation": "Chromates react explosively with acetic anhydride and acid halides."
    },
    {
      "pair": [
        32,
        36
      ],
      "severity": "WARNING",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates are incompatible with flammable aliphatic hydrocarbons."
    },
    {
      "pair": [
        32,
        37
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates ignite aromatic hydrocarbons."
    },
    {
      "pair": [
        32,
        38
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "6-A/7-A",
      "explanation": "Chromates ignite and polymerize vinyl monomers."
    },
    {
      "pair": [
        32,
        39
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates react violently with DMF and DMSO."
    },
    {
      "pair": [
        32,
        40
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "6-A/6-B",
      "explanation": "Chromates oxidize phenolic stabilizers violently."
    },
    {
      "pair": [
        33,
        35
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "3-B/7-A",
      "explanation": "Pyrophorics react explosively with acid halides."
    },
    {
      "pair": [
        33,
        38
      ],
      "severity": "CRITICAL",
      "hazard": "VIOLENT_POLYMERIZATION",
      "epaGroup": "7-A",
      "explanation": "Organometallics initiate explosive polymerization of vinyl monomers."
    },
    {
      "pair": [
        33,
        39
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "2-A/7-A",
      "explanation": "Pyrophoric organometallics react violently with DMF and DMSO."
    },
    {
      "pair": [
        33,
        41
      ],
      "severity": "CRITICAL",
      "hazard": "PYROPHORIC_IGNITION",
      "epaGroup": "3-A/3-B",
      "explanation": "Pyrophorics and organometallics ignite/explode instantaneously upon contact with water."
    },
    {
      "pair": [
        35,
        39
      ],
      "severity": "CRITICAL",
      "hazard": "HEAT_FIRE_EXPLOSION",
      "epaGroup": "3-B",
      "explanation": "Acid halides (e.g., acetyl/oxalyl/thionyl chloride) react explosively with DMSO and exothermically with DMF."
    },
    {
      "pair": [
        35,
        41
      ],
      "severity": "CRITICAL",
      "hazard": "TOXIC_GAS",
      "epaGroup": "3-A/3-B",
      "explanation": "Acid halides and anhydrides react violently with water, evolving corrosive HCl/SO2 gas and intense heat."
    }
  ]
};

export const REAGENTS_DATA = [
  {
    "id": "nitric-acid-70",
    "canonicalName": "Nitric Acid (70%)",
    "cas": "7697-37-2",
    "synonyms": [
      "nitric acid",
      "hno3",
      "aqua fortis",
      "nitric acid 70",
      "fuming nitric acid",
      "nitric acid conc"
    ],
    "reactivityGroups": [
      4
    ],
    "ghsHazards": [
      "H272",
      "H290",
      "H314",
      "H331"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D002"
    ],
    "halogenated": false,
    "cabinetAffinity": "OXIDIZER",
    "densityGml": 1.41
  },
  {
    "id": "acetone",
    "canonicalName": "Acetone",
    "cas": "67-64-1",
    "synonyms": [
      "propanone",
      "2-propanone",
      "dimethyl ketone",
      "ch3coch3"
    ],
    "reactivityGroups": [
      13
    ],
    "ghsHazards": [
      "H225",
      "H319",
      "H336"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "F003"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.791
  },
  {
    "id": "tetrahydrofuran",
    "canonicalName": "Tetrahydrofuran (THF)",
    "cas": "109-99-9",
    "synonyms": [
      "thf",
      "tetrahydrofuran",
      "oxolane",
      "tetramethylene oxide"
    ],
    "reactivityGroups": [
      18
    ],
    "ghsHazards": [
      "H225",
      "H302",
      "H319",
      "H335",
      "H351"
    ],
    "peroxideGroup": "B",
    "maxMonthsOpened": 12,
    "inspectMonths": 6,
    "rcraCodes": [
      "D001",
      "F003"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.889
  },
  {
    "id": "isopropyl-ether",
    "canonicalName": "Isopropyl Ether",
    "cas": "108-20-3",
    "synonyms": [
      "diisopropyl ether",
      "dipe",
      "2-isopropoxypropane"
    ],
    "reactivityGroups": [
      18
    ],
    "ghsHazards": [
      "H225",
      "H336"
    ],
    "peroxideGroup": "A",
    "maxMonthsOpened": 3,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.725
  },
  {
    "id": "diethyl-ether",
    "canonicalName": "Diethyl Ether",
    "cas": "60-29-7",
    "synonyms": [
      "ethyl ether",
      "ethoxyethane",
      "et2o"
    ],
    "reactivityGroups": [
      18
    ],
    "ghsHazards": [
      "H224",
      "H302",
      "H336"
    ],
    "peroxideGroup": "B",
    "maxMonthsOpened": 12,
    "inspectMonths": 6,
    "rcraCodes": [
      "D001",
      "F003"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.713
  },
  {
    "id": "1-4-dioxane",
    "canonicalName": "1,4-Dioxane",
    "cas": "123-91-1",
    "synonyms": [
      "dioxane",
      "p-dioxane",
      "diethylene dioxide",
      "1 4 dioxane"
    ],
    "reactivityGroups": [
      18
    ],
    "ghsHazards": [
      "H225",
      "H319",
      "H335",
      "H350"
    ],
    "peroxideGroup": "B",
    "maxMonthsOpened": 12,
    "inspectMonths": 6,
    "rcraCodes": [
      "D001",
      "U108"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 1.033
  },
  {
    "id": "acrylic-acid",
    "canonicalName": "Acrylic Acid",
    "cas": "79-10-7",
    "synonyms": [
      "propenoic acid",
      "2-propenoic acid",
      "vinylformic acid"
    ],
    "reactivityGroups": [
      5,
      38
    ],
    "ghsHazards": [
      "H226",
      "H302",
      "H312",
      "H314",
      "H332"
    ],
    "peroxideGroup": "C",
    "maxMonthsOpened": 12,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D002",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "ACID",
    "densityGml": 1.051
  },
  {
    "id": "chloroform",
    "canonicalName": "Chloroform",
    "cas": "67-66-3",
    "synonyms": [
      "trichloromethane",
      "chcl3"
    ],
    "reactivityGroups": [
      12
    ],
    "ghsHazards": [
      "H302",
      "H315",
      "H319",
      "H331",
      "H351",
      "H361d",
      "H372"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "F002",
      "U044"
    ],
    "halogenated": true,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.489
  },
  {
    "id": "dichloromethane",
    "canonicalName": "Dichloromethane (DCM)",
    "cas": "75-09-2",
    "synonyms": [
      "dcm",
      "methylene chloride",
      "dichloromethane",
      "ch2cl2"
    ],
    "reactivityGroups": [
      12
    ],
    "ghsHazards": [
      "H315",
      "H319",
      "H335",
      "H336",
      "H351",
      "H373"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "F002",
      "U080"
    ],
    "halogenated": true,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.326
  },
  {
    "id": "carbon-tetrachloride",
    "canonicalName": "Carbon Tetrachloride",
    "cas": "56-23-5",
    "synonyms": [
      "tetrachloromethane",
      "ccl4"
    ],
    "reactivityGroups": [
      12
    ],
    "ghsHazards": [
      "H301",
      "H311",
      "H331",
      "H351",
      "H372"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "F002",
      "U211"
    ],
    "halogenated": true,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.594
  },
  {
    "id": "trichloroethylene",
    "canonicalName": "Trichloroethylene",
    "cas": "79-01-6",
    "synonyms": [
      "tce",
      "trichloroethene",
      "trilene"
    ],
    "reactivityGroups": [
      12
    ],
    "ghsHazards": [
      "H315",
      "H319",
      "H336",
      "H341",
      "H350"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "F002",
      "U228"
    ],
    "halogenated": true,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.464
  },
  {
    "id": "sodium-hydroxide",
    "canonicalName": "Sodium Hydroxide (NaOH)",
    "cas": "1310-73-2",
    "synonyms": [
      "naoh",
      "sodium hydroxide",
      "caustic soda",
      "lye"
    ],
    "reactivityGroups": [
      6
    ],
    "ghsHazards": [
      "H290",
      "H314"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D002"
    ],
    "halogenated": false,
    "cabinetAffinity": "BASE",
    "densityGml": 2.13
  },
  {
    "id": "potassium-hydroxide",
    "canonicalName": "Potassium Hydroxide (KOH)",
    "cas": "1310-58-3",
    "synonyms": [
      "koh",
      "potassium hydroxide",
      "caustic potash"
    ],
    "reactivityGroups": [
      6
    ],
    "ghsHazards": [
      "H290",
      "H302",
      "H314"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D002"
    ],
    "halogenated": false,
    "cabinetAffinity": "BASE",
    "densityGml": 2.044
  },
  {
    "id": "ammonium-hydroxide",
    "canonicalName": "Ammonium Hydroxide (28%)",
    "cas": "1336-21-6",
    "synonyms": [
      "ammonium hydroxide",
      "nh4oh",
      "ammonia solution",
      "aqueous ammonia"
    ],
    "reactivityGroups": [
      7
    ],
    "ghsHazards": [
      "H314",
      "H335",
      "H400"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D002"
    ],
    "halogenated": false,
    "cabinetAffinity": "BASE",
    "densityGml": 0.9
  },
  {
    "id": "sulfuric-acid",
    "canonicalName": "Sulfuric Acid (98%)",
    "cas": "7664-93-9",
    "synonyms": [
      "sulfuric acid",
      "h2so4",
      "sulphuric acid",
      "oil of vitriol"
    ],
    "reactivityGroups": [
      4
    ],
    "ghsHazards": [
      "H290",
      "H314"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D002",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "ACID",
    "densityGml": 1.84
  },
  {
    "id": "hydrochloric-acid",
    "canonicalName": "Hydrochloric Acid (37%)",
    "cas": "7647-01-0",
    "synonyms": [
      "hydrochloric acid",
      "hcl",
      "muriatic acid"
    ],
    "reactivityGroups": [
      3
    ],
    "ghsHazards": [
      "H290",
      "H314",
      "H335"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D002"
    ],
    "halogenated": false,
    "cabinetAffinity": "ACID",
    "densityGml": 1.19
  },
  {
    "id": "glacial-acetic-acid",
    "canonicalName": "Glacial Acetic Acid",
    "cas": "64-19-7",
    "synonyms": [
      "acetic acid",
      "ethanoic acid",
      "ch3cooh"
    ],
    "reactivityGroups": [
      5
    ],
    "ghsHazards": [
      "H226",
      "H314"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D002"
    ],
    "halogenated": false,
    "cabinetAffinity": "ACID",
    "densityGml": 1.049
  },
  {
    "id": "phosphoric-acid",
    "canonicalName": "Phosphoric Acid (85%)",
    "cas": "7664-38-2",
    "synonyms": [
      "phosphoric acid",
      "orthophosphoric acid",
      "h3po4"
    ],
    "reactivityGroups": [
      3
    ],
    "ghsHazards": [
      "H290",
      "H314"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D002"
    ],
    "halogenated": false,
    "cabinetAffinity": "ACID",
    "densityGml": 1.685
  },
  {
    "id": "perchloric-acid",
    "canonicalName": "Perchloric Acid (70%)",
    "cas": "7601-90-3",
    "synonyms": [
      "perchloric acid",
      "hclo4"
    ],
    "reactivityGroups": [
      4,
      30
    ],
    "ghsHazards": [
      "H271",
      "H290",
      "H302",
      "H314"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D002",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "OXIDIZER",
    "densityGml": 1.67
  },
  {
    "id": "chromic-acid",
    "canonicalName": "Chromic Acid (Chromium Trioxide)",
    "cas": "1333-82-0",
    "synonyms": [
      "chromic acid",
      "chromium trioxide",
      "cro3",
      "chromium(vi) oxide"
    ],
    "reactivityGroups": [
      4,
      32
    ],
    "ghsHazards": [
      "H271",
      "H301",
      "H311",
      "H314",
      "H330",
      "H340",
      "H350"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D002",
      "D007"
    ],
    "halogenated": false,
    "cabinetAffinity": "OXIDIZER",
    "densityGml": 2.7
  },
  {
    "id": "hydrogen-peroxide-30",
    "canonicalName": "Hydrogen Peroxide (30%)",
    "cas": "7722-84-1",
    "synonyms": [
      "hydrogen peroxide",
      "h2o2",
      "hydrogen peroxide 30",
      "perhydrol"
    ],
    "reactivityGroups": [
      1
    ],
    "ghsHazards": [
      "H271",
      "H302",
      "H314",
      "H332"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001"
    ],
    "halogenated": false,
    "cabinetAffinity": "OXIDIZER",
    "densityGml": 1.11
  },
  {
    "id": "potassium-permanganate",
    "canonicalName": "Potassium Permanganate",
    "cas": "7722-64-7",
    "synonyms": [
      "kmno4",
      "permanganate of potash"
    ],
    "reactivityGroups": [
      31
    ],
    "ghsHazards": [
      "H272",
      "H302",
      "H314",
      "H361d",
      "H410"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001"
    ],
    "halogenated": false,
    "cabinetAffinity": "OXIDIZER",
    "densityGml": 2.703
  },
  {
    "id": "sodium-metal",
    "canonicalName": "Sodium Metal",
    "cas": "7440-23-5",
    "synonyms": [
      "metallic sodium",
      "sodium",
      "na metal"
    ],
    "reactivityGroups": [
      8
    ],
    "ghsHazards": [
      "H260",
      "H314"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "WATER_REACTIVE",
    "densityGml": 0.968
  },
  {
    "id": "potassium-metal",
    "canonicalName": "Potassium Metal",
    "cas": "7440-09-7",
    "synonyms": [
      "metallic potassium",
      "potassium",
      "k metal"
    ],
    "reactivityGroups": [
      8
    ],
    "ghsHazards": [
      "H260",
      "H314"
    ],
    "peroxideGroup": "A",
    "maxMonthsOpened": 3,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "WATER_REACTIVE",
    "densityGml": 0.862
  },
  {
    "id": "lithium-aluminum-hydride",
    "canonicalName": "Lithium Aluminum Hydride (LAH)",
    "cas": "16853-85-3",
    "synonyms": [
      "lah",
      "lialh4",
      "lithium aluminium hydride",
      "lithium tetrahydridoaluminate"
    ],
    "reactivityGroups": [
      9
    ],
    "ghsHazards": [
      "H260",
      "H314"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "WATER_REACTIVE",
    "densityGml": 0.917
  },
  {
    "id": "sodium-borohydride",
    "canonicalName": "Sodium Borohydride",
    "cas": "16940-66-2",
    "synonyms": [
      "nabh4",
      "sodium tetrahydridoborate"
    ],
    "reactivityGroups": [
      9
    ],
    "ghsHazards": [
      "H260",
      "H301",
      "H311",
      "H314",
      "H360F"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "WATER_REACTIVE",
    "densityGml": 1.074
  },
  {
    "id": "sodium-cyanide",
    "canonicalName": "Sodium Cyanide",
    "cas": "143-33-9",
    "synonyms": [
      "nacn",
      "cyanide of sodium"
    ],
    "reactivityGroups": [
      10
    ],
    "ghsHazards": [
      "H290",
      "H300",
      "H310",
      "H330",
      "H372",
      "H410"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D003",
      "P106"
    ],
    "halogenated": false,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.595
  },
  {
    "id": "potassium-cyanide",
    "canonicalName": "Potassium Cyanide",
    "cas": "151-50-8",
    "synonyms": [
      "kcn"
    ],
    "reactivityGroups": [
      10
    ],
    "ghsHazards": [
      "H290",
      "H300",
      "H310",
      "H330",
      "H372",
      "H410"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D003",
      "P098"
    ],
    "halogenated": false,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.52
  },
  {
    "id": "sodium-sulfide",
    "canonicalName": "Sodium Sulfide",
    "cas": "1313-82-2",
    "synonyms": [
      "na2s",
      "sodium sulphide"
    ],
    "reactivityGroups": [
      11
    ],
    "ghsHazards": [
      "H251",
      "H301",
      "H311",
      "H314",
      "H400"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D002",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "BASE",
    "densityGml": 1.856
  },
  {
    "id": "sodium-azide",
    "canonicalName": "Sodium Azide",
    "cas": "26628-22-8",
    "synonyms": [
      "nan3"
    ],
    "reactivityGroups": [
      23
    ],
    "ghsHazards": [
      "H300",
      "H310",
      "H330",
      "H373",
      "H410"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D003",
      "P105"
    ],
    "halogenated": false,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.85
  },
  {
    "id": "hydrazine",
    "canonicalName": "Hydrazine",
    "cas": "302-01-2",
    "synonyms": [
      "n2h4",
      "hydrazine anhydrous",
      "diamine"
    ],
    "reactivityGroups": [
      24
    ],
    "ghsHazards": [
      "H226",
      "H301",
      "H311",
      "H314",
      "H317",
      "H330",
      "H350",
      "H410"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D002",
      "U133"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 1.021
  },
  {
    "id": "methanol",
    "canonicalName": "Methanol",
    "cas": "67-56-1",
    "synonyms": [
      "methyl alcohol",
      "meoh",
      "wood alcohol",
      "ch3oh"
    ],
    "reactivityGroups": [
      15
    ],
    "ghsHazards": [
      "H225",
      "H301",
      "H311",
      "H331",
      "H370"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "F003",
      "U154"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.792
  },
  {
    "id": "ethanol",
    "canonicalName": "Ethanol",
    "cas": "64-17-5",
    "synonyms": [
      "ethyl alcohol",
      "etoh",
      "absolute ethanol",
      "denatured ethanol"
    ],
    "reactivityGroups": [
      15
    ],
    "ghsHazards": [
      "H225",
      "H319"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "F003"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.789
  },
  {
    "id": "isopropanol",
    "canonicalName": "Isopropanol (IPA)",
    "cas": "67-63-0",
    "synonyms": [
      "ipa",
      "isopropyl alcohol",
      "2-propanol",
      "propan-2-ol"
    ],
    "reactivityGroups": [
      15
    ],
    "ghsHazards": [
      "H225",
      "H319",
      "H336"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "F003"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.786
  },
  {
    "id": "ethyl-acetate",
    "canonicalName": "Ethyl Acetate",
    "cas": "141-78-6",
    "synonyms": [
      "etoac",
      "ethyl ethanoate",
      "acetic ester"
    ],
    "reactivityGroups": [
      14
    ],
    "ghsHazards": [
      "H225",
      "H319",
      "H336"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "F003",
      "U112"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.902
  },
  {
    "id": "acetonitrile",
    "canonicalName": "Acetonitrile",
    "cas": "75-05-8",
    "synonyms": [
      "mecn",
      "ch3cn",
      "methyl cyanide",
      "cyanomethane"
    ],
    "reactivityGroups": [
      22
    ],
    "ghsHazards": [
      "H225",
      "H302",
      "H312",
      "H319",
      "H332"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "F003",
      "U003"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.786
  },
  {
    "id": "hexane",
    "canonicalName": "n-Hexane",
    "cas": "110-54-3",
    "synonyms": [
      "hexane",
      "hexanes",
      "c6h14"
    ],
    "reactivityGroups": [
      36
    ],
    "ghsHazards": [
      "H225",
      "H304",
      "H315",
      "H336",
      "H361f",
      "H373",
      "H411"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "F003"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.659
  },
  {
    "id": "pentane",
    "canonicalName": "n-Pentane",
    "cas": "109-66-0",
    "synonyms": [
      "pentane",
      "c5h12"
    ],
    "reactivityGroups": [
      36
    ],
    "ghsHazards": [
      "H224",
      "H304",
      "H336",
      "H411"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "F003"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.626
  },
  {
    "id": "heptane",
    "canonicalName": "n-Heptane",
    "cas": "142-82-5",
    "synonyms": [
      "heptane",
      "c7h16"
    ],
    "reactivityGroups": [
      36
    ],
    "ghsHazards": [
      "H225",
      "H304",
      "H315",
      "H336",
      "H410"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "F003"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.684
  },
  {
    "id": "toluene",
    "canonicalName": "Toluene",
    "cas": "108-88-3",
    "synonyms": [
      "methylbenzene",
      "toluol",
      "phme"
    ],
    "reactivityGroups": [
      37
    ],
    "ghsHazards": [
      "H225",
      "H304",
      "H315",
      "H336",
      "H361d",
      "H373"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "F003",
      "U220"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.867
  },
  {
    "id": "xylene",
    "canonicalName": "Xylene (Mixed Isomers)",
    "cas": "1330-20-7",
    "synonyms": [
      "xylene",
      "xylenes",
      "dimethylbenzene",
      "xylol"
    ],
    "reactivityGroups": [
      37
    ],
    "ghsHazards": [
      "H226",
      "H312",
      "H315",
      "H332"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "F003",
      "U239"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.86
  },
  {
    "id": "benzene",
    "canonicalName": "Benzene",
    "cas": "71-43-2",
    "synonyms": [
      "benzol",
      "c6h6"
    ],
    "reactivityGroups": [
      37
    ],
    "ghsHazards": [
      "H225",
      "H304",
      "H315",
      "H319",
      "H340",
      "H350",
      "H372"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D018",
      "U019"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.876
  },
  {
    "id": "phenol",
    "canonicalName": "Phenol",
    "cas": "108-95-2",
    "synonyms": [
      "carbolic acid",
      "hydroxybenzene"
    ],
    "reactivityGroups": [
      28
    ],
    "ghsHazards": [
      "H301",
      "H311",
      "H314",
      "H331",
      "H341",
      "H373"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "U188"
    ],
    "halogenated": false,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.07
  },
  {
    "id": "formaldehyde",
    "canonicalName": "Formaldehyde (37% Formalin)",
    "cas": "50-00-0",
    "synonyms": [
      "formaldehyde",
      "formalin",
      "methanal"
    ],
    "reactivityGroups": [
      25
    ],
    "ghsHazards": [
      "H226",
      "H301",
      "H311",
      "H314",
      "H317",
      "H331",
      "H341",
      "H350",
      "H370"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "U122"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 1.08
  },
  {
    "id": "acetaldehyde",
    "canonicalName": "Acetaldehyde",
    "cas": "75-07-0",
    "synonyms": [
      "ethanal",
      "acetic aldehyde"
    ],
    "reactivityGroups": [
      25
    ],
    "ghsHazards": [
      "H224",
      "H319",
      "H335",
      "H341",
      "H350"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "U001"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.784
  },
  {
    "id": "glutaraldehyde",
    "canonicalName": "Glutaraldehyde (25%)",
    "cas": "111-30-8",
    "synonyms": [
      "glutaraldehyde",
      "pentanedial",
      "glutaral"
    ],
    "reactivityGroups": [
      25
    ],
    "ghsHazards": [
      "H301",
      "H314",
      "H317",
      "H330",
      "H334",
      "H410"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D002"
    ],
    "halogenated": false,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.06
  },
  {
    "id": "pyridine",
    "canonicalName": "Pyridine",
    "cas": "110-86-1",
    "synonyms": [
      "azine",
      "c5h5n"
    ],
    "reactivityGroups": [
      17
    ],
    "ghsHazards": [
      "H225",
      "H302",
      "H312",
      "H332"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "F003",
      "U196"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.982
  },
  {
    "id": "triethylamine",
    "canonicalName": "Triethylamine (TEA)",
    "cas": "121-44-8",
    "synonyms": [
      "tea",
      "triethylamine",
      "et3n",
      "n,n-diethylethanamine"
    ],
    "reactivityGroups": [
      17
    ],
    "ghsHazards": [
      "H225",
      "H302",
      "H311",
      "H314",
      "H331"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D002",
      "U404"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.726
  },
  {
    "id": "ethylenediamine",
    "canonicalName": "Ethylenediamine",
    "cas": "107-15-3",
    "synonyms": [
      "1,2-diaminoethane",
      "en",
      "ethanediamine"
    ],
    "reactivityGroups": [
      16
    ],
    "ghsHazards": [
      "H226",
      "H302",
      "H311",
      "H314",
      "H317",
      "H334"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D002"
    ],
    "halogenated": false,
    "cabinetAffinity": "BASE",
    "densityGml": 0.899
  },
  {
    "id": "toluene-diisocyanate",
    "canonicalName": "Toluene Diisocyanate (TDI)",
    "cas": "584-84-9",
    "synonyms": [
      "tdi",
      "2,4-tdi",
      "toluene-2,4-diisocyanate"
    ],
    "reactivityGroups": [
      21
    ],
    "ghsHazards": [
      "H315",
      "H317",
      "H319",
      "H330",
      "H334",
      "H335",
      "H351"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D003",
      "U223"
    ],
    "halogenated": false,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.214
  },
  {
    "id": "sodium-carbonate",
    "canonicalName": "Sodium Carbonate",
    "cas": "497-19-8",
    "synonyms": [
      "na2co3",
      "soda ash",
      "washing soda"
    ],
    "reactivityGroups": [
      7
    ],
    "ghsHazards": [
      "H319"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D002"
    ],
    "halogenated": false,
    "cabinetAffinity": "BASE",
    "densityGml": 2.54
  },
  {
    "id": "sodium-bicarbonate",
    "canonicalName": "Sodium Bicarbonate",
    "cas": "144-55-8",
    "synonyms": [
      "nahco3",
      "baking soda",
      "sodium hydrogen carbonate"
    ],
    "reactivityGroups": [
      7
    ],
    "ghsHazards": [],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [],
    "halogenated": false,
    "cabinetAffinity": "BASE",
    "densityGml": 2.2
  },
  {
    "id": "potassium-dichromate",
    "canonicalName": "Potassium Dichromate",
    "cas": "7778-50-9",
    "synonyms": [
      "k2cr2o7",
      "potassium bichromate"
    ],
    "reactivityGroups": [
      32
    ],
    "ghsHazards": [
      "H272",
      "H301",
      "H312",
      "H314",
      "H317",
      "H330",
      "H340",
      "H350",
      "H360FD"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D007"
    ],
    "halogenated": false,
    "cabinetAffinity": "OXIDIZER",
    "densityGml": 2.676
  },
  {
    "id": "sodium-hypochlorite",
    "canonicalName": "Sodium Hypochlorite (12.5%)",
    "cas": "7681-52-9",
    "synonyms": [
      "sodium hypochlorite",
      "naocl",
      "bleach",
      "household bleach"
    ],
    "reactivityGroups": [
      1
    ],
    "ghsHazards": [
      "H290",
      "H314",
      "H400"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D002"
    ],
    "halogenated": true,
    "cabinetAffinity": "OXIDIZER",
    "densityGml": 1.21
  },
  {
    "id": "sodium-hydride",
    "canonicalName": "Sodium Hydride",
    "cas": "7646-69-7",
    "synonyms": [
      "nah"
    ],
    "reactivityGroups": [
      9
    ],
    "ghsHazards": [
      "H260",
      "H314"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "WATER_REACTIVE",
    "densityGml": 1.396
  },
  {
    "id": "lithium-metal",
    "canonicalName": "Lithium Metal",
    "cas": "7439-93-2",
    "synonyms": [
      "metallic lithium",
      "lithium",
      "li metal"
    ],
    "reactivityGroups": [
      8
    ],
    "ghsHazards": [
      "H260",
      "H314"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "WATER_REACTIVE",
    "densityGml": 0.534
  },
  {
    "id": "calcium-hydride",
    "canonicalName": "Calcium Hydride",
    "cas": "7789-78-8",
    "synonyms": [
      "cah2"
    ],
    "reactivityGroups": [
      9
    ],
    "ghsHazards": [
      "H260"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "WATER_REACTIVE",
    "densityGml": 1.7
  },
  {
    "id": "n-butyllithium",
    "canonicalName": "n-Butyllithium (2.5M in Hexanes)",
    "cas": "109-72-8",
    "synonyms": [
      "n-butyllithium",
      "nbuli",
      "butyllithium",
      "buli"
    ],
    "reactivityGroups": [
      33
    ],
    "ghsHazards": [
      "H225",
      "H250",
      "H260",
      "H304",
      "H314",
      "H336",
      "H361f"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "WATER_REACTIVE",
    "densityGml": 0.693
  },
  {
    "id": "acetyl-chloride",
    "canonicalName": "Acetyl Chloride",
    "cas": "75-36-5",
    "synonyms": [
      "ethanoyl chloride",
      "ch3cocl"
    ],
    "reactivityGroups": [
      35
    ],
    "ghsHazards": [
      "H225",
      "H302",
      "H314"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D002",
      "D003",
      "U006"
    ],
    "halogenated": true,
    "cabinetAffinity": "WATER_REACTIVE",
    "densityGml": 1.104
  },
  {
    "id": "thionyl-chloride",
    "canonicalName": "Thionyl Chloride",
    "cas": "7719-09-7",
    "synonyms": [
      "socl2",
      "sulfinyl chloride"
    ],
    "reactivityGroups": [
      35
    ],
    "ghsHazards": [
      "H302",
      "H314",
      "H331"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D002",
      "D003"
    ],
    "halogenated": true,
    "cabinetAffinity": "WATER_REACTIVE",
    "densityGml": 1.638
  },
  {
    "id": "acetic-anhydride",
    "canonicalName": "Acetic Anhydride",
    "cas": "108-24-7",
    "synonyms": [
      "ethanoic anhydride",
      "ac2o"
    ],
    "reactivityGroups": [
      35
    ],
    "ghsHazards": [
      "H226",
      "H302",
      "H314",
      "H330"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D002",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "WATER_REACTIVE",
    "densityGml": 1.082
  },
  {
    "id": "phosphorus-trichloride",
    "canonicalName": "Phosphorus Trichloride",
    "cas": "7719-12-2",
    "synonyms": [
      "pcl3"
    ],
    "reactivityGroups": [
      35
    ],
    "ghsHazards": [
      "H300",
      "H314",
      "H330",
      "H373"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D002",
      "D003"
    ],
    "halogenated": true,
    "cabinetAffinity": "WATER_REACTIVE",
    "densityGml": 1.574
  },
  {
    "id": "dimethoxyethane",
    "canonicalName": "1,2-Dimethoxyethane (Glyme)",
    "cas": "110-71-4",
    "synonyms": [
      "dme",
      "glyme",
      "monoglyme",
      "1 2 dimethoxyethane"
    ],
    "reactivityGroups": [
      18
    ],
    "ghsHazards": [
      "H225",
      "H332",
      "H360FD"
    ],
    "peroxideGroup": "B",
    "maxMonthsOpened": 12,
    "inspectMonths": 6,
    "rcraCodes": [
      "D001",
      "F003"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.868
  },
  {
    "id": "diglyme",
    "canonicalName": "Diglyme",
    "cas": "111-96-6",
    "synonyms": [
      "diethylene glycol dimethyl ether",
      "bis(2-methoxyethyl) ether"
    ],
    "reactivityGroups": [
      18
    ],
    "ghsHazards": [
      "H226",
      "H360FD"
    ],
    "peroxideGroup": "B",
    "maxMonthsOpened": 12,
    "inspectMonths": 6,
    "rcraCodes": [
      "D001"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.943
  },
  {
    "id": "cyclohexene",
    "canonicalName": "Cyclohexene",
    "cas": "110-83-8",
    "synonyms": [
      "tetrahydrobenzene"
    ],
    "reactivityGroups": [
      18
    ],
    "ghsHazards": [
      "H225",
      "H302",
      "H304",
      "H311",
      "H411"
    ],
    "peroxideGroup": "B",
    "maxMonthsOpened": 12,
    "inspectMonths": 6,
    "rcraCodes": [
      "D001"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.811
  },
  {
    "id": "methyl-ethyl-ketone",
    "canonicalName": "Methyl Ethyl Ketone (MEK)",
    "cas": "78-93-3",
    "synonyms": [
      "mek",
      "2-butanone",
      "butanone"
    ],
    "reactivityGroups": [
      13
    ],
    "ghsHazards": [
      "H225",
      "H319",
      "H336"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D035",
      "F005",
      "U159"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.805
  },
  {
    "id": "methyl-isobutyl-ketone",
    "canonicalName": "Methyl Isobutyl Ketone (MIBK)",
    "cas": "108-10-1",
    "synonyms": [
      "mibk",
      "4-methyl-2-pentanone"
    ],
    "reactivityGroups": [
      13
    ],
    "ghsHazards": [
      "H225",
      "H319",
      "H332",
      "H335",
      "H351"
    ],
    "peroxideGroup": "B",
    "maxMonthsOpened": 12,
    "inspectMonths": 6,
    "rcraCodes": [
      "D001",
      "F003",
      "U161"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.801
  },
  {
    "id": "butyl-acetate",
    "canonicalName": "n-Butyl Acetate",
    "cas": "123-86-4",
    "synonyms": [
      "butyl acetate",
      "n-butyl ethanoate"
    ],
    "reactivityGroups": [
      14
    ],
    "ghsHazards": [
      "H226",
      "H336"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "F003"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.882
  },
  {
    "id": "tert-butyl-methyl-ether",
    "canonicalName": "tert-Butyl Methyl Ether (MTBE)",
    "cas": "1634-04-4",
    "synonyms": [
      "mtbe",
      "methyl tert-butyl ether"
    ],
    "reactivityGroups": [
      19
    ],
    "ghsHazards": [
      "H225",
      "H315"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.74
  },
  {
    "id": "dimethylformamide",
    "canonicalName": "N,N-Dimethylformamide (DMF)",
    "cas": "68-12-2",
    "synonyms": [
      "dmf",
      "dimethylformamide"
    ],
    "reactivityGroups": [
      39
    ],
    "ghsHazards": [
      "H226",
      "H312",
      "H319",
      "H332",
      "H360D"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.944
  },
  {
    "id": "dimethyl-sulfoxide",
    "canonicalName": "Dimethyl Sulfoxide (DMSO)",
    "cas": "67-68-5",
    "synonyms": [
      "dmso",
      "methyl sulfoxide"
    ],
    "reactivityGroups": [
      39
    ],
    "ghsHazards": [
      "H227"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [],
    "halogenated": false,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.1
  },
  {
    "id": "styrene",
    "canonicalName": "Styrene",
    "cas": "100-42-5",
    "synonyms": [
      "vinylbenzene",
      "phenylethylene"
    ],
    "reactivityGroups": [
      38
    ],
    "ghsHazards": [
      "H226",
      "H315",
      "H319",
      "H332",
      "H361d",
      "H372"
    ],
    "peroxideGroup": "C",
    "maxMonthsOpened": 12,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.909
  },
  {
    "id": "methyl-methacrylate",
    "canonicalName": "Methyl Methacrylate (MMA)",
    "cas": "80-62-6",
    "synonyms": [
      "mma",
      "methyl 2-methylpropenoate"
    ],
    "reactivityGroups": [
      38
    ],
    "ghsHazards": [
      "H225",
      "H315",
      "H317",
      "H335"
    ],
    "peroxideGroup": "C",
    "maxMonthsOpened": 12,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003",
      "U162"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.94
  },
  {
    "id": "acrylonitrile",
    "canonicalName": "Acrylonitrile",
    "cas": "107-13-1",
    "synonyms": [
      "vinyl cyanide",
      "2-propenenitrile"
    ],
    "reactivityGroups": [
      22,
      38
    ],
    "ghsHazards": [
      "H225",
      "H301",
      "H311",
      "H315",
      "H317",
      "H318",
      "H331",
      "H335",
      "H350"
    ],
    "peroxideGroup": "C",
    "maxMonthsOpened": 12,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003",
      "U009"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.806
  },
  {
    "id": "vinyl-acetate",
    "canonicalName": "Vinyl Acetate",
    "cas": "108-05-4",
    "synonyms": [
      "ethenyl ethanoate"
    ],
    "reactivityGroups": [
      14,
      38
    ],
    "ghsHazards": [
      "H225",
      "H332",
      "H335",
      "H351"
    ],
    "peroxideGroup": "C",
    "maxMonthsOpened": 12,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.934
  },
  {
    "id": "benzoyl-peroxide",
    "canonicalName": "Benzoyl Peroxide",
    "cas": "94-36-0",
    "synonyms": [
      "dibenzoyl peroxide",
      "bpo"
    ],
    "reactivityGroups": [
      20
    ],
    "ghsHazards": [
      "H241",
      "H317",
      "H319"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "PEROXIDE",
    "densityGml": 1.334
  },
  {
    "id": "tert-butyl-hydroperoxide",
    "canonicalName": "tert-Butyl Hydroperoxide (TBHP)",
    "cas": "75-91-2",
    "synonyms": [
      "tbhp",
      "t-butyl hydroperoxide"
    ],
    "reactivityGroups": [
      20
    ],
    "ghsHazards": [
      "H226",
      "H242",
      "H302",
      "H311",
      "H314",
      "H317",
      "H331",
      "H341"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "PEROXIDE",
    "densityGml": 0.896
  },
  {
    "id": "picric-acid",
    "canonicalName": "Picric Acid (2,4,6-Trinitrophenol)",
    "cas": "88-89-1",
    "synonyms": [
      "picric acid",
      "2,4,6-trinitrophenol",
      "trinitrophenol"
    ],
    "reactivityGroups": [
      5,
      28,
      29
    ],
    "ghsHazards": [
      "H201",
      "H301",
      "H311",
      "H331"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.763
  },
  {
    "id": "nitromethane",
    "canonicalName": "Nitromethane",
    "cas": "75-52-5",
    "synonyms": [
      "ch3no2",
      "nitrocarbol"
    ],
    "reactivityGroups": [
      29
    ],
    "ghsHazards": [
      "H226",
      "H302",
      "H332",
      "H351"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 1.137
  },
  {
    "id": "potassium-chlorate",
    "canonicalName": "Potassium Chlorate",
    "cas": "3811-04-9",
    "synonyms": [
      "kclo3"
    ],
    "reactivityGroups": [
      30
    ],
    "ghsHazards": [
      "H271",
      "H302",
      "H332",
      "H411"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "OXIDIZER",
    "densityGml": 2.32
  },
  {
    "id": "formic-acid",
    "canonicalName": "Formic Acid (88%)",
    "cas": "64-18-6",
    "synonyms": [
      "formic acid",
      "methanoic acid",
      "hcooh"
    ],
    "reactivityGroups": [
      5
    ],
    "ghsHazards": [
      "H226",
      "H302",
      "H314",
      "H331"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D002",
      "U123"
    ],
    "halogenated": false,
    "cabinetAffinity": "ACID",
    "densityGml": 1.22
  },
  {
    "id": "hydrofluoric-acid",
    "canonicalName": "Hydrofluoric Acid (48%)",
    "cas": "7664-39-3",
    "synonyms": [
      "hydrofluoric acid",
      "hf",
      "aqueous hf"
    ],
    "reactivityGroups": [
      3
    ],
    "ghsHazards": [
      "H300",
      "H310",
      "H314",
      "H330"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D002",
      "U134"
    ],
    "halogenated": false,
    "cabinetAffinity": "ACID",
    "densityGml": 1.15
  },
  {
    "id": "oxalic-acid",
    "canonicalName": "Oxalic Acid",
    "cas": "144-62-7",
    "synonyms": [
      "ethanedioic acid",
      "c2h2o4"
    ],
    "reactivityGroups": [
      5,
      34
    ],
    "ghsHazards": [
      "H302",
      "H312",
      "H318"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D002"
    ],
    "halogenated": false,
    "cabinetAffinity": "ACID",
    "densityGml": 1.9
  },
  {
    "id": "potassium-nitrate",
    "canonicalName": "Potassium Nitrate",
    "cas": "7757-79-1",
    "synonyms": [
      "kno3",
      "saltpeter"
    ],
    "reactivityGroups": [
      2
    ],
    "ghsHazards": [
      "H272"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001"
    ],
    "halogenated": false,
    "cabinetAffinity": "OXIDIZER",
    "densityGml": 2.11
  },
  {
    "id": "sodium-thiosulfate",
    "canonicalName": "Sodium Thiosulfate",
    "cas": "7772-98-7",
    "synonyms": [
      "na2s2o3",
      "sodium hyposulfite"
    ],
    "reactivityGroups": [
      34
    ],
    "ghsHazards": [],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [],
    "halogenated": false,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.667
  },
  {
    "id": "2-mercaptoethanol",
    "canonicalName": "2-Mercaptoethanol (BME)",
    "cas": "60-24-2",
    "synonyms": [
      "bme",
      "beta-mercaptoethanol",
      "2-mercaptoethanol"
    ],
    "reactivityGroups": [
      27
    ],
    "ghsHazards": [
      "H301",
      "H310",
      "H315",
      "H317",
      "H318",
      "H331",
      "H373",
      "H410"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.114
  },
  {
    "id": "epichlorohydrin",
    "canonicalName": "Epichlorohydrin",
    "cas": "106-89-8",
    "synonyms": [
      "chloromethyloxirane",
      "1-chloro-2,3-epoxypropane"
    ],
    "reactivityGroups": [
      26
    ],
    "ghsHazards": [
      "H226",
      "H301",
      "H311",
      "H314",
      "H317",
      "H331",
      "H350"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "U041"
    ],
    "halogenated": true,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 1.181
  },
  {
    "id": "aniline",
    "canonicalName": "Aniline",
    "cas": "62-53-3",
    "synonyms": [
      "aminobenzene",
      "phenylamine"
    ],
    "reactivityGroups": [
      17
    ],
    "ghsHazards": [
      "H301",
      "H311",
      "H317",
      "H318",
      "H331",
      "H341",
      "H351",
      "H372",
      "H400"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "U012"
    ],
    "halogenated": false,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.022
  },
  {
    "id": "butylated-hydroxytoluene",
    "canonicalName": "Butylated Hydroxytoluene (BHT)",
    "cas": "128-37-0",
    "synonyms": [
      "bht",
      "2,6-di-tert-butyl-4-methylphenol"
    ],
    "reactivityGroups": [
      40
    ],
    "ghsHazards": [
      "H410"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [],
    "halogenated": false,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.048
  },
  {
    "id": "deionized-water",
    "canonicalName": "Deionized Water",
    "cas": "7732-18-5",
    "synonyms": [
      "water",
      "di water",
      "distilled water",
      "h2o",
      "milli-q water"
    ],
    "reactivityGroups": [
      41
    ],
    "ghsHazards": [],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [],
    "halogenated": false,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1
  },
  {
    "id": "1-butanol",
    "canonicalName": "1-Butanol",
    "cas": "71-36-3",
    "synonyms": [
      "n-butanol",
      "butan-1-ol",
      "butyl alcohol"
    ],
    "reactivityGroups": [
      15
    ],
    "ghsHazards": [
      "H226",
      "H302",
      "H315",
      "H318",
      "H335",
      "H336"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "F003",
      "U031"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.81
  },
  {
    "id": "ethylene-glycol",
    "canonicalName": "Ethylene Glycol",
    "cas": "107-21-1",
    "synonyms": [
      "1,2-ethanediol",
      "monoethylene glycol"
    ],
    "reactivityGroups": [
      15
    ],
    "ghsHazards": [
      "H302",
      "H373"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [],
    "halogenated": false,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.113
  },
  {
    "id": "cyclohexane",
    "canonicalName": "Cyclohexane",
    "cas": "110-82-7",
    "synonyms": [
      "hexahydrobenzene",
      "c6h12"
    ],
    "reactivityGroups": [
      36
    ],
    "ghsHazards": [
      "H225",
      "H304",
      "H315",
      "H336",
      "H410"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "F003",
      "U056"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.779
  },
  {
    "id": "1-2-dichloroethane",
    "canonicalName": "1,2-Dichloroethane",
    "cas": "107-06-2",
    "synonyms": [
      "dce",
      "ethylene dichloride",
      "1 2 dichloroethane"
    ],
    "reactivityGroups": [
      12
    ],
    "ghsHazards": [
      "H225",
      "H302",
      "H315",
      "H319",
      "H335",
      "H350"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D028",
      "F002",
      "U077"
    ],
    "halogenated": true,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 1.253
  },
  {
    "id": "chlorobenzene",
    "canonicalName": "Chlorobenzene",
    "cas": "108-90-7",
    "synonyms": [
      "monochlorobenzene",
      "phenyl chloride"
    ],
    "reactivityGroups": [
      12
    ],
    "ghsHazards": [
      "H226",
      "H332",
      "H411"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D021",
      "F002",
      "U037"
    ],
    "halogenated": true,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 1.106
  },
  {
    "id": "diethylamine",
    "canonicalName": "Diethylamine",
    "cas": "109-89-7",
    "synonyms": [
      "n-ethylethanamine",
      "et2nh"
    ],
    "reactivityGroups": [
      16
    ],
    "ghsHazards": [
      "H225",
      "H302",
      "H311",
      "H314",
      "H332"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D002"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.707
  },
  {
    "id": "ethanolamine",
    "canonicalName": "Ethanolamine",
    "cas": "141-43-5",
    "synonyms": [
      "2-aminoethanol",
      "monoethanolamine",
      "mea"
    ],
    "reactivityGroups": [
      15,
      16
    ],
    "ghsHazards": [
      "H302",
      "H312",
      "H314",
      "H332"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D002"
    ],
    "halogenated": false,
    "cabinetAffinity": "BASE",
    "densityGml": 1.012
  },
  {
    "id": "sodium-nitrate",
    "canonicalName": "Sodium Nitrate",
    "cas": "7631-99-4",
    "synonyms": [
      "nano3",
      "chile saltpeter"
    ],
    "reactivityGroups": [
      2
    ],
    "ghsHazards": [
      "H272",
      "H319"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001"
    ],
    "halogenated": false,
    "cabinetAffinity": "OXIDIZER",
    "densityGml": 2.257
  },
  {
    "id": "ammonium-persulfate",
    "canonicalName": "Ammonium Persulfate",
    "cas": "7727-54-0",
    "synonyms": [
      "aps",
      "ammonium peroxydisulfate"
    ],
    "reactivityGroups": [
      1
    ],
    "ghsHazards": [
      "H272",
      "H302",
      "H315",
      "H317",
      "H319",
      "H334",
      "H335"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001"
    ],
    "halogenated": false,
    "cabinetAffinity": "OXIDIZER",
    "densityGml": 1.98
  },
  {
    "id": "hydroquinone",
    "canonicalName": "Hydroquinone",
    "cas": "123-31-9",
    "synonyms": [
      "1,4-benzenediol",
      "quinol"
    ],
    "reactivityGroups": [
      28,
      34,
      40
    ],
    "ghsHazards": [
      "H302",
      "H317",
      "H318",
      "H341",
      "H351",
      "H400"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [],
    "halogenated": false,
    "cabinetAffinity": "GENERAL",
    "densityGml": 1.32
  },
  {
    "id": "zinc-powder",
    "canonicalName": "Zinc Powder",
    "cas": "7440-66-6",
    "synonyms": [
      "zinc dust",
      "metallic zinc powder",
      "zn dust"
    ],
    "reactivityGroups": [
      8
    ],
    "ghsHazards": [
      "H250",
      "H260",
      "H410"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "WATER_REACTIVE",
    "densityGml": 7.14
  },
  {
    "id": "cumene",
    "canonicalName": "Cumene (Isopropylbenzene)",
    "cas": "98-82-8",
    "synonyms": [
      "cumene",
      "isopropylbenzene"
    ],
    "reactivityGroups": [
      18,
      37
    ],
    "ghsHazards": [
      "H226",
      "H304",
      "H335",
      "H350",
      "H411"
    ],
    "peroxideGroup": "B",
    "maxMonthsOpened": 12,
    "inspectMonths": 6,
    "rcraCodes": [
      "D001",
      "U055"
    ],
    "halogenated": false,
    "cabinetAffinity": "FLAMMABLE",
    "densityGml": 0.862
  },
  {
    "id": "calcium-metal",
    "canonicalName": "Calcium Metal",
    "cas": "7440-70-2",
    "synonyms": [
      "metallic calcium",
      "calcium granules",
      "ca metal"
    ],
    "reactivityGroups": [
      8
    ],
    "ghsHazards": [
      "H261"
    ],
    "peroxideGroup": null,
    "maxMonthsOpened": null,
    "inspectMonths": null,
    "rcraCodes": [
      "D001",
      "D003"
    ],
    "halogenated": false,
    "cabinetAffinity": "WATER_REACTIVE",
    "densityGml": 1.54
  }
];

export const WASTE_STREAMS_DATA = {
  "version": "1.0.0",
  "source": "U.S. EPA RCRA 40 CFR Part 261 Subparts C & D (Characteristic D001-D003 & Listed F002-F003 Solvent Streams)",
  "mixedSurchargeUsd": 1200,
  "compliantSplitSurchargeUsd": 0,
  "streamDefinitions": [
    {
      "streamId": "F002_HALOGENATED",
      "label": "Carboy A — Halogenated Organic Solvents (F002)",
      "rcraCodes": [
        "F002"
      ],
      "allowStandardCarboy": true,
      "description": "Chlorinated/brominated spent solvents (chloroform, dichloromethane, carbon tetrachloride, trichloroethylene). Must remain segregated from F003 non-halogenated organics, strong bases, and oxidizers."
    },
    {
      "streamId": "F003_NON_HALOGENATED",
      "label": "Carboy B — Non-Halogenated Flammable Solvents (F003 / D001)",
      "rcraCodes": [
        "F003",
        "D001"
      ],
      "allowStandardCarboy": true,
      "description": "Non-halogenated ignitable solvents (acetone, methanol, ethanol, ethyl acetate, hexane, toluene, acetonitrile). Mixing trace F002 into F003 triggers a $1,200 mixed-halogenated rejection surcharge."
    },
    {
      "streamId": "D002_ACID_AQUEOUS",
      "label": "Carboy C — Corrosive Inorganic/Organic Acids (D002 Acid)",
      "rcraCodes": [
        "D002"
      ],
      "allowStandardCarboy": true,
      "description": "Aqueous corrosive mineral/organic acids (pH <= 2). Must remain segregated from D002 alkaline bases, oxidizers, cyanides, and sulfides."
    },
    {
      "streamId": "D002_BASE_AQUEOUS",
      "label": "Carboy D — Corrosive Alkaline Caustics (D002 Base)",
      "rcraCodes": [
        "D002"
      ],
      "allowStandardCarboy": true,
      "description": "Aqueous corrosive caustics and carbonates (pH >= 12.5). Must remain segregated from acids and halogenated organics."
    },
    {
      "streamId": "D001_OXIDIZER",
      "label": "Lab-Pack Oxidizer Stream (D001 / D002 Oxidizing)",
      "rcraCodes": [
        "D001",
        "D002"
      ],
      "allowStandardCarboy": false,
      "description": "Strong oxidizers and oxidizing acids (nitric acid, perchloric acid, H2O2 30%, permanganates, chromates). Must never enter organic solvent carboys."
    },
    {
      "streamId": "D003_REACTIVE_LAB_PACK",
      "label": "Isolated Reactive / Peroxide / Cyanide Lab-Pack (D003)",
      "rcraCodes": [
        "D003"
      ],
      "allowStandardCarboy": false,
      "description": "Water-reactives, cyanides, sulfides, azides, pyrophorics, and expired or unstabilized peroxides. Requires isolated EHS lab-pack stabilization."
    },
    {
      "streamId": "QUARANTINE_UNKNOWN_LAB_PACK",
      "label": "Fail-Closed Unknown Chemical Quarantine Lab-Pack",
      "rcraCodes": [],
      "allowStandardCarboy": false,
      "description": "Unidentified, mixed-label, or unverified-age peroxide chemicals held fail-closed for EHS characterization before hauler acceptance."
    }
  ],
  "incompatibilityRules": [
    {
      "code": "MIXED_HALOGENATED_F002_AND_NON_HALOGENATED_F003",
      "streams": [
        "F002_HALOGENATED",
        "F003_NON_HALOGENATED"
      ],
      "surchargeUsd": 1200,
      "severity": "CRITICAL",
      "explanation": "Mixing listed F002 halogenated solvents with F003 non-halogenated solvents contaminates the entire fuel-blending stream, triggering a $1,200 mixed-solvent rejection surcharge."
    },
    {
      "code": "OXIDIZER_MIXED_WITH_ORGANIC_SOLVENTS",
      "streams": [
        "D001_OXIDIZER",
        "F003_NON_HALOGENATED"
      ],
      "surchargeUsd": 1200,
      "severity": "CRITICAL",
      "explanation": "Mixing D001 oxidizers or oxidizing acids with flammable organic solvents risks spontaneous carboy fire or explosion."
    },
    {
      "code": "OXIDIZER_MIXED_WITH_HALOGENATED_SOLVENTS",
      "streams": [
        "D001_OXIDIZER",
        "F002_HALOGENATED"
      ],
      "surchargeUsd": 1200,
      "severity": "CRITICAL",
      "explanation": "Mixing strong oxidizers with halogenated solvents liberates toxic phosgene/chlorine gas and heat."
    },
    {
      "code": "CORROSIVE_ACID_MIXED_WITH_BASE",
      "streams": [
        "D002_ACID_AQUEOUS",
        "D002_BASE_AQUEOUS"
      ],
      "surchargeUsd": 1200,
      "severity": "CRITICAL",
      "explanation": "Combining D002 acids with D002 bases generates violent exothermic heat and gas evolution inside sealed carboys."
    },
    {
      "code": "ACID_MIXED_WITH_ORGANIC_SOLVENTS",
      "streams": [
        "D002_ACID_AQUEOUS",
        "F003_NON_HALOGENATED"
      ],
      "surchargeUsd": 1200,
      "severity": "CRITICAL",
      "explanation": "Strong acids mixed with flammable solvents cause exothermic reactions, polymerization, and vapor ignition."
    },
    {
      "code": "BASE_MIXED_WITH_HALOGENATED_SOLVENTS",
      "streams": [
        "D002_BASE_AQUEOUS",
        "F002_HALOGENATED"
      ],
      "surchargeUsd": 1200,
      "severity": "CRITICAL",
      "explanation": "Strong bases react exothermically with halogenated solvents (chloroform/DCM) to generate toxic gases and carbene heat."
    },
    {
      "code": "REACTIVE_D003_CONTAMINATION",
      "streams": [
        "D003_REACTIVE_LAB_PACK",
        "*"
      ],
      "surchargeUsd": 1200,
      "severity": "CRITICAL",
      "explanation": "RCRA D003 reactives (cyanides, sulfides, alkali metals, hydrides, azides, expired peroxides) cannot be commingled in any standard carboy."
    },
    {
      "code": "UNKNOWN_OR_UNSTABLE_WASTE_QUARANTINE",
      "streams": [
        "QUARANTINE_UNKNOWN_LAB_PACK",
        "*"
      ],
      "surchargeUsd": 1200,
      "severity": "CRITICAL",
      "explanation": "Unidentified or unverified-age peroxide reagents fail closed into Quarantine Lab-Pack until EHS testing is completed."
    }
  ]
};
