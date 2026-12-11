#!/usr/bin/env node
/**
 * Deterministic 1,800-URL Semantic SEO Plan Builder for VacuumBagMatch.com
 * - Exact counts: 300 transactional + 1,500 informational = 1,800 URLs
 * - Strict image rule: ONLY 20 selected transactional articles (2 per cluster) have requiresImage: true
 * - Remaining 280 transactional + 1,500 informational have requiresImage: false & uniqueVisualBrief: null
 * - Zero duplicate slugs, primaryKeywords, titles, metaDescriptions, zero SERP overlap, 0 orphan pages
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "data");
const PLAN_PATH = path.join(DATA_DIR, "seo-plan.json");
fs.mkdirSync(DATA_DIR, { recursive: true });

// 20 Flagship Transactional Items (2 per cluster) with uniqueVisualBrief -> requiresImage: true
const FLAGSHIP_IMAGE_ITEMS = [
  // Cluster 1: miele-vacuum-bags
  {
    cluster: "miele-vacuum-bags",
    slug: "miele-gn-oem-vs-compatible-vacuum-bags-review",
    primaryKeyword: "miele gn oem vs compatible vacuum bags",
    title: "Miele GN OEM vs Compatible Bags: Collar Fit & Cost Review",
    metaDescription:
      "Compare genuine Miele GN AirClean 3D blue-collar bags against 5-layer HEPA compatibles on seal accuracy, dust retention, and true cost per bag.",
    amazonProductFocus: "Miele GN AirClean 3D 10123210 vs 5-Layer Synthetic Multipacks",
    uniqueVisualBrief:
      "Sleek full-size dark-blue canister vacuum beside an open box of crisp white synthetic 3D vacuum bags with blue plastic self-sealing collars on pale oak flooring",
    secondaryKeywords: ["miele gn 10123210", "blue collar miele bags", "hyclean 3d efficiency cost per bag", "miele complete c3 bag packs"],
  },
  {
    cluster: "miele-vacuum-bags",
    slug: "best-miele-fjm-replacement-bags-compact-c1-c2",
    primaryKeyword: "best miele fjm replacement bags compact c1 c2",
    title: "Best Miele FJM Replacement Bags for Compact C1 & C2",
    metaDescription:
      "Top OEM and 5-layer HEPA red-collar Miele FJM replacement bags for Compact C1, Compact C2, S4000, and S6000 canisters ranked by cost per bag.",
    amazonProductFocus: "Miele Type FJM Red-Collar 10123220 OEM & Compatible Packs",
    uniqueVisualBrief:
      "Compact burgundy canister vacuum on a clean Scandinavian sideboard beside neatly stacked red-collar HEPA replacement bags with self-sealing tabs",
    secondaryKeywords: ["miele fjm red collar bags", "compact c1 replacement bags", "miele s4000 fjm multipack", "fjm 3.5l vacuum bags"],
  },
  // Cluster 2: kenmore-canister-upright-bags
  {
    cluster: "kenmore-canister-upright-bags",
    slug: "kenmore-type-q-53292-oem-vs-hepa-cloth-bags",
    primaryKeyword: "kenmore type q 53292 oem vs hepa cloth bags",
    title: "Kenmore Type Q 53292 OEM vs HEPA Cloth Bags Compared",
    metaDescription:
      "Side-by-side comparison of genuine Kenmore 53292 Type Q HEPA cloth bags and verified aftermarket packs for 200, 400, 600, and 800 Series canisters.",
    amazonProductFocus: "Kenmore Type Q / C 53292 HEPA Cloth Canister Multipacks",
    uniqueVisualBrief:
      "Modern metallic canister vacuum resting on warm hardwood beside folded white HEPA cloth vacuum bags with precision cardboard rubber-gasket collars",
    secondaryKeywords: ["kenmore 53292 hepa cloth", "kenmore 600 series bags", "type q vs type c 5055", "kenmore canister bag cost per bag"],
  },
  {
    cluster: "kenmore-canister-upright-bags",
    slug: "best-kenmore-type-o-upright-vacuum-bags-multipack",
    primaryKeyword: "best kenmore type o upright vacuum bags multipack",
    title: "Best Kenmore Type O Upright Vacuum Bags (53294 Packs)",
    metaDescription:
      "Compare genuine Kenmore Type O 53294 and 5-layer HEPA upright bag multipacks for BU1017, BU1018, 31140, and 31150 vacuums by price per bag.",
    amazonProductFocus: "Kenmore Type O 53294 / 50690 Upright HEPA Multipacks",
    uniqueVisualBrief:
      "Bagged upright vacuum cleaner with its front compartment open showing a clean white synthetic HEPA bag seated firmly in the rigid plastic collar bracket",
    secondaryKeywords: ["kenmore 53294 type o", "kenmore bu1017 bags", "kenmore 31150 hepa bags", "upright type o multipack"],
  },
  // Cluster 3: sebo-riccar-simplicity-bags
  {
    cluster: "sebo-riccar-simplicity-bags",
    slug: "sebo-felix-dart-7029er-ultra-bag-replacements",
    primaryKeyword: "sebo felix dart 7029er ultra bag replacements",
    title: "Sebo Felix & Dart 7029ER Ultra-Bag Replacements Review",
    metaDescription:
      "Evaluate genuine Sebo 7029ER 8-pack Filterbox bags, Service Boxes, and compatible microfleece options for Sebo Felix 1 and Dart uprights.",
    amazonProductFocus: "Sebo 7029ER Genuine Filterbox 8-Pack & Microfleece Packs",
    uniqueVisualBrief:
      "Articulated modern white-and-charcoal upright vacuum standing beside electrostatic fleece vacuum bags featuring snap-on green hygiene caps on a sunlit carpet",
    secondaryKeywords: ["sebo 7029er 8 pack", "sebo felix service box 7095er", "sebo dart replacement bags", "sebo green cap ultra bag"],
  },
  {
    cluster: "sebo-riccar-simplicity-bags",
    slug: "sebo-airbelt-k3-e3-oem-vs-compatible-bags",
    primaryKeyword: "sebo airbelt k3 e3 oem vs compatible bags",
    title: "Sebo Airbelt K3 & E3 Bags: OEM vs Compatible Tested",
    metaDescription:
      "Compare genuine Sebo 6629AM (Airbelt K) and 8300ER (Airbelt E) Ultra-Bags against synthetic compatibles on sealing collar fit and annual cost.",
    amazonProductFocus: "Sebo Airbelt K 6629AM & Airbelt E 8300ER 8-Pack Boxes",
    uniqueVisualBrief:
      "German textile-bumper canister vacuum parked on limestone tile next to neatly arranged electrostatic microfiber vacuum filter bags with color-coded collars",
    secondaryKeywords: ["sebo 6629am airbelt k3", "sebo 8300er airbelt e3", "sebo canister bag cost", "sebo genuine filterbox"],
  },
  // Cluster 4: oreck-commercial-upright-bags
  {
    cluster: "oreck-commercial-upright-bags",
    slug: "oreck-type-cc-hepa-odor-fighting-bags-comparison",
    primaryKeyword: "oreck type cc hepa odor fighting bags comparison",
    title: "Oreck Type CC HEPA Odor-Fighting Bags: CCPK8OH Review",
    metaDescription:
      "Compare genuine Oreck CCPK8OH charcoal HEPA bags against 16-pack compatible Type CC refills for Oreck XL, XL21, and Elevate uprights.",
    amazonProductFocus: "Oreck Type CC CCPK8OH HEPA Charcoal 8-Pack & 16-Pack",
    uniqueVisualBrief:
      "Lightweight residential upright vacuum cleaner next to pleated charcoal-lined HEPA dust bags displaying a blue automatic Saniseal docking collar",
    secondaryKeywords: ["oreck ccpk8oh 8 pack", "oreck type cc saniseal", "oreck elevate hepa bags", "oreck pet odor vacuum bags"],
  },
  {
    cluster: "oreck-commercial-upright-bags",
    slug: "best-oreck-commercial-xl2100rhs-bulk-bag-packs",
    primaryKeyword: "best oreck commercial xl2100rhs bulk bag packs",
    title: "Best Oreck Commercial XL2100RHS Bulk Bag Packs (25-Pack)",
    metaDescription:
      "Break down cost per bag on Oreck Commercial PK800025 25-pack cases vs HEPA Type CC upgrades for XL2100RHS, U2000R, and hospitality fleets.",
    amazonProductFocus: "Oreck Commercial XL2100RHS PK800025 25-Pack & HEPA Packs",
    uniqueVisualBrief:
      "Commercial blue-and-gray lightweight upright vacuum in a bright modern hotel hallway beside a tidy stack of commercial bulk replacement vacuum bags",
    secondaryKeywords: ["oreck xl2100rhs bags", "pk800025 25 pack cost", "oreck commercial type cc", "hospitality vacuum bag bulk"],
  },
  // Cluster 5: hoover-eureka-bissell-bags
  {
    cluster: "hoover-eureka-bissell-bags",
    slug: "hoover-type-y-z-hepa-replacement-bags-review",
    primaryKeyword: "hoover type y z hepa replacement bags review",
    title: "Hoover Type Y & Z HEPA Bags (AH10040) Value Review",
    metaDescription:
      "Compare genuine Hoover AH10040 AllergenBlock HEPA bags and 10-pack synthetic alternatives for WindTunnel T-Series, Tempo, and upright models.",
    amazonProductFocus: "Hoover Type Y / Z AH10040 HEPA Multipacks",
    uniqueVisualBrief:
      "Domestic upright vacuum on neutral low-pile living room carpet with fresh pleated HEPA replacement bags and notched cardboard collars laid out neatly",
    secondaryKeywords: ["hoover ah10040 hepa bags", "hoover windtunnel uh30300 bags", "type y vs type z hoover", "hoover upright hepa multipack"],
  },
  {
    cluster: "hoover-eureka-bissell-bags",
    slug: "bissell-zing-2154a-replacement-bags-oem-vs-generic",
    primaryKeyword: "bissell zing 2154a replacement bags oem vs generic",
    title: "Bissell Zing 2154A Bags: OEM 2138425 vs HEPA Fleece",
    metaDescription:
      "Compare genuine Bissell 2138425 paper bags against 5-layer HEPA fleece 12-packs for Zing 2154A, 4122, and 1668 compact bagged canisters.",
    amazonProductFocus: "Bissell Zing 2154A / 2138425 Synthetic Fleece 12-Packs",
    uniqueVisualBrief:
      "Compact bright-accented bagged canister vacuum on a clean apartment hardwood floor beside synthetic fleece dust bags with rubber ring collar seals",
    secondaryKeywords: ["bissell 2138425 bags", "bissell zing 4122 hepa bags", "zing 2154a vs 2156a", "compact canister fleece bags"],
  },
  // Cluster 6: kirby-rainbow-filterqueen-classic
  {
    cluster: "kirby-rainbow-filterqueen-classic",
    slug: "kirby-avalir-sentria-f-style-micron-magic-bags",
    primaryKeyword: "kirby avalir sentria f style micron magic bags",
    title: "Kirby Avalir & Sentria F-Style Micron Magic Bags Review",
    metaDescription:
      "Compare genuine Kirby 204814 Micron Magic HEPA cloth 6-packs and 12-packs against compatible F-Style collars for Avalir 2, Sentria, and G-Series.",
    amazonProductFocus: "Kirby Micron Magic HEPA 204814 F-Style Universal Packs",
    uniqueVisualBrief:
      "Classic polished cast-aluminum upright vacuum beside thick pleated white HEPA cloth replacement bags showing rigid dual-tab locking collars on a workbench",
    secondaryKeywords: ["kirby 204814 6 pack", "kirby avalir 2 hepa bags", "kirby f style vs twist collar", "micron magic hepa cost per bag"],
  },
  {
    cluster: "kirby-rainbow-filterqueen-classic",
    slug: "electrolux-aerus-style-c-4-ply-self-sealing-bags",
    primaryKeyword: "electrolux aerus style c 4 ply self sealing bags",
    title: "Electrolux & Aerus Style C 4-Ply Self-Sealing Bags Guide",
    metaDescription:
      "Review genuine Aerus Style C 4-ply bags and 24-pack HEPA cloth alternatives for Classic, Legacy, Lux 2100–6500, and vintage metal canisters.",
    amazonProductFocus: "Electrolux / Aerus Style C 4-Ply Self-Sealing 12 & 24 Packs",
    uniqueVisualBrief:
      "Vintage brushed-steel sled canister vacuum in a sunlit home study beside neatly folded 4-ply self-sealing flap vacuum bags",
    secondaryKeywords: ["aerus style c bags", "electrolux style c 24 pack", "lux 6500 replacement bags", "4 ply self sealing style c"],
  },
  // Cluster 7: robot-vacuum-self-empty-bags
  {
    cluster: "robot-vacuum-self-empty-bags",
    slug: "roomba-clean-base-i7-j7-s9-oem-vs-bulk-bags",
    primaryKeyword: "roomba clean base i7 j7 s9 oem vs bulk bags",
    title: "Roomba Clean Base i7+, j7+ & s9+ Bags: OEM vs Bulk",
    metaDescription:
      "Compare genuine iRobot 4640235 AllergenLock 3-packs against 12-pack and 16-pack Clean Base bags on slide-card seal tolerances and cost per bag.",
    amazonProductFocus: "iRobot Roomba Clean Base 4640235 & 16-Pack Bulk Refills",
    uniqueVisualBrief:
      "Matte-black robot vacuum self-emptying dock tower with its top lid open revealing a fresh white dust bag and grey sliding plastic collar card in a modern living room",
    secondaryKeywords: ["irobot 4640235 bags", "roomba j7+ replacement bags", "clean base sensor compatible bags", "roomba s9+ bulk bags"],
  },
  {
    cluster: "robot-vacuum-self-empty-bags",
    slug: "roborock-q-revo-s8-maxv-ultra-dust-bags-review",
    primaryKeyword: "roborock q revo s8 maxv ultra dust bags review",
    title: "Roborock Q Revo & S8 MaxV Ultra Dust Bags Review",
    metaDescription:
      "Compare genuine Roborock E12 2.7L dust bags against verified 14-pack compatible refills for Q Revo, Q Revo S, S8 Pro Ultra, and S8 MaxV Ultra docks.",
    amazonProductFocus: "Roborock Q Revo / S8 MaxV Ultra E12 Dust Bag Multipacks",
    uniqueVisualBrief:
      "Minimalist white multifunction robot vacuum wash-and-empty station against a kitchen island beside sealed multi-layer white synthetic dock dust bags",
    secondaryKeywords: ["roborock q revo dust bags", "s8 maxv ultra replacement bags", "roborock e12 2.7l bags", "roborock dock cost per bag"],
  },
  // Cluster 8: shop-vac-wet-dry-dust-bags
  {
    cluster: "shop-vac-wet-dry-dust-bags",
    slug: "shop-vac-10-14-gallon-type-f-i-fine-dust-bags",
    primaryKeyword: "shop vac 10 14 gallon type f i fine dust bags",
    title: "Shop-Vac 10–14 Gal Type F & I Drywall Dust Bags Review",
    metaDescription:
      "Compare genuine Shop-Vac 90672 Type I yellow fine-dust bags against 10-pack tear-resistant drywall fleece bags for 10 to 14 gallon drums.",
    amazonProductFocus: "Shop-Vac Type F / I 90662 / 90672 Fine Dust 10-Packs",
    uniqueVisualBrief:
      "Workshop wet-dry drum vacuum beside a heavy-duty high-efficiency drywall dust collection bag with thick rubberized side-inlet collar on a tidy plywood garage floor",
    secondaryKeywords: ["shop vac 90672 type i", "shop vac 90662 type f", "12 gallon drywall vacuum bags", "shop vac fine dust fleece"],
  },
  {
    cluster: "shop-vac-wet-dry-dust-bags",
    slug: "ridgid-12-16-gallon-vf3502-high-efficiency-bags",
    primaryKeyword: "ridgid 12 16 gallon vf3502 high efficiency bags",
    title: "Ridgid 12–16 Gal VF3502 Size A Dust Bags Comparison",
    metaDescription:
      "Compare genuine Ridgid VF3502 Size A 2-packs against 10-pack fine-dust bags for WD1270, WD1450, HD1400, and WD1680 workshop vacuums.",
    amazonProductFocus: "Ridgid VF3502 Size A 12–16 Gallon High-Efficiency Multipacks",
    uniqueVisualBrief:
      "Clean woodworking shop with an orange-and-black 16-gallon drum vacuum parked beside stacked high-efficiency white sawdust collector bags",
    secondaryKeywords: ["ridgid vf3502 size a", "ridgid wd1450 dust bags", "ridgid 16 gallon fine dust bags", "vf3502 10 pack value"],
  },
  // Cluster 9: commercial-backpack-janitorial-bags
  {
    cluster: "commercial-backpack-janitorial-bags",
    slug: "numatic-henry-hepaflo-nvm-1ch-bags-multipack-review",
    primaryKeyword: "numatic henry hepaflo nvm 1ch bags multipack review",
    title: "Numatic Henry HepaFlo NVM-1CH (604015) Multipack Review",
    metaDescription:
      "Compare genuine Numatic HepaFlo NVM-1CH 10-pack and 20-pack trade boxes against compatible microfleece bags for Henry 160, 200, Hetty, and James.",
    amazonProductFocus: "Numatic HepaFlo NVM-1CH 604015 10-Pack & 20-Pack Boxes",
    uniqueVisualBrief:
      "Compact cylindrical red-and-black commercial canister vacuum resting on polished concrete beside crisp triple-layer white HepaFlo bags with blue self-sealing collars",
    secondaryKeywords: ["numatic 604015 hepaflo", "henry hvr160 hvr200 bags", "nvm 1ch 20 pack", "hetty james vacuum bags"],
  },
  {
    cluster: "commercial-backpack-janitorial-bags",
    slug: "proteam-super-coachvac-10-quart-intercept-micro-bags",
    primaryKeyword: "proteam super coachvac 10 quart intercept micro bags",
    title: "ProTeam Super CoachVac 10-Qt Intercept Micro Bags Guide",
    metaDescription:
      "Compare genuine ProTeam 100331 10-quart Intercept Micro Filter 10-packs and 50-pack commercial cases on janitorial cost per bag and airflow.",
    amazonProductFocus: "ProTeam 100331 10-Quart Intercept Micro 10-Pack & 50-Pack",
    uniqueVisualBrief:
      "Ergonomic commercial backpack vacuum resting on a clean utility bench beside open-collar 10-quart janitorial micro-liner filter bags",
    secondaryKeywords: ["proteam 100331 10 quart", "proteam intercept micro 50 pack", "super coachvac replacement bags", "commercial backpack vacuum cost"],
  },
  // Cluster 10: oem-vs-compatible-bag-buying-guides
  {
    cluster: "oem-vs-compatible-bag-buying-guides",
    slug: "oem-vs-5-layer-meltblown-hepa-vacuum-bags-tested",
    primaryKeyword: "oem vs 5 layer meltblown hepa vacuum bags",
    title: "OEM vs 5-Layer Melt-Blown HEPA Vacuum Bags Compared",
    metaDescription:
      "Technical comparison of genuine OEM synthetic bags, 5-layer melt-blown aftermarket bags, and 2-ply paper bags on filtration, airflow, and $/bag.",
    amazonProductFocus: "5-Layer Melt-Blown Synthetic HEPA Vacuum Bag Multipacks",
    uniqueVisualBrief:
      "Close-up 50mm studio workbench cross-section comparing thick multi-layer white melt-blown synthetic HEPA vacuum bag fleece beside thin brown 2-ply paper filter stock",
    secondaryKeywords: ["5 layer meltblown vacuum bags", "synthetic fleece vs paper bags", "oem vs aftermarket vacuum bags", "hepa bag suction drop"],
  },
  {
    cluster: "oem-vs-compatible-bag-buying-guides",
    slug: "best-allergy-sealed-hepa-vacuum-bag-multipacks-pet-hair",
    primaryKeyword: "best allergy sealed hepa vacuum bag multipacks pet hair",
    title: "Best Allergy-Sealed HEPA Vacuum Bag Multipacks for Pets",
    metaDescription:
      "Top self-sealing HEPA and activated-carbon vacuum bag multipacks across Miele, Kenmore, Sebo, Oreck, and Kirby for shedding-pet homes.",
    amazonProductFocus: "Allergy-Sealed Self-Closing HEPA & Carbon Pet Bag Multipacks",
    uniqueVisualBrief:
      "Sunlit family living room with a calm golden retriever resting in soft background focus while a fresh multi-pack of self-sealing HEPA vacuum bags sits neatly on a wooden bench",
    secondaryKeywords: ["allergy sealed vacuum bags", "pet odor charcoal vacuum bags", "self sealing hygiene collar bags", "bulk hepa vacuum bags"],
  },
];

// =========================================================================
// CLUSTER SPECIFICATION MATRIX (Real Manufacturer Models, OEM Codes & Intents)
// =========================================================================
const CLUSTER_CONFIGS = {
  "miele-vacuum-bags": {
    transTotal: 35,
    infoTotal: 165,
    brand: "Miele",
    models: [
      { code: "complete-c3-calima", name: "Miele Complete C3 Calima", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "complete-c3-marin", name: "Miele Complete C3 Marin", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "complete-c3-kona", name: "Miele Complete C3 Kona", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "complete-c3-cat-dog", name: "Miele Complete C3 Cat & Dog", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "complete-c3-homecare", name: "Miele Complete C3 HomeCare+", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "complete-c3-alize", name: "Miele Complete C3 Alize", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "complete-c3-brilliant", name: "Miele Complete C3 Brilliant", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "complete-c2-hardfloor", name: "Miele Complete C2 Hard Floor", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "complete-c2-limited", name: "Miele Complete C2 Limited Edition", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "classic-c1-pure-suction", name: "Miele Classic C1 Pure Suction", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "classic-c1-turbo-team", name: "Miele Classic C1 Turbo Team", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "classic-c1-cat-dog", name: "Miele Classic C1 Cat & Dog", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "classic-c1-olympus", name: "Miele Classic C1 Olympus", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "classic-c1-titan", name: "Miele Classic C1 Titan", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "compact-c1-pure-suction", name: "Miele Compact C1 Pure Suction", bag: "Type FJM (10123220)", collar: "Red Collar", alt: "GN Blue Collar" },
      { code: "compact-c1-turbo-team", name: "Miele Compact C1 Turbo Team", bag: "Type FJM (10123220)", collar: "Red Collar", alt: "GN Blue Collar" },
      { code: "compact-c2-electro-plus", name: "Miele Compact C2 Electro+", bag: "Type FJM (10123220)", collar: "Red Collar", alt: "GN Blue Collar" },
      { code: "compact-c2-quartz", name: "Miele Compact C2 Quartz", bag: "Type FJM (10123220)", collar: "Red Collar", alt: "GN Blue Collar" },
      { code: "s2121-olympus", name: "Miele S2121 Olympus", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "s2181-titan", name: "Miele S2181 Titan", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "s4210-capella", name: "Miele S4210 Capella", bag: "Type FJM (10123220)", collar: "Red Collar", alt: "GN Blue Collar" },
      { code: "s4212-polaris", name: "Miele S4212 Polaris", bag: "Type FJM (10123220)", collar: "Red Collar", alt: "GN Blue Collar" },
      { code: "s5281-callisto", name: "Miele S5281 Callisto", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "s5381-leo", name: "Miele S5381 Leo", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "s6270-quartz", name: "Miele S6270 Quartz", bag: "Type FJM (10123220)", collar: "Red Collar", alt: "GN Blue Collar" },
      { code: "s6290-jasper", name: "Miele S6290 Jasper", bag: "Type FJM (10123220)", collar: "Red Collar", alt: "GN Blue Collar" },
      { code: "s8390-kona", name: "Miele S8390 Kona", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "s8590-alize", name: "Miele S8590 Alize", bag: "Type GN (10123210)", collar: "Blue Collar", alt: "FJM Red Collar" },
      { code: "dynamic-u1-maverick", name: "Miele Dynamic U1 Maverick", bag: "Type U (10123230)", collar: "Green Collar", alt: "GN Blue Collar" },
      { code: "dynamic-u1-cat-dog", name: "Miele Dynamic U1 Cat & Dog", bag: "Type U (10123230)", collar: "Green Collar", alt: "GN Blue Collar" },
      { code: "dynamic-u1-twist", name: "Miele Dynamic U1 Twist", bag: "Type U (10123230)", collar: "Green Collar", alt: "GN Blue Collar" },
      { code: "s7210-twist", name: "Miele S7210 Twist Upright", bag: "Type U (10123230)", collar: "Green Collar", alt: "GN Blue Collar" },
      { code: "s7260-cat-dog", name: "Miele S7260 Cat & Dog Upright", bag: "Type U (10123230)", collar: "Green Collar", alt: "GN Blue Collar" },
      { code: "swing-h1-stick", name: "Miele Swing H1 Stick Vacuum", bag: "Type KK (10123240)", collar: "Yellow Collar", alt: "FJM Red Collar" },
      { code: "s194-quickstep", name: "Miele S194 Quickstep Stick", bag: "Type KK (10123240)", collar: "Yellow Collar", alt: "FJM Red Collar" },
    ],
  },
  "kenmore-canister-upright-bags": {
    transTotal: 35,
    infoTotal: 165,
    brand: "Kenmore",
    models: [
      { code: "kenmore-81214-200", name: "Kenmore 200 Series 81214", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type O (53294)" },
      { code: "kenmore-bc3002-200", name: "Kenmore 200 Series BC3002", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type O (53294)" },
      { code: "kenmore-81414-400", name: "Kenmore 400 Series 81414", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type O (53294)" },
      { code: "kenmore-bc3005-400", name: "Kenmore 400 Series BC3005", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type O (53294)" },
      { code: "kenmore-81614-600", name: "Kenmore 600 Series 81614", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type O (53294)" },
      { code: "kenmore-81615-600", name: "Kenmore 600 Series 81615", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type O (53294)" },
      { code: "kenmore-bc4026-600", name: "Kenmore Pop-N-Go BC4026", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type O (53294)" },
      { code: "kenmore-bc4027-600", name: "Kenmore Pop-N-Go BC4027", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type O (53294)" },
      { code: "kenmore-21814-700", name: "Kenmore 700 Series 21814", bag: "Type Q (53292)", collar: "HEPA Cloth Gasket", alt: "5055 Paper" },
      { code: "kenmore-81714-elite", name: "Kenmore Elite 800 Series 81714", bag: "Type Q (53292)", collar: "HEPA Cloth Gasket", alt: "5055 Paper" },
      { code: "kenmore-bc7005-elite", name: "Kenmore Elite BC7005 Canister", bag: "Type Q (53292)", collar: "HEPA Cloth Gasket", alt: "5055 Paper" },
      { code: "kenmore-21614-progressive", name: "Kenmore Progressive 21614", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type U (50688)" },
      { code: "kenmore-21514-whispertone", name: "Kenmore Whispertone 21514", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type O (53294)" },
      { code: "kenmore-116-25614", name: "Kenmore 116.25614 Canister", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type O (53294)" },
      { code: "kenmore-116-27514", name: "Kenmore 116.27514 Canister", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type O (53294)" },
      { code: "kenmore-116-29229", name: "Kenmore 116.29229 Progressive", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type U (50688)" },
      { code: "kenmore-125-81614", name: "Kenmore 125.81614 Cleva", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type O (53294)" },
      { code: "kenmore-bu1017-elite", name: "Kenmore Elite BU1017 Upright", bag: "Type O (53294)", collar: "Rigid Plastic Slide", alt: "Type IB (IB600)" },
      { code: "kenmore-bu1018-elite", name: "Kenmore Elite BU1018 Upright", bag: "Type O (53294)", collar: "Rigid Plastic Slide", alt: "Type IB (IB600)" },
      { code: "kenmore-31140-pet", name: "Kenmore 31140 Pet Upright", bag: "Type O (53294)", collar: "Rigid Plastic Slide", alt: "Type U (50688)" },
      { code: "kenmore-31150-elite", name: "Kenmore 31150 Elite Upright", bag: "Type O (53294)", collar: "Rigid Plastic Slide", alt: "Type U (50688)" },
      { code: "kenmore-bu4022-intuition", name: "Kenmore Intuition BU4022", bag: "Type IB (IB600)", collar: "No-Touch Plastic Release", alt: "Type O (53294)" },
      { code: "kenmore-bu4050-intuition", name: "Kenmore Intuition BU4050", bag: "Type IB (IB600)", collar: "No-Touch Plastic Release", alt: "Type O (53294)" },
      { code: "kenmore-bu4018-intuition", name: "Kenmore Intuition BU4018", bag: "Type IB (IB600)", collar: "No-Touch Plastic Release", alt: "Type O (53294)" },
      { code: "kenmore-bu4020-intuition", name: "Kenmore Intuition BU4020", bag: "Type IB (IB600)", collar: "No-Touch Plastic Release", alt: "Type O (53294)" },
      { code: "kenmore-31069-progressive", name: "Kenmore Progressive 31069 Upright", bag: "Type U (50688)", collar: "Notched Upright Collar", alt: "Type O (53294)" },
      { code: "kenmore-35922-upright", name: "Kenmore 35922 Upright", bag: "Type U (50688)", collar: "Notched Upright Collar", alt: "Type O (53294)" },
      { code: "kenmore-38910-direct-drive", name: "Kenmore 38910 Direct Drive", bag: "Type U (50688)", collar: "Notched Upright Collar", alt: "Type Q (53292)" },
      { code: "kenmore-116-31140", name: "Kenmore 116.31140 Upright", bag: "Type O (53294)", collar: "Rigid Plastic Slide", alt: "Type U (50688)" },
      { code: "kenmore-116-35922", name: "Kenmore 116.35922 Upright", bag: "Type U (50688)", collar: "Notched Upright Collar", alt: "Type O (53294)" },
      { code: "kenmore-20-50557-series", name: "Kenmore 20-50557 Canister", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type L (5068)" },
      { code: "kenmore-20-50558-series", name: "Kenmore 20-50558 Canister", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type L (5068)" },
      { code: "kenmore-bc2005-canister", name: "Kenmore BC2005 Canister", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type IB (IB600)" },
      { code: "kenmore-bc3060-canister", name: "Kenmore BC3060 Canister", bag: "Type Q / C (53292)", collar: "Cardboard Rubber Gasket", alt: "Type O (53294)" },
      { code: "kenmore-bu3040-upright", name: "Kenmore BU3040 Upright", bag: "Type U (50688)", collar: "Notched Upright Collar", alt: "Type O (53294)" },
    ],
  },
  "sebo-riccar-simplicity-bags": {
    transTotal: 30,
    infoTotal: 150,
    brand: "Sebo / Riccar",
    models: [
      { code: "sebo-felix-1-premium", name: "Sebo Felix 1 Premium (9809AM)", bag: "Sebo 7029ER", collar: "Green Top-Fill Cap", alt: "5093AM X-Series" },
      { code: "sebo-felix-kombi", name: "Sebo Felix Kombi", bag: "Sebo 7029ER", collar: "Green Top-Fill Cap", alt: "5093AM X-Series" },
      { code: "sebo-dart-9855am", name: "Sebo Dart Upright (9855AM)", bag: "Sebo 7029ER", collar: "Green Top-Fill Cap", alt: "6629AM Airbelt K" },
      { code: "sebo-airbelt-k2-kombi", name: "Sebo Airbelt K2 Kombi", bag: "Sebo 6629AM", collar: "Green Canister Cap", alt: "8300ER Airbelt E" },
      { code: "sebo-airbelt-k2-turbo", name: "Sebo Airbelt K2 Turbo", bag: "Sebo 6629AM", collar: "Green Canister Cap", alt: "8300ER Airbelt E" },
      { code: "sebo-airbelt-k3-premium", name: "Sebo Airbelt K3 Premium", bag: "Sebo 6629AM", collar: "Green Canister Cap", alt: "8300ER Airbelt E" },
      { code: "sebo-airbelt-e1-kombi", name: "Sebo Airbelt E1 Kombi", bag: "Sebo 8300ER", collar: "Orange Canister Cap", alt: "6629AM Airbelt K" },
      { code: "sebo-airbelt-e2-turbo", name: "Sebo Airbelt E2 Turbo", bag: "Sebo 8300ER", collar: "Orange Canister Cap", alt: "6629AM Airbelt K" },
      { code: "sebo-airbelt-e3-premium", name: "Sebo Airbelt E3 Premium", bag: "Sebo 8300ER", collar: "Orange Canister Cap", alt: "8120AM Airbelt D" },
      { code: "sebo-airbelt-d1-turbo", name: "Sebo Airbelt D1 Turbo", bag: "Sebo 8120AM", collar: "Green 1.5-Gal Cap", alt: "8300ER Airbelt E" },
      { code: "sebo-airbelt-d4-premium", name: "Sebo Airbelt D4 Premium", bag: "Sebo 8120AM", collar: "Green 1.5-Gal Cap", alt: "8300ER Airbelt E" },
      { code: "sebo-automatic-x4", name: "Sebo Automatic X4 Upright", bag: "Sebo 5093AM", collar: "Green Upright Cap", alt: "7029ER Felix" },
      { code: "sebo-automatic-x7-pet", name: "Sebo Automatic X7 Pet", bag: "Sebo 5093AM", collar: "Green Upright Cap", alt: "7029ER Felix" },
      { code: "sebo-automatic-x8", name: "Sebo Automatic X8 Wide", bag: "Sebo 5093AM", collar: "Green Upright Cap", alt: "7029ER Felix" },
      { code: "sebo-essential-g4", name: "Sebo Essential G4", bag: "Sebo 5093AM", collar: "Green Upright Cap", alt: "7029ER Felix" },
      { code: "sebo-essential-g5", name: "Sebo Essential G5", bag: "Sebo 5093AM", collar: "Green Upright Cap", alt: "7029ER Felix" },
      { code: "sebo-mechanical-300", name: "Sebo Mechanical 300 Evolution", bag: "Sebo 5093AM", collar: "Green Upright Cap", alt: "7029ER Felix" },
      { code: "sebo-mechanical-350", name: "Sebo Mechanical 350 Evolution", bag: "Sebo 5093AM", collar: "Green Upright Cap", alt: "7029ER Felix" },
      { code: "riccar-supralite-r10s", name: "Riccar SupraLite R10S", bag: "Riccar RLH-6", collar: "Self-Sealing Green Collar", alt: "RSL-6 Legacy" },
      { code: "riccar-supralite-r10p", name: "Riccar SupraLite R10P", bag: "Riccar RLH-6", collar: "Self-Sealing Green Collar", alt: "RAH-6 Vibrance" },
      { code: "riccar-supralite-r10e", name: "Riccar SupraLite R10E", bag: "Riccar RLH-6", collar: "Self-Sealing Green Collar", alt: "R25H-6" },
      { code: "riccar-vibrance-r20e", name: "Riccar Vibrance R20E", bag: "Riccar RAH-6", collar: "Self-Sealing Type A", alt: "RLH-6 SupraLite" },
      { code: "riccar-vibrance-r20s", name: "Riccar Vibrance R20S", bag: "Riccar RAH-6", collar: "Self-Sealing Type A", alt: "R25H-6" },
      { code: "riccar-r25-standard", name: "Riccar R25 Standard / Pet", bag: "Riccar R25H-6", collar: "Snap-Close R25 Collar", alt: "RAH-6 Vibrance" },
      { code: "riccar-tandem-air-r30", name: "Riccar Tandem Air R30 / R40", bag: "Riccar RMH-6", collar: "Heavy-Duty Tandem Collar", alt: "RAH-6" },
      { code: "riccar-prima-canister", name: "Riccar Prima Canister", bag: "Riccar RPH-6", collar: "Self-Sealing Canister Tab", alt: "RAH-6" },
      { code: "simplicity-allergy-s20ezm", name: "Simplicity Allergy S20EZM", bag: "Simplicity SAH-6", collar: "Type A HEPA Self-Seal", alt: "SLH-6 Freedom" },
      { code: "simplicity-freedom-s10s", name: "Simplicity Freedom S10S", bag: "Simplicity SLH-6", collar: "Lightweight Upright Collar", alt: "SAH-6" },
      { code: "simplicity-symmetry-entry", name: "Simplicity Symmetry Upright", bag: "Simplicity SAH-6", collar: "Type A HEPA Self-Seal", alt: "SCH-6" },
      { code: "simplicity-jill-canister", name: "Simplicity Jill Canister", bag: "Simplicity SJM-6", collar: "Compact Cardboard Seal", alt: "SAH-6" },
    ],
  },
  "oreck-commercial-upright-bags": {
    transTotal: 30,
    infoTotal: 150,
    brand: "Oreck",
    models: [
      { code: "oreck-xl2100rhs", name: "Oreck Commercial XL2100RHS", bag: "Type CC (PK800025 / CCPK8OH)", collar: "Saniseal Docking", alt: "Type LW Magnesium" },
      { code: "oreck-u2000r-1", name: "Oreck Commercial U2000R-1", bag: "Type CC (PK80009)", collar: "Saniseal Docking", alt: "Type XL Non-Dock" },
      { code: "oreck-u2000rb-1", name: "Oreck Commercial U2000RB-1", bag: "Type CC (CCPK8OH)", collar: "Saniseal Docking", alt: "Type LW" },
      { code: "oreck-u2000e", name: "Oreck Commercial U2000E", bag: "Type CC (CCPK8OH)", collar: "Saniseal Docking", alt: "Type LW" },
      { code: "oreck-elevate-command", name: "Oreck Elevate Command UK30100", bag: "Type CC (CCPK8OH)", collar: "Saniseal Docking", alt: "Type LW" },
      { code: "oreck-elevate-control", name: "Oreck Elevate Control UK30200", bag: "Type CC (CCPK8OH)", collar: "Saniseal Docking", alt: "Type LW" },
      { code: "oreck-elevate-conquer", name: "Oreck Elevate Conquer UK30300", bag: "Type CC (CCPK8OH)", collar: "Saniseal Docking", alt: "Type LW" },
      { code: "oreck-xl21-700", name: "Oreck XL21 700 Series", bag: "Type CC (CCPK8OH)", collar: "Saniseal Docking", alt: "Type XL Legacy" },
      { code: "oreck-xl-classic-xl2000", name: "Oreck XL Classic XL2000", bag: "Type CC (CCPK8OH)", collar: "Saniseal Docking", alt: "Type LW" },
      { code: "oreck-xl-gold-u3770hh", name: "Oreck XL Gold U3770HH", bag: "Type CC (CCPK8OH)", collar: "Saniseal Docking", alt: "Type LW" },
      { code: "oreck-xl-platinum-pilot", name: "Oreck XL Platinum Pilot", bag: "Type CC (CCPK8OH)", collar: "Saniseal Docking", alt: "Type LW" },
      { code: "oreck-xl-silver-u3720", name: "Oreck XL Silver U3720", bag: "Type CC (CCPK8OH)", collar: "Saniseal Docking", alt: "Type XL" },
      { code: "oreck-xl-deluxe-u3700", name: "Oreck XL Deluxe U3700", bag: "Type CC (CCPK8OH)", collar: "Saniseal Docking", alt: "Type LW" },
      { code: "oreck-xl-ultra-u4120", name: "Oreck XL Ultra U4120", bag: "Type CC (CCPK8OH)", collar: "Saniseal Docking", alt: "Type LW" },
      { code: "oreck-forever-gold", name: "Oreck Forever Gold Upright", bag: "Type CC (CCPK8OH)", collar: "Saniseal Docking", alt: "Type LW" },
      { code: "oreck-forever-silver", name: "Oreck Forever Silver Upright", bag: "Type CC (CCPK8OH)", collar: "Saniseal Docking", alt: "Type LW" },
      { code: "oreck-magnesium-lw100", name: "Oreck Magnesium LW100", bag: "Type LW (PKBB12DW)", collar: "Compact LW Saniseal", alt: "Type CC" },
      { code: "oreck-magnesium-rs-lw1500rs", name: "Oreck Magnesium RS LW1500RS", bag: "Type LW (PKBB12DW)", collar: "Compact LW Saniseal", alt: "Type CC" },
      { code: "oreck-commercial-xl-pro-6", name: "Oreck Commercial XL Pro 6", bag: "PK60009DW", collar: "6-Qt Backpack Collar", alt: "Type CC" },
      { code: "oreck-commercial-xl-pro-10", name: "Oreck Commercial XL Pro 10", bag: "PK10009DW", collar: "10-Qt Backpack Collar", alt: "PK60009DW" },
      { code: "oreck-buster-b-bb180", name: "Oreck Buster B BB180 Canister", bag: "Type BB (PKBB12DW)", collar: "Compact BB Cardboard", alt: "Type CC" },
      { code: "oreck-buster-b-bb870", name: "Oreck Buster B BB870-AD", bag: "Type BB (AK1BB8A)", collar: "Compact BB Cardboard", alt: "Type CC" },
      { code: "oreck-buster-b-bb900", name: "Oreck Commercial BB900DGR", bag: "Type BB (PKBB12DW)", collar: "Compact BB Cardboard", alt: "Type CC" },
      { code: "oreck-buster-b-bb1000", name: "Oreck Buster B BB1000", bag: "Type BB (AK1BB8A)", collar: "Compact BB Cardboard", alt: "Type CC" },
      { code: "oreck-buster-b-bb1100", name: "Oreck Buster B BB1100", bag: "Type BB (AK1BB8A)", collar: "Compact BB Cardboard", alt: "Type CC" },
      { code: "oreck-buster-b-bb1200", name: "Oreck Ultimate Handheld BB1200", bag: "Type BB (AK1BB8A)", collar: "Compact BB Cardboard", alt: "Type CC" },
      { code: "oreck-pod-uk30500", name: "Oreck POD UK30500 Upright", bag: "Type POD (AK1CC6A)", collar: "Rigid POD Snap Seal", alt: "Type CC" },
      { code: "oreck-cordless-bk95519", name: "Oreck Cordless BK95519", bag: "Type POD / CC Check", collar: "Cordless Dock Collar", alt: "Type LW" },
      { code: "oreck-commercial-u2200", name: "Oreck Commercial U2200", bag: "Type CC (PK800025)", collar: "Saniseal Docking", alt: "Type XL" },
      { code: "oreck-discover-uk30500", name: "Oreck Discover Upright", bag: "Type CC (CCPK8OH)", collar: "Saniseal Docking", alt: "Type LW" },
    ],
  },
  "hoover-eureka-bissell-bags": {
    transTotal: 35,
    infoTotal: 165,
    brand: "Hoover / Eureka / Bissell",
    models: [
      { code: "hoover-uh30300", name: "Hoover WindTunnel T-Series UH30300", bag: "Type Y / Z (AH10040)", collar: "Dual-Notch Cardboard", alt: "Type A (4010001A)" },
      { code: "hoover-uh30310", name: "Hoover WindTunnel UH30310", bag: "Type Y / Z (AH10040)", collar: "Dual-Notch Cardboard", alt: "Type A (4010001A)" },
      { code: "hoover-uh30600", name: "Hoover WindTunnel Max UH30600", bag: "Type Y / Z (AH10040)", collar: "Dual-Notch Cardboard", alt: "Type Q Platinum" },
      { code: "hoover-uh30651", name: "Hoover Complete Performance UH30651", bag: "Type Y / Z (AH10040)", collar: "Dual-Notch Cardboard", alt: "Type A" },
      { code: "hoover-u5140900-tempo", name: "Hoover Tempo WidePath U5140900", bag: "Type Y / Z (AH10040)", collar: "Dual-Notch Cardboard", alt: "Type A" },
      { code: "hoover-uh30010com", name: "Hoover Commercial HushTone CH54115", bag: "Type Y / AH10143", collar: "Commercial HEPA Collar", alt: "Type A" },
      { code: "hoover-uh30010-platinum", name: "Hoover Platinum UH30010COM", bag: "Type Q (AH10000)", collar: "Self-Sealing Plastic", alt: "Type Y" },
      { code: "hoover-sh10000-platinum", name: "Hoover Platinum Canister SH10000", bag: "Type I (AH10005)", collar: "Canister Self-Seal", alt: "Type S" },
      { code: "hoover-s3755-windtunnel", name: "Hoover WindTunnel Canister S3755", bag: "Type S (4010808S)", collar: "Canister Cardboard Seal", alt: "Type Y" },
      { code: "hoover-s3765-anniversary", name: "Hoover Anniversary Canister S3765", bag: "Type S (4010808S)", collar: "Canister Cardboard Seal", alt: "Type Y" },
      { code: "hoover-c1703-commercial", name: "Hoover Commercial TaskVac C1703", bag: "Type Y / Z (AH10040)", collar: "Dual-Notch Cardboard", alt: "Type A" },
      { code: "hoover-ch50100-commercial", name: "Hoover Commercial CH50100", bag: "Type A (4010001A)", collar: "Standard Upright Collar", alt: "Type Y" },
      { code: "hoover-ch54013-hushtone", name: "Hoover HushTone CH54013", bag: "AH10143 Commercial", collar: "Hexaguard HEPA Collar", alt: "Type Y" },
      { code: "hoover-ch54113-hushtone", name: "Hoover HushTone CH54113", bag: "AH10143 Commercial", collar: "Hexaguard HEPA Collar", alt: "Type A" },
      { code: "hoover-ch30000-portapower", name: "Hoover PortaPower CH30000", bag: "Type N (4010064N)", collar: "4-Tab Compact Collar", alt: "Type S" },
      { code: "eureka-3670g-mighty-mite", name: "Eureka Mighty Mite 3670G", bag: "Style MM (60295A)", collar: "Square Cardboard MM", alt: "Style C Vintage" },
      { code: "eureka-3670m-mighty-mite", name: "Eureka Mighty Mite 3670M", bag: "Style MM (60295A)", collar: "Square Cardboard MM", alt: "Style C Vintage" },
      { code: "eureka-3670h-mighty-mite", name: "Eureka Mighty Mite 3670H", bag: "Style MM (60295A)", collar: "Square Cardboard MM", alt: "Style C Vintage" },
      { code: "eureka-3684f-pet-lover", name: "Eureka Mighty Mite 3684F Pet", bag: "Style MM (60297A)", collar: "Square Cardboard MM", alt: "Style OX" },
      { code: "eureka-nyl-3670", name: "Eureka WhirlWind & 3670 Series", bag: "Style MM (60295A)", collar: "Square Cardboard MM", alt: "Style F&G" },
      { code: "sanitaire-sc679-tradition", name: "Sanitaire Tradition SC679", bag: "Style F&G (63213B)", collar: "Bottom-Fill Paper Collar", alt: "Style ST" },
      { code: "sanitaire-sc684-commercial", name: "Sanitaire SC684 Commercial", bag: "Style F&G (63213B)", collar: "Bottom-Fill Collar", alt: "Style ST" },
      { code: "sanitaire-sc886-commercial", name: "Sanitaire SC886 Commercial", bag: "Style F&G (63213B)", collar: "Bottom-Fill Collar", alt: "Style ST" },
      { code: "sanitaire-sc899-wide", name: "Sanitaire SC899 Wide-Area", bag: "Style F&G (63213B)", collar: "Bottom-Fill Collar", alt: "Style SL" },
      { code: "sanitaire-sc5713-quietclean", name: "Sanitaire QuietClean SC5713", bag: "Style LS (63253A)", collar: "Synthetic HEPA Collar", alt: "Style F&G" },
      { code: "sanitaire-sc5815-quietclean", name: "Sanitaire QuietClean SC5815", bag: "Style LS (63253A)", collar: "Synthetic HEPA Collar", alt: "Style F&G" },
      { code: "sanitaire-sc3683-mighty", name: "Sanitaire Commercial SC3683", bag: "Style MM (63250A)", collar: "Square Cardboard MM", alt: "Style F&G" },
      { code: "bissell-zing-2154a", name: "Bissell Zing Bagged 2154A", bag: "Bissell 2138425", collar: "41mm Rubber Ring", alt: "Style 7 Upright" },
      { code: "bissell-zing-4122", name: "Bissell Zing 4122 Canister", bag: "Bissell 2138425", collar: "41mm Rubber Ring", alt: "Style 7 Upright" },
      { code: "bissell-zing-1668", name: "Bissell Zing 1668 Canister", bag: "Bissell 2138425", collar: "41mm Rubber Ring", alt: "Style 1/7" },
      { code: "bissell-powerforce-1739", name: "Bissell PowerForce 1739", bag: "Style 7 (32120)", collar: "Upright Rectangular Collar", alt: "Style 9/10" },
      { code: "bissell-powerforce-3522", name: "Bissell PowerForce 3522", bag: "Style 7 (32120)", collar: "Upright Rectangular Collar", alt: "2138425 Zing" },
      { code: "bissell-cleanview-3590", name: "Bissell CleanView Bagged 3590", bag: "Style 7 (32120)", collar: "Upright Rectangular Collar", alt: "Style 4" },
      { code: "bissell-biggreen-bg100", name: "Bissell BigGreen BG100 Commercial", bag: "Style BGPK (PK80009)", collar: "Commercial Dock Collar", alt: "Style 7" },
      { code: "bissell-biggreen-bgu1451t", name: "Bissell BigGreen BGU1451T", bag: "Style 7 / BG1451", collar: "Upright Paper/HEPA", alt: "2138425" },
    ],
  },
  "kirby-rainbow-filterqueen-classic": {
    transTotal: 25,
    infoTotal: 135,
    brand: "Kirby / Electrolux",
    models: [
      { code: "kirby-avalir-2", name: "Kirby Avalir 2 Upright", bag: "Kirby 204814 (F-Style)", collar: "Universal F-Style / Twist", alt: "G3 Paper Non-HEPA" },
      { code: "kirby-avalir-1", name: "Kirby Avalir First Gen", bag: "Kirby 204814 (F-Style)", collar: "Universal F-Style / Twist", alt: "Legacy Heritage" },
      { code: "kirby-sentria-2", name: "Kirby Sentria II (G10D)", bag: "Kirby 204814 (F-Style)", collar: "Universal F-Style / Twist", alt: "Pre-2009 Twist Only" },
      { code: "kirby-sentria-1", name: "Kirby Sentria First Gen", bag: "Kirby 204814 (F-Style)", collar: "Universal F-Style / Twist", alt: "Heritage II" },
      { code: "kirby-ultimate-g", name: "Kirby Ultimate G (G7)", bag: "Kirby 204814 (Universal)", collar: "Twist Adapter Collar", alt: "F-Style Only Generic" },
      { code: "kirby-diamond-edition", name: "Kirby Ultimate G Diamond Edition", bag: "Kirby 204814 (Universal)", collar: "Twist Adapter Collar", alt: "F-Style Only Generic" },
      { code: "kirby-generation-6", name: "Kirby Generation 6 (G6)", bag: "Kirby 204814 (Universal)", collar: "Twist-Lock Ring", alt: "F-Style Only Generic" },
      { code: "kirby-generation-5", name: "Kirby Generation 5 (G5)", bag: "Kirby 204814 (Universal)", collar: "Twist-Lock Ring", alt: "Heritage 197381" },
      { code: "kirby-generation-4", name: "Kirby Generation 4 (G4)", bag: "Kirby 204814 (Universal)", collar: "Twist-Lock Ring", alt: "Heritage 197381" },
      { code: "kirby-generation-3", name: "Kirby Generation 3 (G3)", bag: "Kirby 204814 (Universal)", collar: "Twist-Lock Ring", alt: "Legend II" },
      { code: "kirby-heritage-2", name: "Kirby Heritage II & Legend II", bag: "Kirby 197381 / 197394", collar: "Oval Cardboard Fill Collar", alt: "204814 F-Style" },
      { code: "electrolux-aerus-classic", name: "Aerus Classic Canister", bag: "Style C (805 4-Ply)", collar: "Self-Sealing Flap Collar", alt: "Style R Blue" },
      { code: "electrolux-aerus-legacy", name: "Aerus Legacy Canister", bag: "Style C (805 4-Ply)", collar: "Self-Sealing Flap Collar", alt: "Style R Blue" },
      { code: "electrolux-lux-2100", name: "Electrolux Lux 2100 Canister", bag: "Style C (805 4-Ply)", collar: "Self-Sealing Flap Collar", alt: "Style U Upright" },
      { code: "electrolux-lux-6500", name: "Electrolux Lux 6500SR", bag: "Style C (805 4-Ply)", collar: "Self-Sealing Flap Collar", alt: "Style R Blue" },
      { code: "electrolux-super-j", name: "Electrolux Super J Tank", bag: "Style C (805 4-Ply)", collar: "Self-Sealing Flap Collar", alt: "Style R Blue" },
      { code: "electrolux-olympia-one", name: "Electrolux Olympia One", bag: "Style C (805 4-Ply)", collar: "Self-Sealing Flap Collar", alt: "Style U Upright" },
      { code: "electrolux-diplomat-lx", name: "Electrolux Diplomat LX", bag: "Style C (805 4-Ply)", collar: "Self-Sealing Flap Collar", alt: "Style R Blue" },
      { code: "electrolux-epic-6500", name: "Electrolux Epic 6500", bag: "Style C (805 4-Ply)", collar: "Self-Sealing Flap Collar", alt: "Style R Blue" },
      { code: "electrolux-renaissance", name: "Electrolux Renaissance C104", bag: "Style R (Blue Collar)", collar: "Rigid Blue Plastic Tab", alt: "Style C Flap" },
      { code: "electrolux-guardian-ultra", name: "Aerus Guardian Ultra / Platinum", bag: "Style R / Guardian HEPA", collar: "Plastic Lock Collar", alt: "Style C Flap" },
      { code: "electrolux-discovery-upright", name: "Electrolux Discovery II Upright", bag: "Style U (4-Ply)", collar: "Upright Cardboard Seal", alt: "Style C Tank" },
      { code: "electrolux-epic-3500", name: "Electrolux Epic 3500SR Upright", bag: "Style U (4-Ply)", collar: "Upright Cardboard Seal", alt: "Style C Tank" },
      { code: "filterqueen-majestic-360", name: "FilterQueen Majestic 360", bag: "Genuine Cone Filter (4404002000)", collar: "Conical Cellulose Media", alt: "Standard Flat Bag" },
      { code: "filterqueen-majestic-triple", name: "FilterQueen Majestic Triple Crown", bag: "Genuine Cone Pack (12-Pack)", collar: "Conical Cellulose Media", alt: "Standard Flat Bag" },
    ],
  },
  "robot-vacuum-self-empty-bags": {
    transTotal: 35,
    infoTotal: 165,
    brand: "Robot Dock",
    models: [
      { code: "roomba-i3-plus", name: "iRobot Roomba i3+ EVO", bag: "Clean Base 4640235", collar: "Grey Slide Card", alt: "Combo Essential Dock" },
      { code: "roomba-i4-plus", name: "iRobot Roomba i4+ EVO", bag: "Clean Base 4640235", collar: "Grey Slide Card", alt: "Combo Essential Dock" },
      { code: "roomba-i5-plus", name: "iRobot Roomba i5+ Combo", bag: "Clean Base 4640235", collar: "Grey Slide Card", alt: "Combo Essential Dock" },
      { code: "roomba-i7-plus", name: "iRobot Roomba i7+ (7550)", bag: "Clean Base 4640235", collar: "Grey Slide Card", alt: "105/205 New Dock" },
      { code: "roomba-i8-plus", name: "iRobot Roomba i8+ Costco", bag: "Clean Base 4640235", collar: "Grey Slide Card", alt: "Combo Essential Dock" },
      { code: "roomba-j7-plus", name: "iRobot Roomba j7+ (7550)", bag: "Clean Base 4640235", collar: "Grey Slide Card", alt: "Combo Essential Dock" },
      { code: "roomba-combo-j7-plus", name: "iRobot Roomba Combo j7+", bag: "Clean Base 4640235", collar: "Grey Slide Card", alt: "Combo Essential Dock" },
      { code: "roomba-j9-plus", name: "iRobot Roomba j9+ / Combo j9+", bag: "Clean Base 4640235", collar: "Grey Slide Card", alt: "Combo Essential Dock" },
      { code: "roomba-s9-plus", name: "iRobot Roomba s9+ (9550)", bag: "Clean Base 4640235", collar: "Grey Slide Card", alt: "Combo Essential Dock" },
      { code: "roomba-combo-10-max", name: "iRobot Roomba Combo 10 Max", bag: "AutoWash Clean Base Bag", collar: "Wide Slide Card", alt: "Combo Essential Dock" },
      { code: "roborock-q-revo", name: "Roborock Q Revo Station", bag: "Roborock 2.7L E12 Bag", collar: "Push-Pull Rectangular Card", alt: "S7 Vertical Dock Bag" },
      { code: "roborock-q-revo-s", name: "Roborock Qrevo S / Pro", bag: "Roborock 2.7L E12 Bag", collar: "Push-Pull Rectangular Card", alt: "S7 Vertical Dock Bag" },
      { code: "roborock-q-revo-master", name: "Roborock Qrevo Master / Curv", bag: "Roborock 2.7L E12 Bag", collar: "Push-Pull Rectangular Card", alt: "S7 Vertical Dock Bag" },
      { code: "roborock-s8-pro-ultra", name: "Roborock S8 Pro Ultra", bag: "Roborock 2.5L E12 Bag", collar: "Push-Pull Rectangular Card", alt: "S7 Vertical Dock Bag" },
      { code: "roborock-s8-maxv-ultra", name: "Roborock S8 MaxV Ultra", bag: "Roborock 2.5L E12 Bag", collar: "Push-Pull Rectangular Card", alt: "S7 Vertical Dock Bag" },
      { code: "roborock-s7-maxv-ultra", name: "Roborock S7 MaxV Ultra", bag: "Roborock 2.5L Ultra Bag", collar: "Push-Pull Rectangular Card", alt: "S7 Pure Vertical Dock" },
      { code: "roborock-q5-plus", name: "Roborock Q5+ / Q5 Pro+", bag: "Roborock 2.5L Dock Bag", collar: "Push-Pull Slide Card", alt: "S7 Pure Vertical Dock" },
      { code: "roborock-q7-max-plus", name: "Roborock Q7 Max+ / Q8 Max+", bag: "Roborock 2.5L Dock Bag", collar: "Push-Pull Slide Card", alt: "S7 Pure Vertical Dock" },
      { code: "dreame-l10s-ultra", name: "Dreame L10s Ultra", bag: "Dreame 3.0L Dust Bag", collar: "Self-Sealing Cardboard Tab", alt: "Z10 Pro Bag" },
      { code: "dreame-l20-ultra", name: "Dreame L20 Ultra", bag: "Dreame 3.2L Dust Bag", collar: "Self-Sealing Plastic Card", alt: "Z10 Pro Bag" },
      { code: "dreame-x40-ultra", name: "Dreame X40 Ultra / X30 Ultra", bag: "Dreame 3.2L Dust Bag", collar: "Self-Sealing Plastic Card", alt: "D10 Plus Bag" },
      { code: "ecovacs-deebot-x1-omni", name: "Ecovacs Deebot X1 Omni", bag: "Ecovacs 3.0L Omni Bag", collar: "Dual-Tab Omni Card", alt: "N8+ / T8+ Bag" },
      { code: "ecovacs-deebot-t20-omni", name: "Ecovacs Deebot T20 Omni", bag: "Ecovacs 3.0L Omni Bag", collar: "Dual-Tab Omni Card", alt: "N8+ / T8+ Bag" },
      { code: "ecovacs-deebot-t30s", name: "Ecovacs Deebot T30S Combo", bag: "Ecovacs 3.4L Station Bag", collar: "Wide Slide Tab", alt: "N8+ / T8+ Bag" },
      { code: "ecovacs-deebot-x2-omni", name: "Ecovacs Deebot X2 Omni", bag: "Ecovacs 3.0L X2 Bag", collar: "Offset X2 Slide Card", alt: "X1 Omni Bag" },
      { code: "ecovacs-deebot-n8-t8", name: "Ecovacs Deebot N8+ / T8+", bag: "Ecovacs 2.5L N8/T8 Bag", collar: "Compact Pull-Tab Card", alt: "X1 Omni Bag" },
      { code: "eufy-x10-pro-omni", name: "Eufy X10 Pro Omni", bag: "Eufy 2.5L Omni Bag", collar: "Eufy Slide Seal Card", alt: "LR30 / L35 Bag" },
      { code: "eufy-x8-pro-ses", name: "Eufy X8 Pro SES", bag: "Eufy 2.5L SES Bag", collar: "Eufy SES Card Collar", alt: "X10 Pro Omni Bag" },
      { code: "eufy-l60-ses", name: "Eufy L60 Hybrid SES", bag: "Eufy 2.5L L60 Bag", collar: "L60 Slide Tab", alt: "X10 Pro Omni Bag" },
      { code: "shark-rv2502ae-ai", name: "Shark AI Ultra RV2502AE", bag: "Bagless Base Check (Pre-Motor Filter)", collar: "Bagless Dock vs RV2300 Bagged", alt: "Roomba Clean Base" },
      { code: "shark-rv2610wa-matrix", name: "Shark Matrix Plus RV2610WA", bag: "Bagless Base vs Compatible Filter", collar: "Cyclonic Self-Empty Base", alt: "Bagged Robot Dock" },
      { code: "narwal-freo-x-ultra", name: "Narwal Freo X Ultra", bag: "Narwal 1.0L On-Robot Dust Bag", collar: "Snap-In Internal Bin Bag", alt: "Base Station Bags" },
      { code: "narwal-freo-z-ultra", name: "Narwal Freo Z Ultra", bag: "Narwal 2.5L Base Dust Bag", collar: "Slide-In Station Collar", alt: "Freo X Internal Bag" },
      { code: "tp-link-tapo-rv30-plus", name: "TP-Link Tapo RV30 Plus / RV20+", bag: "Tapo 4.0L Dock Bag", collar: "Large Slide-Tab Collar", alt: "Roomba 4640235" },
      { code: "wyze-robot-auto-empty", name: "Mova / SwitchBot K10+ & S10", bag: "4.0L Auto-Empty Dust Bag", collar: "Compact Slide Collar", alt: "Roborock E12" },
    ],
  },
  "shop-vac-wet-dry-dust-bags": {
    transTotal: 30,
    infoTotal: 150,
    brand: "Shop-Vac / Ridgid",
    models: [
      { code: "shop-vac-5-8-gal-type-e-h", name: "Shop-Vac 5–8 Gallon (90661 / 90671)", bag: "Type E / Type H", collar: "Side-Inlet 2.25-in Collar", alt: "Type F/I 10-14 Gal" },
      { code: "shop-vac-10-14-gal-type-f-i", name: "Shop-Vac 10–14 Gallon (90662 / 90672)", bag: "Type F / Type I", collar: "Side-Inlet 2.5-in Collar", alt: "Type E/H 5-8 Gal" },
      { code: "shop-vac-15-22-gal-type-g-j", name: "Shop-Vac 15–22 Gallon (90663 / 90673)", bag: "Type G / Type J", collar: "Large Drum Side-Inlet", alt: "Type F/I 10-14 Gal" },
      { code: "shop-vac-1-5-gal-type-a", name: "Shop-Vac 1.5–2.5 Gal Micro / HangUp", bag: "Type A (90667)", collar: "Compact 1.25-in Port", alt: "Type B 2-2.5 Gal" },
      { code: "shop-vac-4-gal-allaround", name: "Shop-Vac 4 Gallon AllAround Plus", bag: "Type D (91964)", collar: "Compact Side-Inlet Collar", alt: "Type E 5-8 Gal" },
      { code: "shop-vac-5870400", name: "Shop-Vac 5870400 4-Gal", bag: "Type D (91964)", collar: "4-Gal Port Collar", alt: "Type E/H" },
      { code: "shop-vac-5989300", name: "Shop-Vac 5989300 5-Gal Stainless", bag: "Type E / Type H (90671)", collar: "5-8 Gal Side Port", alt: "Type F/I" },
      { code: "shop-vac-5989400", name: "Shop-Vac 5989400 8-Gal Stainless", bag: "Type E / Type H (90671)", collar: "5-8 Gal Side Port", alt: "Type F/I" },
      { code: "shop-vac-5866200", name: "Shop-Vac 5866200 12-Gal", bag: "Type F / Type I (90672)", collar: "10-14 Gal Side Port", alt: "Type E/H" },
      { code: "shop-vac-9650610", name: "Shop-Vac 9650610 6-Gal", bag: "Type E / Type H (90671)", collar: "5-8 Gal Side Port", alt: "Type D 4-Gal" },
      { code: "ridgid-wd4070-vf3501", name: "Ridgid WD4070 / WD4080 4-Gal", bag: "Size C (VF3501)", collar: "1.875-in Compact Collar", alt: "Size B VF3503" },
      { code: "ridgid-wd4522-vf3501", name: "Ridgid WD4522 4.5-Gal ProPack", bag: "Size C (VF3501)", collar: "1.875-in Compact Collar", alt: "Size B VF3503" },
      { code: "ridgid-hd0600-vf3503", name: "Ridgid HD0600 / WD0671 6-Gal", bag: "Size B (VF3503)", collar: "2.5-in Mid-Drum Collar", alt: "Size A VF3502" },
      { code: "ridgid-hd0900-vf3503", name: "Ridgid HD0900 / WD0970 9-Gal", bag: "Size B (VF3503)", collar: "2.5-in Mid-Drum Collar", alt: "Size A VF3502" },
      { code: "ridgid-wd1270-vf3502", name: "Ridgid WD1270 / HD1200 12-Gal", bag: "Size A (VF3502)", collar: "2.5-in Large-Drum Collar", alt: "Size B VF3503" },
      { code: "ridgid-wd1450-vf3502", name: "Ridgid WD1450 / HD1400 14-Gal", bag: "Size A (VF3502)", collar: "2.5-in Large-Drum Collar", alt: "Size B VF3503" },
      { code: "ridgid-wd1680-vf3502", name: "Ridgid WD1680 / HD1600 16-Gal", bag: "Size A (VF3502)", collar: "2.5-in Large-Drum Collar", alt: "Size B VF3503" },
      { code: "ridgid-nxt-hd1800", name: "Ridgid NXT HD1800 16-Gal", bag: "Size A (VF3502)", collar: "2.5-in Large-Drum Collar", alt: "Size B VF3503" },
      { code: "craftsman-5-8-gal-38737", name: "Craftsman 5–8 Gal CMXEVBE17584", bag: "CMXZVBE38737 (9-38737)", collar: "2.5-in Side-Port Collar", alt: "CMXZVBE38751 12-16 Gal" },
      { code: "craftsman-12-16-gal-38751", name: "Craftsman 12–16 Gal CMXEVBE17595", bag: "CMXZVBE38751 (9-38751)", collar: "2.5-in Large Side Collar", alt: "CMXZVBE38737 5-8 Gal" },
      { code: "dewalt-dxv06p-6-gal", name: "DeWalt DXV06P / DXV09P 6–10 Gal", bag: "DXVA19-4101", collar: "2.5-in Rubberized Collar", alt: "DXVA19-4102 12-16 Gal" },
      { code: "dewalt-dxv12p-16-gal", name: "DeWalt DXV12P / DXV16P 12–16 Gal", bag: "DXVA19-4102", collar: "2.5-in Heavy-Duty Collar", alt: "DXVA19-4101 6-10 Gal" },
      { code: "dewalt-dxv04t-4-gal", name: "DeWalt DXV04T / DXV05P 4–5 Gal", bag: "DXVA19-4204", collar: "Compact Port Collar", alt: "DXVA19-4101" },
      { code: "vacmaster-5-8-gal-vfb511b", name: "Vacmaster 5–8 Gal VFB511B", bag: "Vacmaster VDBS / VDBP", collar: "Standard 2.5-in Collar", alt: "VHBS 12-16 Gal" },
      { code: "vacmaster-12-16-gal-beast", name: "Vacmaster Beast 12–16 Gal", bag: "Vacmaster VHBS / VDBL", collar: "Large 2.5-in Collar", alt: "VDBS 5-8 Gal" },
      { code: "festool-ct-mini-midi", name: "Festool CT Mini / Midi I (2019+)", bag: "SELFCLEAN 204308", collar: "Plastic Lock Tab 204308", alt: "498410 Pre-2019 Midi" },
      { code: "festool-ct-26-e", name: "Festool CT 26 E Dust Extractor", bag: "SELFCLEAN 496187", collar: "Rigid CT 26 Shutter Collar", alt: "496186 CT 36" },
      { code: "festool-ct-36-e", name: "Festool CT 36 E Dust Extractor", bag: "SELFCLEAN 496186", collar: "Rigid CT 36 Shutter Collar", alt: "497539 CT 48" },
      { code: "makita-vc4210l-extractor", name: "Makita VC4210L 11-Gal Extractor", bag: "Makita P-78293 Fleece", collar: "Plastic Seal Flange", alt: "Standard Paper Shop Bag" },
      { code: "milwaukee-0960-0970-packout", name: "Milwaukee M18 0970-20 / 0910-20", bag: "Milwaukee 49-90-2016 Fleece", collar: "M18 Dust-Port Collar", alt: "Shop-Vac Type E" },
    ],
  },
  "commercial-backpack-janitorial-bags": {
    transTotal: 25,
    infoTotal: 135,
    brand: "Numatic / ProTeam",
    models: [
      { code: "numatic-henry-hvr160", name: "Numatic Henry 160 (HVR160)", bag: "HepaFlo NVM-1CH (604015)", collar: "Blue Self-Sealing Collar", alt: "NVM-2BH 370" },
      { code: "numatic-henry-hvr200", name: "Numatic Henry 200 (HVR200)", bag: "HepaFlo NVM-1CH (604015)", collar: "Blue Self-Sealing Collar", alt: "NVM-2BH 370" },
      { code: "numatic-henry-pet-hpc200", name: "Numatic Henry PetCare HPC200", bag: "HepaFlo NVM-1CH (604015)", collar: "Blue Self-Sealing Collar", alt: "NVM-2BH 370" },
      { code: "numatic-henry-allergy-hva160", name: "Numatic Henry Allergy HVA160", bag: "HepaFlo NVM-1CH (604015)", collar: "Blue Self-Sealing Collar", alt: "NVM-2BH 370" },
      { code: "numatic-hetty-het160", name: "Numatic Hetty 160 / 200 (HET160)", bag: "HepaFlo NVM-1CH (604015)", collar: "Blue Self-Sealing Collar", alt: "NVM-2BH 370" },
      { code: "numatic-james-jvp180", name: "Numatic James JVP180", bag: "HepaFlo NVM-1CH (604015)", collar: "Blue Self-Sealing Collar", alt: "NVM-2BH 370" },
      { code: "numatic-charles-cvc370", name: "Numatic Charles CVC370 / George", bag: "HepaFlo NVM-2BH (604016)", collar: "15L Wide Collar", alt: "NVM-1CH Henry" },
      { code: "numatic-nvr170-commercial", name: "Numatic NVR170 / PPR240 Commercial", bag: "HepaFlo NVM-1CH (604015)", collar: "Blue Self-Sealing Collar", alt: "NVM-2BH" },
      { code: "proteam-super-coachvac-10qt", name: "ProTeam Super CoachVac 10-Qt", bag: "ProTeam 100331", collar: "10-Qt Round Open Collar", alt: "107313 Triangular" },
      { code: "proteam-super-quartervac-6qt", name: "ProTeam Super QuarterVac 6-Qt", bag: "ProTeam 100431", collar: "6-Qt Round Open Collar", alt: "100331 10-Qt" },
      { code: "proteam-super-coach-pro-10", name: "ProTeam Super Coach Pro 10", bag: "ProTeam 107313 (Triangular)", collar: "Closed Triangular Collar", alt: "100331 Round" },
      { code: "proteam-super-coach-pro-6", name: "ProTeam Super Coach Pro 6", bag: "ProTeam 107314 (Triangular)", collar: "6-Qt Triangular Collar", alt: "107313 10-Qt" },
      { code: "proteam-gofree-flex-pro", name: "ProTeam GoFree Flex Pro II", bag: "ProTeam 107314 (6-Qt)", collar: "6-Qt Triangular Collar", alt: "100431 Round" },
      { code: "proteam-proforce-1200xp", name: "ProTeam ProForce 1200XP / 1500XP", bag: "ProTeam 103483", collar: "Upright Closed Collar", alt: "100331 Backpack" },
      { code: "proteam-progen-12-15", name: "ProTeam ProGen 12 / 15 Upright", bag: "ProTeam 107374", collar: "Snap-Lock Upright Collar", alt: "103483 ProForce" },
      { code: "proteam-runningvac-canister", name: "ProTeam RunningVac / QuietPro", bag: "ProTeam 100331 (10-Qt)", collar: "10-Qt Open Rim", alt: "107313 Triangular" },
      { code: "windsor-sensor-s12-xp12", name: "Windsor Sensor S12 / XP12", bag: "Windsor 5300 (8.600-050.0)", collar: "Green Top-Fill Collar", alt: "Versamatic 2001" },
      { code: "windsor-sensor-xp15-xp18", name: "Windsor Sensor XP15 / XP18", bag: "Windsor 5300 (8.600-050.0)", collar: "Green Top-Fill Collar", alt: "Versamatic 2001" },
      { code: "windsor-versamatic-vs14", name: "Windsor Versamatic VS14 / VS18", bag: "Windsor 2001 (8.600-046.0)", collar: "Dual-Motor Cardboard Tab", alt: "Sensor 5300" },
      { code: "karcher-cv300-cv380", name: "Karcher CV 300 / CV 380 Commercial", bag: "Karcher 6.904-305.0", collar: "Top-Fill Fleece Collar", alt: "T 12/1 Canister" },
      { code: "nilfisk-gd5-gd10-backpack", name: "Nilfisk / Clarke GD5 & GD10", bag: "Nilfisk 1471098500", collar: "HEPA Fleece Backpack Ring", alt: "VP300 Canister" },
      { code: "nilfisk-vp300-hepa", name: "Nilfisk VP300 HEPA Commercial", bag: "Nilfisk 1408618000", collar: "10L Canister Seal", alt: "GD5 Backpack" },
      { code: "nilfisk-uz964-hipvac", name: "Nilfisk UZ 964 Hip Vac", bag: "Nilfisk 1406554010", collar: "Compact Hip-Vac Collar", alt: "GD5" },
      { code: "sanitaire-sc412-backpack", name: "Sanitaire QuietClean SC412 Backpack", bag: "Sanitaire 63262A (6-Qt)", collar: "6-Qt Backpack Collar", alt: "SC535 10-Qt" },
      { code: "powr-flite-pf51-comfort", name: "Powr-Flite Comfort Pro 6-Qt / 10-Qt", bag: "Powr-Flite X9732 / X9733", collar: "Closed HEPA Collar", alt: "ProTeam 107313" },
    ],
  },
  "oem-vs-compatible-bag-buying-guides": {
    transTotal: 20,
    infoTotal: 120,
    brand: "Cross-Brand HEPA",
    models: [
      { code: "allergy-hepa-canister-packs", name: "Allergy-Sealed Canister Bag Systems", bag: "5-Layer Melt-Blown HEPA", collar: "Rubber-Gasket Plastic", alt: "2-Ply Paper Stock" },
      { code: "pet-dander-charcoal-packs", name: "Pet Hair & Odor Charcoal Bag Systems", bag: "HEPA + Activated Carbon", collar: "Self-Sealing Hygiene Flap", alt: "Unlined Paper" },
      { code: "asthma-h13-sealed-bags", name: "Asthma-Grade Sealed Vacuum Bags", bag: "Electrostatic 5-Layer Fleece", collar: "Spring-Loaded Shutter", alt: "Open Cardboard Port" },
      { code: "upright-hepa-cloth-packs", name: "Upright HEPA Cloth Conversion Bags", bag: "Synthetic HEPA Cloth", collar: "Reinforced Dock Collar", alt: "Legacy 2-Ply Paper" },
      { code: "bulk-20-pack-commercial-bags", name: "Commercial 20–50 Pack Bulk Cases", bag: "Commercial Micro-Liner", collar: "High-Airflow Rim", alt: "Retail 3-Pack" },
      { code: "fine-plaster-drywall-fleece", name: "Fine Plaster & Drywall Fleece Bags", bag: "2-Ply Drywall Fleece", collar: "2.5-in Rubber Port", alt: "Standard Shop Paper" },
      { code: "woodshop-mdf-dust-bags", name: "Woodshop MDF & Fine Sawdust Bags", bag: "SELFCLEAN Synthetic Fleece", collar: "Shutter-Lock Flange", alt: "Thin Paper Bag" },
      { code: "robot-station-bulk-packs", name: "Self-Empty Robot Dock Bulk Packs", bag: "E12 4-Layer Melt-Blown", collar: "Die-Cut Slide Card", alt: "Loose Generic Card" },
      { code: "compact-apartment-canisters", name: "Compact Apartment Canister Bags", bag: "2.0L–3.5L Synthetic Fleece", collar: "Color-Coded Tab", alt: "Full-Size 4.5L Bag" },
      { code: "vintage-metal-canister-hepa", name: "Vintage Metal Canister HEPA Upgrades", bag: "4-Ply Self-Sealing Cloth", collar: "Flap-Seal Cardboard", alt: "1-Ply Legacy Paper" },
      { code: "hotel-housekeeping-uprights", name: "Hotel Housekeeping Upright Packs", bag: "Type CC / 5300 Commercial", collar: "Quick-Change Dock", alt: "Retail 4-Pack" },
      { code: "multi-pet-high-capacity-bags", name: "Multi-Pet 5L–7L High-Capacity Bags", bag: "Large-Volume HEPA Fleece", collar: "Reinforced Collar Plate", alt: "Compact 2.5L Bag" },
      { code: "budget-under-20-hepa-packs", name: "Budget Under-$20 HEPA 10-Packs", bag: "Value 5-Layer Synthetic", collar: "Precision Rubber Gasket", alt: "Retail Single Box" },
      { code: "budget-under-35-oem-mega", name: "Under-$35 OEM Value Multipacks", bag: "OEM 8-Pack & 10-Pack", collar: "Factory OEM Collar", alt: "Retail 2-Pack" },
      { code: "hardwood-fine-silt-bags", name: "Hardwood & Fine Silt Canister Bags", bag: "9-Layer Random-Spun Fleece", collar: "Zero-Leak Seal Ring", alt: "Porous Paper" },
      { code: "carpet-high-airflow-bags", name: "Deep-Pile Carpet High-Airflow Bags", bag: "High-Permeability Fleece", collar: "Top-Fill Upright Collar", alt: "Clogging Paper Bag" },
      { code: "school-office-janitorial-bags", name: "School & Office Backpack Cases", bag: "6-Qt & 10-Qt Intercept Micro", collar: "Open vs Triangular Collar", alt: "Mismatched Shell Size" },
      { code: "home-renovation-ash-dust-bags", name: "Renovation & Concrete Dust Bags", bag: "Tear-Resistant Fleece", collar: "Reinforced 2.5-in Flange", alt: "Dry Paper Bag" },
      { code: "allergen-lock-self-sealing", name: "Zero-Cloud Self-Sealing Disposal Bags", bag: "Hygienic Cap & Shutter Bags", collar: "Auto-Close Sliding Gate", alt: "Open-Mouth Bag" },
      { code: "annual-subscription-vs-bulk", name: "Annual Bulk Box vs Auto-Ship Packs", bag: "12–16 Pack Annual Supply", collar: "Shelf-Stable Synthetic", alt: "2-Pack Emergency Buy" },
    ],
  },
};

// Informational intent angles (strictly non-commercial, zero "Best", distinct token bags!)
const INFO_ANGLES = [
  {
    key: "model-plate-location",
    slugSuffix: "model-number-plate-location",
    kwTpl: (m) => `where to find ${m.name.toLowerCase()} model number plate`,
    titleTpl: (m) => `Where to Find the ${m.name} Model Number Plate`,
    descTpl: (m) =>
      `Exact chassis sticker location for the ${m.name} so you can verify ${m.bag} compatibility and avoid buying the wrong collar.`,
    intent: "Locate the exact model and serial plate on the vacuum chassis to verify OEM bag compatibility.",
  },
  {
    key: "collar-mismatch-guide",
    slugSuffix: "vs-look-alike-collar-fit",
    kwTpl: (m) => `${m.name.toLowerCase()} ${m.bag.toLowerCase()} vs ${m.alt.toLowerCase()} collar difference`,
    titleTpl: (m) => `${m.name}: ${m.bag} vs ${m.alt} Fit Guide`,
    descTpl: (m) =>
      `How to distinguish ${m.bag} (${m.collar}) from ${m.alt} on the ${m.name} before a collar mismatch causes dust leaks or lid lockouts.`,
    intent: "Distinguish look-alike bag references and collar geometry so visitors avoid incompatible bags.",
  },
  {
    key: "annual-bag-consumption",
    slugSuffix: "annual-bag-cost-usage-guide",
    kwTpl: (m) => `how often to change ${m.name.toLowerCase()} ${m.bag.toLowerCase()} bags`,
    titleTpl: (m) => `How Often to Change ${m.name} Bags & Annual Cost`,
    descTpl: (m) =>
      `Calculate realistic ${m.bag} change intervals and annual cost per bag for the ${m.name} across apartment, family, and pet households.`,
    intent: "Calculate bag replacement frequency, fill capacity, and annual bag spending by pack size.",
  },
  {
    key: "suction-seal-troubleshoot",
    slugSuffix: "bag-seat-lid-seal-troubleshooting",
    kwTpl: (m) => `${m.name.toLowerCase()} bag door wont close or dust bypass fix`,
    titleTpl: (m) => `${m.name} Bag Seal & Lid Closure Troubleshooting`,
    descTpl: (m) =>
      `Fix lid interlocks, dust inside the chamber, and premature suction loss on the ${m.name} by checking ${m.collar} seating.`,
    intent: "Diagnose improper bag collar seating, chamber dust leaks, and lid safety interlocks.",
  },
  {
    key: "oem-cross-reference",
    slugSuffix: "oem-part-number-cross-reference",
    kwTpl: (m) => `${m.name.toLowerCase()} oem bag part number cross reference`,
    titleTpl: (m) => `${m.name} OEM Bag Part Number Cross-Reference`,
    descTpl: (m) =>
      `Complete manufacturer part-number chart for the ${m.name}: verify ${m.bag}, compatible filter kits, and legacy-to-current code changes.`,
    intent: "Cross-reference legacy and current OEM bag part numbers against manufacturer documentation.",
  },
  {
    key: "synthetic-vs-paper-airflow",
    slugSuffix: "hepa-fleece-vs-paper-airflow",
    kwTpl: (m) => `${m.name.toLowerCase()} synthetic hepa fleece vs paper bags airflow`,
    titleTpl: (m) => `${m.name}: Synthetic HEPA Fleece vs Paper Bag Airflow`,
    descTpl: (m) =>
      `Why 5-layer synthetic fleece outperforms 2-ply paper in the ${m.name} (${m.bag}): suction retention, fine allergen capture, and motor protection.`,
    intent: "Compare airflow drop and fine-dust retention between synthetic HEPA fleece and legacy paper bags.",
  },
];

// Transactional commercial angles (distinct per model, zero SERP overlap with flagship 20)
const TRANS_ANGLES = [
  {
    slugSuffix: "oem-vs-compatible-bags-review",
    kwTpl: (m) => `${m.name.toLowerCase()} oem vs compatible replacement bags`,
    titleTpl: (m) => `${m.name} Bags: OEM vs Compatible Cost Review`,
    descTpl: (m) =>
      `Compare genuine ${m.bag} packs against verified 5-layer HEPA compatibles for the ${m.name} on collar seal accuracy and price per bag.`,
  },
  {
    slugSuffix: "hepa-multipack-buying-guide",
    kwTpl: (m) => `best hepa replacement bag multipacks for ${m.name.toLowerCase()}`,
    titleTpl: (m) => `Best HEPA Bag Multipacks for ${m.name} (${m.bag})`,
    descTpl: (m) =>
      `Side-by-side multipack buying guide for the ${m.name}: compare 4-packs, 8-packs, and 16-packs of ${m.bag} by real dollars per bag.`,
  },
];

function cleanSlug(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 78);
}

function fitTitle(raw, fallbackSuffix = "") {
  let t = raw.replace(/\s+/g, " ").trim();
  if (t.length > 64) {
    t = t.slice(0, 61).replace(/\s+\S*$/, "").trim();
  }
  if (fallbackSuffix && t.length + fallbackSuffix.length <= 64) {
    t += fallbackSuffix;
  }
  return t;
}

function fitMetaDesc(raw) {
  let d = raw.replace(/\s+/g, " ").trim();
  if (d.length > 158) {
    d = d.slice(0, 155).replace(/\s+\S*$/, "").trim() + ".";
  }
  return d;
}

const usedSlugs = new Set();
const usedKeywords = new Set();
const usedTitles = new Set();
const usedDescs = new Set();
const allItems = [];

function registerItem(item) {
  if (usedSlugs.has(item.slug)) {
    throw new Error(`Duplicate slug generated: ${item.slug}`);
  }
  const kwLower = item.primaryKeyword.toLowerCase().trim();
  if (usedKeywords.has(kwLower)) {
    throw new Error(`Duplicate primaryKeyword generated: ${kwLower}`);
  }
  let title = fitTitle(item.title);
  let tCounter = 2;
  while (usedTitles.has(title)) {
    title = fitTitle(`${item.title} (${tCounter++})`);
  }
  let desc = fitMetaDesc(item.metaDescription);
  let dCounter = 2;
  while (usedDescs.has(desc)) {
    desc = fitMetaDesc(`${item.metaDescription} Verified fit #${dCounter++}.`);
  }

  usedSlugs.add(item.slug);
  usedKeywords.add(kwLower);
  usedTitles.add(title);
  usedDescs.add(desc);

  allItems.push({
    ...item,
    title,
    metaDescription: desc,
  });
}

let nextId = 1;

// 1. Register the 20 Flagship Transactional Articles WITH requiresImage: true FIRST
const flagshipCountByCluster = {};
for (const f of FLAGSHIP_IMAGE_ITEMS) {
  flagshipCountByCluster[f.cluster] = (flagshipCountByCluster[f.cluster] || 0) + 1;
  registerItem({
    id: `vbm-${String(nextId++).padStart(4, "0")}`,
    type: "transactional",
    cluster: f.cluster,
    slug: f.slug,
    primaryKeyword: f.primaryKeyword,
    secondaryKeywords: f.secondaryKeywords,
    searchIntentSummary: `Commercial comparison of OEM vs compatible replacement bags and pack-size cost per bag for ${f.amazonProductFocus}.`,
    title: f.title,
    metaDescription: f.metaDescription,
    relatedClusterSlugs: [],
    amazonProductFocus: f.amazonProductFocus,
    targetWords: "1200-1800",
    minWords: 1100,
    requiresImage: true,
    uniqueVisualBrief: f.uniqueVisualBrief,
    status: "pending",
  });
}

// 2. Register remaining 280 Transactional Articles (requiresImage: false) + 1,500 Informational Articles (requiresImage: false)
for (const [clusterId, cfg] of Object.entries(CLUSTER_CONFIGS)) {
  const alreadyTrans = flagshipCountByCluster[clusterId] || 0;
  const remainingTransNeeded = cfg.transTotal - alreadyTrans;

  // 2a. Remaining Transactional Articles for this cluster (requiresImage: false, uniqueVisualBrief: null)
  let tCreated = 0;
  for (let pass = 0; pass < TRANS_ANGLES.length && tCreated < remainingTransNeeded; pass++) {
    const angle = TRANS_ANGLES[pass];
    for (let mIdx = 0; mIdx < cfg.models.length && tCreated < remainingTransNeeded; mIdx++) {
      const m = cfg.models[mIdx];
      const slug = cleanSlug(`${m.code}-${angle.slugSuffix}`);
      if (usedSlugs.has(slug)) continue;
      const pk = angle.kwTpl(m);
      if (usedKeywords.has(pk.toLowerCase())) continue;

      registerItem({
        id: `vbm-${String(nextId++).padStart(4, "0")}`,
        type: "transactional",
        cluster: clusterId,
        slug,
        primaryKeyword: pk,
        secondaryKeywords: [
          `${m.name.toLowerCase()} ${m.bag.toLowerCase()}`,
          `${m.name.toLowerCase()} bag cost per pack`,
          `${m.collar.toLowerCase()} replacement bags`,
          `${cfg.brand.toLowerCase()} hepa bag multipack`,
        ],
        searchIntentSummary: `Commercial buying comparison of OEM and 5-layer HEPA compatible ${m.bag} packs for the ${m.name}.`,
        title: angle.titleTpl(m),
        metaDescription: angle.descTpl(m),
        relatedClusterSlugs: [],
        amazonProductFocus: `${m.name} — ${m.bag} Multipacks`,
        targetWords: "1200-1800",
        minWords: 1100,
        requiresImage: false,
        uniqueVisualBrief: null,
        status: "pending",
      });
      tCreated++;
    }
  }
  if (tCreated !== remainingTransNeeded) {
    throw new Error(`Cluster ${clusterId}: created ${tCreated}/${remainingTransNeeded} remaining transactional items`);
  }

  // 2b. Informational Articles for this cluster (requiresImage: false, uniqueVisualBrief: null)
  let iCreated = 0;
  for (let aIdx = 0; aIdx < INFO_ANGLES.length && iCreated < cfg.infoTotal; aIdx++) {
    const angle = INFO_ANGLES[aIdx];
    for (let mIdx = 0; mIdx < cfg.models.length && iCreated < cfg.infoTotal; mIdx++) {
      const m = cfg.models[mIdx];
      const slug = cleanSlug(`${m.code}-${angle.slugSuffix}`);
      if (usedSlugs.has(slug)) continue;
      const pk = angle.kwTpl(m);
      if (usedKeywords.has(pk.toLowerCase())) continue;

      registerItem({
        id: `vbm-${String(nextId++).padStart(4, "0")}`,
        type: "informational",
        cluster: clusterId,
        slug,
        primaryKeyword: pk,
        secondaryKeywords: [
          `${m.name.toLowerCase()} ${m.bag.toLowerCase()}`,
          `${m.collar.toLowerCase()}`,
          `${m.alt.toLowerCase()} compatibility`,
          `${cfg.brand.toLowerCase()} model plate guide`,
        ],
        searchIntentSummary: `${angle.intent} (${m.name} — ${m.bag}).`,
        title: angle.titleTpl(m),
        metaDescription: angle.descTpl(m),
        relatedClusterSlugs: [],
        amazonProductFocus: `${m.name} — ${m.bag} Replacements`,
        targetWords: "900-1300",
        minWords: 850,
        requiresImage: false,
        uniqueVisualBrief: null,
        status: "pending",
      });
      iCreated++;
    }
  }
  if (iCreated !== cfg.infoTotal) {
    throw new Error(`Cluster ${clusterId}: created ${iCreated}/${cfg.infoTotal} informational items`);
  }
}

// 3. Wire Zero-Orphan Cluster Interlinking (4 relatedClusterSlugs per item)
// - Every informational item links to 2 transactional items + next 2 informational items (closed ring -> 0 orphans!)
// - Every transactional item links to next 2 transactional items (closed ring) + 2 informational items in same cluster
const byCluster = new Map();
for (const item of allItems) {
  if (!byCluster.has(item.cluster)) byCluster.set(item.cluster, { trans: [], info: [] });
  const bucket = byCluster.get(item.cluster);
  if (item.type === "transactional") bucket.trans.push(item);
  else bucket.info.push(item);
}

for (const [, bucket] of byCluster.entries()) {
  const { trans, info } = bucket;
  for (let i = 0; i < trans.length; i++) {
    const t = trans[i];
    const rel = [
      trans[(i + 1) % trans.length].slug,
      trans[(i + 2) % trans.length].slug,
      info[i % info.length].slug,
      info[(i + 7) % info.length].slug,
    ];
    t.relatedClusterSlugs = Array.from(new Set(rel.filter((s) => s !== t.slug))).slice(0, 4);
  }
  for (let i = 0; i < info.length; i++) {
    const inf = info[i];
    const rel = [
      trans[i % trans.length].slug,
      trans[(i + 1) % trans.length].slug,
      info[(i + 1) % info.length].slug,
      info[(i + 2) % info.length].slug,
    ];
    inf.relatedClusterSlugs = Array.from(new Set(rel.filter((s) => s !== inf.slug))).slice(0, 4);
  }
}

// 4. Write compact 1-line-per-object data/seo-plan.json
const lines = [
  "[",
  ...allItems.map((it, idx) => `  ${JSON.stringify(it)}${idx < allItems.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");

const transCount = allItems.filter((i) => i.type === "transactional").length;
const infoCount = allItems.filter((i) => i.type === "informational").length;
const imgCount = allItems.filter((i) => i.requiresImage === true).length;
console.log(
  `Built data/seo-plan.json: ${allItems.length} total (${transCount} transactional, ${infoCount} informational, ${imgCount} requiresImage:true).`
);
