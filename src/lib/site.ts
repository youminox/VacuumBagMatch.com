export const SITE_NAME = "VacuumBagMatch";
export const SITE_DOMAIN = "VacuumBagMatch.com";
export const SITE_URL = "https://vacuumbagmatch.com";
export const SITE_TAGLINE =
  "Exact Vacuum Bag Finder, OEM Cross-Reference & Cost-Per-Bag Calculator";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const INFO_PER_HUB_PAGE = 30;
export const MAX_PROJECT_IMAGES = 20;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
  imageTarget: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "miele-vacuum-bags",
    name: "Miele Vacuum Bag Compatibility (GN, FJM, TU, KK & U)",
    shortName: "Miele Bags",
    eyebrow: "HyClean 3D & Collar Codes",
    description:
      "Verified OEM part numbers, blue GN vs red FJM collar geometry, Classic C1 to Complete C3 cross-references, and real cost-per-bag pack comparisons.",
    transactionalTarget: 35,
    informationalTarget: 165,
    imageTarget: 2,
  },
  {
    id: "kenmore-canister-upright-bags",
    name: "Kenmore Canister & Upright Bags (Type Q, C, O, U & L)",
    shortName: "Kenmore Bags",
    eyebrow: "Type Q/C 53292 & Type O",
    description:
      "Decode 116. and 125. Kenmore model numbers, verify Type Q vs Type C cardboard mounts, and compare OEM HEPA cloth packs against aftermarket alternatives.",
    transactionalTarget: 35,
    informationalTarget: 165,
    imageTarget: 2,
  },
  {
    id: "sebo-riccar-simplicity-bags",
    name: "Sebo, Riccar & Simplicity Filterbox & HEPA Bag Systems",
    shortName: "Sebo & Riccar",
    eyebrow: "Ultra-Bag & Tandem Air",
    description:
      "Exact Filterbox codes for Sebo Felix, Dart, Airbelt K/E/D, X-Series, plus Riccar SupraLite/Vibrance and Simplicity Allergy HEPA collar verification.",
    transactionalTarget: 30,
    informationalTarget: 150,
    imageTarget: 2,
  },
  {
    id: "oreck-commercial-upright-bags",
    name: "Oreck XL, Magnesium, Commercial & Pod Bag Systems",
    shortName: "Oreck Bags",
    eyebrow: "Type CC, Type LW & Commercial",
    description:
      "Distinguish Saniseal Type CC from Type LW docks, locate Oreck baseplate serial stamps, and calculate housekeeping cost-per-bag on 8-pack vs 25-pack cartons.",
    transactionalTarget: 30,
    informationalTarget: 150,
    imageTarget: 2,
  },
  {
    id: "hoover-eureka-bissell-bags",
    name: "Hoover, Eureka, Sanitaire & Bissell Domestic Bags",
    shortName: "Hoover, Eureka & Bissell",
    eyebrow: "Type Y/Z, Style MM & Zing",
    description:
      "Resolve Hoover Type Y vs Type Z overlaps, Eureka Mighty Mite Style MM vs Style C collars, Bissell Style 7 & Zing 2154A fit checks, and HEPA upgrades.",
    transactionalTarget: 35,
    informationalTarget: 165,
    imageTarget: 2,
  },
  {
    id: "kirby-rainbow-filterqueen-classic",
    name: "Kirby, Electrolux/Aerus & Classic Canister Bags",
    shortName: "Kirby & Electrolux",
    eyebrow: "F-Style vs Twist & Style C",
    description:
      "Identify Kirby F-Style locking tabs vs Generation Twist adapters, Electrolux/Aerus Style C 4-ply self-sealing collars, and FilterQueen cone replacements.",
    transactionalTarget: 25,
    informationalTarget: 135,
    imageTarget: 2,
  },
  {
    id: "robot-vacuum-self-empty-bags",
    name: "Robot Vacuum Self-Empty Dock Bags (Roomba, Roborock, Shark, Dreame)",
    shortName: "Robot Dock Bags",
    eyebrow: "Clean Base & Omni Stations",
    description:
      "Match self-emptying dock model plates, optical sensor slide-cards, and bulk dust-bag cost per month for Roomba i/j/s, Roborock, Dreame, Ecovacs, and Shark.",
    transactionalTarget: 35,
    informationalTarget: 165,
    imageTarget: 2,
  },
  {
    id: "shop-vac-wet-dry-dust-bags",
    name: "Wet/Dry Shop Vacuum & Workshop Dust Extractor Bags",
    shortName: "Shop & Workshop",
    eyebrow: "Drywall Fleece & Drum Size",
    description:
      "Match drum gallon capacity and inlet port diameter for Shop-Vac Type E/H & F/I, Ridgid VF3501–VF3503, Craftsman, DeWalt, and Festool CT dust extractors.",
    transactionalTarget: 30,
    informationalTarget: 150,
    imageTarget: 2,
  },
  {
    id: "commercial-backpack-janitorial-bags",
    name: "Commercial Backpack, Numatic Henry, ProTeam & Windsor Bags",
    shortName: "Commercial & Henry",
    eyebrow: "HepaFlo & Intercept Micro",
    description:
      "Facility-grade compatibility charts for Numatic Henry/Hetty NVM-1CH, ProTeam Super CoachVac 6qt/10qt, Nilfisk/Clarke GD5, and Windsor Sensor XP12.",
    transactionalTarget: 25,
    informationalTarget: 135,
    imageTarget: 2,
  },
  {
    id: "oem-vs-compatible-bag-buying-guides",
    name: "OEM vs Compatible HEPA Media & Bulk Cost-Per-Bag Guides",
    shortName: "OEM vs Compatible",
    eyebrow: "Lab Specs & Pack Value",
    description:
      "Cross-brand comparisons of 5-layer melt-blown synthetic HEPA vs 2-ply paper airflow drop, collar gasket tolerances, allergy sealing, and bulk pack value.",
    transactionalTarget: 20,
    informationalTarget: 120,
    imageTarget: 2,
  },
];

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
