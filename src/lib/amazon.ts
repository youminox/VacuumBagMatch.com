export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType: "oem-pack" | "hepa-compatible" | "bulk-value" | "robot-dock" | "workshop";
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
  estimatedPrice?: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & International (US): amazon.com with tag=charlielingan-20
 * - Spain & Europe (ES): amazon.es with tag=charlielingan-21
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const VACUUM_BAG_CATALOG: Record<string, AmazonProductRecommendation> = {
  MIELE_GN_XL: {
    id: "miele-gn-hyclean-xl",
    badge: "Verified OEM Blue Collar",
    title: "Miele GN AirClean 3D Efficiency Bags (XL 8-Pack & 16-Pack)",
    subtitle:
      "Original blue self-sealing collar bags for Complete C3, Complete C2, Classic C1, S8, S5, and S2 canisters.",
    features: [
      "99.9% dust retention with spring-loaded hygiene shutter when opening the lid",
      "XL 8-pack & 16-pack boxes lower per-bag cost by 20%–32% vs 4-packs",
      "Includes matched pre-motor protection and Super AirClean exhaust filters",
    ],
    categoryType: "oem-pack",
    queryUS: "Miele GN AirClean 3D Efficiency vacuum bags 10123210 multipack",
    queryES: "Miele bolsas GN HyClean 3D Efficiency originales pack",
    ctaLabel: "Check Pack Prices on Amazon",
    estimatedPrice: "$22–$54",
  },
  KENMORE_Q_53292: {
    id: "kenmore-q-53292-hepa",
    badge: "Best Canister HEPA Fit",
    title: "Kenmore Type Q / C 53292 HEPA Cloth Canister Bags",
    subtitle:
      "Multi-layer synthetic HEPA cloth replacement bags for Kenmore 200, 400, 600, 700, 800 & Elite canisters.",
    features: [
      "Precision cardboard/rubber gasket collar prevents fine dust bypass into the motor",
      "Holds 3x more fine dander than legacy 5055 paper bags without suction drop",
      "6-pack and 12-pack bundles bring cost per bag under $2.20",
    ],
    categoryType: "hepa-compatible",
    queryUS: "Kenmore Type Q C 53292 HEPA cloth vacuum bags multipack",
    queryES: "bolsas aspiradora Kenmore Type Q 53292 HEPA",
    ctaLabel: "Compare Pack Sizes on Amazon",
    estimatedPrice: "$15–$29",
  },
  SEBO_ULTRA_BAG: {
    id: "sebo-ultra-bag-box",
    badge: "German Filterbox Standard",
    title: "Sebo Ultra-Bag 8-Pack Filterbox (Felix 7029ER / Airbelt K & E)",
    subtitle:
      "Genuine 3-layer electrostatic fleece bags with snap-on hygiene cap for mess-free disposal.",
    features: [
      "Top-fill airflow geometry maintains full lift until the bag is completely packed",
      "Exact OEM green/orange collar fit protects Sebo warranty and bag-full sensor",
      "Available as 8-pack boxes or full Service Boxes with hospital-grade S-Class filters",
    ],
    categoryType: "oem-pack",
    queryUS: "Sebo genuine Ultra-Bag 8 pack 7029ER 6629AM 5093AM",
    queryES: "Sebo bolsas originales Ultra-Bag 8 pack",
    ctaLabel: "Check OEM Boxes on Amazon",
    estimatedPrice: "$29–$39",
  },
  ORECK_CC_HEPA: {
    id: "oreck-type-cc-ccpk8oh",
    badge: "Saniseal Pet & Odor Control",
    title: "Oreck Type CC HEPA Odor-Fighting Bags (CCPK8OH 8-Pack & Bulk)",
    subtitle:
      "5-layer HEPA + charcoal filtration bags for Oreck XL, XL21, Elevate, and Commercial XL2100RHS uprights.",
    features: [
      "Automatic Saniseal collar locks dust inside the moment you pull the bag off the dock",
      "Activated charcoal inner layer neutralizes pet and carpet odors between changes",
      "Bulk 16-pack and 25-pack cartons drop commercial per-bag cost below $1.35",
    ],
    categoryType: "bulk-value",
    queryUS: "Oreck Type CC CCPK8OH HEPA vacuum bags multipack",
    queryES: "Oreck Type CC bolsas aspiradora HEPA",
    ctaLabel: "Check Price Per Bag on Amazon",
    estimatedPrice: "$19–$36",
  },
  HOOVER_YZ_HEPA: {
    id: "hoover-type-yz-ah10040",
    badge: "AllergenBlock HEPA Upgrade",
    title: "Hoover Type Y & Type Z HEPA Replacement Bags (AH10040)",
    subtitle:
      "Genuine and 5-layer melt-blown compatible HEPA bags for Hoover WindTunnel, Tempo, and T-Series uprights.",
    features: [
      "Captures 99.97% of dust and pollen down to 0.3 microns versus standard paper Type Y",
      "Reinforced collar seal prevents collar tearing during high-suction carpet passes",
      "6-pack and 10-pack options cut per-bag spending by up to 40%",
    ],
    categoryType: "hepa-compatible",
    queryUS: "Hoover Type Y Z HEPA vacuum bags AH10040 multipack",
    queryES: "Hoover Type Y Z bolsas aspiradora HEPA",
    ctaLabel: "Compare Packs on Amazon",
    estimatedPrice: "$14–$26",
  },
  KIRBY_F_STYLE: {
    id: "kirby-micron-magic-f-style",
    badge: "Universal F-Style / Twist",
    title: "Kirby Micron Magic HEPA Cloth Bags (204814 / 204811 6-Pack)",
    subtitle:
      "OEM HEPA filtration cloth bags engineered for Kirby Avalir 2, Avalir, Sentria II, Sentria, and G-Series.",
    features: [
      "Color-coded F-Style collar locks securely onto Avalir and Sentria fill tubes",
      "High-airflow woven synthetic media preserves Kirby's heavy carpet agitation lift",
      "6-pack and 12-pack multipacks deliver the lowest verified per-bag price",
    ],
    categoryType: "oem-pack",
    queryUS: "Kirby Micron Magic HEPA bags 204814 6 pack",
    queryES: "Kirby bolsas HEPA originales Micron Magic 204814",
    ctaLabel: "Check Kirby Packs on Amazon",
    estimatedPrice: "$22–$42",
  },
  ROBOT_CLEAN_BASE: {
    id: "robot-clean-base-multipack",
    badge: "Self-Empty Dock Value",
    title: "Roomba Clean Base & Roborock Self-Empty Dock Bags (12-Pack)",
    subtitle:
      "Tight-tolerance sliding-card dust bags engineered to pass optical dock sensors without air leaks.",
    features: [
      "Precision die-cut plastic slide card seals automatically on removal",
      "4-layer melt-blown fleece holds 30–60 days of fine dust and pet hair per bag",
      "12-pack and 16-pack refills cut cost per bag to $1.10–$1.85 vs OEM 3-packs",
    ],
    categoryType: "robot-dock",
    queryUS: "Roomba Clean Base replacement bags i7 j7 s9 multipack",
    queryES: "bolsas base autovaciado Roomba Roborock pack 12",
    ctaLabel: "Compare Dock Packs on Amazon",
    estimatedPrice: "$16–$28",
  },
  SHOP_VAC_FLEECE: {
    id: "shop-vac-fleece-drywall",
    badge: "Fine Drywall & Sawdust",
    title: "High-Efficiency Fleece Shop Vacuum Bags (Shop-Vac & Ridgid)",
    subtitle:
      "Tear-resistant fine-dust collection bags for 5–8 gal and 10–16 gal wet/dry workshop drums.",
    features: [
      "Keeps drywall gypsum and MDF dust out of the pleated cartridge filter",
      "Thickened rubber inlet gasket prevents blow-off during heavy debris pickup",
      "6-pack and 10-pack workshop boxes reduce cost per cleanout dramatically",
    ],
    categoryType: "workshop",
    queryUS: "Shop-Vac Ridgid VF3502 high efficiency fine dust bags multipack",
    queryES: "bolsas aspirador taller polvo fino Shop-Vac Ridgid",
    ctaLabel: "Check Workshop Packs on Amazon",
    estimatedPrice: "$18–$34",
  },
  HENRY_HEPAFLO: {
    id: "numatic-henry-hepaflo-nvm1ch",
    badge: "Commercial Grade Standard",
    title: "Numatic Henry / Hetty Genuine HepaFlo NVM-1CH Bags (10-Pack)",
    subtitle:
      "Authentic triple-layer HepaFlo bags (Part #604015) with self-sealing tab for Henry 160, 200, Hetty, and James.",
    features: [
      "9-liter / 6-liter commercial capacity resists tearing under heavy grit",
      "Genuine rubber-rimmed collar prevents fine dust bypass onto the Tritex filter",
      "10-pack and 20-pack trade boxes deliver sub-$1.60 per bag economics",
    ],
    categoryType: "bulk-value",
    queryUS: "Numatic Henry HepaFlo NVM-1CH 604015 vacuum bags 10 pack",
    queryES: "Numatic Henry bolsas HepaFlo NVM-1CH originales 10 pack",
    ctaLabel: "Check Trade Packs on Amazon",
    estimatedPrice: "$17–$32",
  },
  HEPA_CROSS_BRAND: {
    id: "hepa-5-layer-multipack-value",
    badge: "Lowest Cost Per Bag",
    title: "5-Layer Melt-Blown Synthetic HEPA Vacuum Bag Multipacks",
    subtitle:
      "Model-verified synthetic fleece replacement packs with rubber collar gaskets for allergy-prone homes.",
    features: [
      "Maintains strong suction up to 90% bag capacity unlike 2-ply paper bags",
      "5-layer micro-filtration traps 99.97% of pet dander, pollen, and fine dust",
      "Bulk 10–16 pack sizing saves 35%–55% annually over retail 3-pack refills",
    ],
    categoryType: "bulk-value",
    queryUS: "HEPA synthetic vacuum cleaner replacement bags multipack",
    queryES: "bolsas aspiradora sinteticas HEPA pack ahorro",
    ctaLabel: "Browse Verified Packs on Amazon",
    estimatedPrice: "$15–$30",
  },
};

export const CLUSTER_PRODUCT_DEFAULTS: Record<string, AmazonProductRecommendation> = {
  "miele-vacuum-bags": VACUUM_BAG_CATALOG.MIELE_GN_XL,
  "kenmore-canister-upright-bags": VACUUM_BAG_CATALOG.KENMORE_Q_53292,
  "sebo-riccar-simplicity-bags": VACUUM_BAG_CATALOG.SEBO_ULTRA_BAG,
  "oreck-commercial-upright-bags": VACUUM_BAG_CATALOG.ORECK_CC_HEPA,
  "hoover-eureka-bissell-bags": VACUUM_BAG_CATALOG.HOOVER_YZ_HEPA,
  "kirby-rainbow-filterqueen-classic": VACUUM_BAG_CATALOG.KIRBY_F_STYLE,
  "robot-vacuum-self-empty-bags": VACUUM_BAG_CATALOG.ROBOT_CLEAN_BASE,
  "shop-vac-wet-dry-dust-bags": VACUUM_BAG_CATALOG.SHOP_VAC_FLEECE,
  "commercial-backpack-janitorial-bags": VACUUM_BAG_CATALOG.HENRY_HEPAFLO,
  "oem-vs-compatible-bag-buying-guides": VACUUM_BAG_CATALOG.HEPA_CROSS_BRAND,
};

export function getClusterAmazonProduct(clusterId: string): AmazonProductRecommendation {
  return CLUSTER_PRODUCT_DEFAULTS[clusterId] || VACUUM_BAG_CATALOG.HEPA_CROSS_BRAND;
}
