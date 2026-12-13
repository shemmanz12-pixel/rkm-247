// src/townConfig.ts

export interface TownData {
  name: string;
  phone: string;
  landmark: string;
  road: string;
  postcodes: string[];
  description: string;
  mapSrc: string;
  housingTypes: string[];
  commonProblems: string[];
  drainageTypes: string[];
  propertyAgeProfile: string;
  commercialAreas: string[];
  nearbyAreas: string[];
  nearbyVillages: string[];
  soilType: string;
  floodRisk: string;
  insuranceNotes: string;
  typicalCallouts: string[];
  authorityParagraphs: string[];
  // === Advanced SEO & Schema Attributes ===
  metaTitle: string;
  metaDescription: string;
  geoCoordinates: { lat: number; lng: number };
  hubTown?: string;
  customFAQ: { question: string; answer: string }[];
}

const MAIN_MAP_LINK = "https://www.google.com/maps/search/?api=1&query=Atherstone+CV9";

// Postcode centre coordinate lookup for accurate Google Local Schema
const POSTCODE_COORDS: Record<string, { lat: number; lng: number }> = {
  "CV9":  { lat: 52.5781, lng: -1.5421 },
  "CV10": { lat: 52.5360, lng: -1.4910 },
};

// Deterministic hash helper to vary paragraph templates cleanly across towns
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function buildTown(
  data: Partial<TownData> & { name: string; phone: string; landmark: string; road: string; postcodes: string[] }
): TownData {
  const primaryPostcode = data.postcodes[0] ? data.postcodes[0].split(" ")[0] : "CV9";
  const housingStr = data.housingTypes ? data.housingTypes[0].toLowerCase() : "older village cottages and modern family homes";
  const problemStr = data.commonProblems ? data.commonProblems[0].toLowerCase() : "blocked outside drains, overflowing manholes, and internal toilet or sink blockages";
  const soilStr = data.soilType ? data.soilType.toLowerCase() : "clay soil prone to seasonal movement and tree root ingress";
  const hubName = data.hubTown || "Atherstone";

  const coords = POSTCODE_COORDS[primaryPostcode] || { lat: 52.5781, lng: -1.5421 };

  const metaTitle =
    data.metaTitle ||
    `Blocked Drains ${data.name} (${data.postcodes.join(', ')}) | No2 Drainage Experts 24/7`;
  const metaDescription =
    data.metaDescription ||
    `24/7 local drain unblocking, high-pressure water jetting, CCTV drain surveys & root cutting in ${data.name}. Fixed upfront rates, £0 call-out fee & pay on completion. Call ${data.phone}.`;

  // Natural, human-written local authority paragraphs (3 distinct variants)
  const templateVariant = hashString(data.name) % 3;
  let defaultParagraphs: string[] = [];

  if (templateVariant === 0) {
    defaultParagraphs = [
      `Our local drainage engineers cover ${data.name} 24 hours a day, 365 days a year—helping homeowners, landlords, and commercial sites along ${data.road} and surrounding streets with ${problemStr}.`,
      `With mobile drainage vans operating near ${data.landmark} across ${data.postcodes.join(' and ')}, we carry high-pressure water jetting units, mechanical root cutters, and HD CCTV drain cameras to resolve the blockage on the first visit.`
    ];
  } else if (templateVariant === 1) {
    defaultParagraphs = [
      `When an outside drain overflows or an internal toilet blocks in ${data.name}, you need a genuine local drainage specialist rather than a national call centre. We regularly attend callouts near ${data.landmark} and along ${data.road}, offering fixed upfront quotes and pay-on-completion peace of mind.`,
      `Properties across ${data.postcodes.join(' and ')} include ${housingStr}, where ${soilStr} can crack or displace older clay pipework. We clear blockages fast with water jetting and confirm the pipe is clear with HD CCTV.`
    ];
  } else {
    defaultParagraphs = [
      `No2 Drainage Experts provides fast 60–90 minute response across ${data.name} (${data.postcodes[0]}) for blocked drains, internal blockages, high-pressure jetting, and structural drain relining—with zero call-out fees.`,
      `From clearing stubborn tree root ingress and grease build-up around ${data.road} to carrying out full HD CCTV drain surveys near ${data.landmark}, our fully insured local engineers get your drainage flowing again without disruption.`
    ];
  }

  const defaultFAQ = [
    {
      question: `How fast can a drainage engineer arrive in ${data.name}?`,
      answer: `We have local drainage engineers covering ${data.name} and the ${data.postcodes.join(', ')} area 24/7, with typical arrival times of 60 to 90 minutes for urgent drain unblocking emergencies.`
    },
    {
      question: `Do you charge a call-out fee in ${data.name}?`,
      answer: `No. We charge £0 call-out fees across ${data.name}. You receive a clear, fixed upfront quote before any work begins, and you only pay once the blockage is cleared.`
    },
    {
      question: `Do you carry high-pressure jetting, root cutters, and CCTV cameras?`,
      answer: `Yes. Our vans arrive equipped with high-pressure water jetting units, electro-mechanical root cutting heads, and HD CCTV drain survey cameras to diagnose, clear, and inspect your drains in one visit.`
    }
  ];

  return {
    name: data.name,
    phone: data.phone,
    landmark: data.landmark,
    road: data.road,
    postcodes: data.postcodes,
    description:
      data.description ||
      `24/7 local drain unblocking, high-pressure water jetting, CCTV drain surveys, root cutting & drain relining across ${data.name} (${data.postcodes.join(', ')}). Fixed upfront rates & £0 call-out fee.`,
    mapSrc: data.mapSrc || MAIN_MAP_LINK,
    housingTypes: data.housingTypes || ["Period Village Cottages", "Semi-Detached Family Homes", "Modern Residential Estates"],
    commonProblems: data.commonProblems || ["Blocked outside drains & manholes", "Tree root ingress in clay pipes", "Internal toilet, sink & bath blockages"],
    drainageTypes: data.drainageTypes || ["Older Clay & Pitch Fibre Drains", "Modern PVC Drainage Systems"],
    propertyAgeProfile: data.propertyAgeProfile || "Older clay and pitch fibre drains in historic properties, plus modern PVC estates.",
    commercialAreas: data.commercialAreas || [`${data.name} Local Businesses`, "Pubs, Shops, Farms & Commercial Sites"],
    nearbyAreas: data.nearbyAreas || [hubName, "Nuneaton", "North Warwickshire"],
    nearbyVillages: data.nearbyVillages || ["atherstone", "mancetter", "baddesley-ensor", "grendon", "ansley", "arley", "nuneaton"],
    soilType: data.soilType || "Clay soil prone to seasonal ground movement and tree root ingress.",
    floodRisk: data.floodRisk || "Low general risk; surface water gully pooling during heavy downpours.",
    insuranceNotes: data.insuranceNotes || "Full HD CCTV footage and written drainage reports provided for homebuyers and insurance claims.",
    typicalCallouts: data.typicalCallouts || ["Blocked outside drains & manholes", "Internal toilet & sink unblocking", "High-pressure water jetting", "HD CCTV drain surveys & relining"],
    authorityParagraphs: data.authorityParagraphs || defaultParagraphs,
    metaTitle,
    metaDescription,
    geoCoordinates: data.geoCoordinates || coords,
    hubTown: hubName,
    customFAQ: data.customFAQ || defaultFAQ
  };
}

export const towns: Record<string, TownData> = {
  // ==========================================
  // === CV9 & CV10 LOCATIONS (A-Z) ===========
  // ==========================================
  'ansley': buildTown({ name: "Ansley", phone: "01827 802163", landmark: "St Laurence Church", road: "Birmingham Road", postcodes: ["CV10 9", "CV9 2"] }),
  'arley': buildTown({ name: "Arley", phone: "01827 802163", landmark: "Arley Community Centre", road: "Gun Hill", postcodes: ["CV7 8", "CV9 2"] }),
  'astley': buildTown({ name: "Astley", phone: "01827 802163", landmark: "Astley Castle", road: "Astley Lane", postcodes: ["CV10 7", "CV9 2"] }),
  'atherstone': buildTown({ name: "Atherstone", phone: "01827 802163", landmark: "Atherstone Market Square", road: "Long Street", postcodes: ["CV9 1", "CV9 2"] }),
  'baddesley-ensor': buildTown({ name: "Baddesley Ensor", phone: "01827 802163", landmark: "Baddesley Common", road: "New Street", postcodes: ["CV9 2"] }),
  'baxterley': buildTown({ name: "Baxterley", phone: "01827 802163", landmark: "The Rose & Crown", road: "Main Road", postcodes: ["CV9 2"] }),
  'bentley': buildTown({ name: "Bentley", phone: "01827 802163", landmark: "Bentley Woods", road: "Bentley Common", postcodes: ["CV9 2"] }),
  'caldecote': buildTown({ name: "Caldecote", phone: "01827 802163", landmark: "Caldecote Hall", road: "Weddington Road", postcodes: ["CV10 0"] }),
  'grendon': buildTown({ name: "Grendon", phone: "01827 802163", landmark: "Grendon Community Centre", road: "Watling Street", postcodes: ["CV9 2"] }),
  'mancetter': buildTown({ name: "Mancetter", phone: "01827 802163", landmark: "St Peter's Church", road: "Manor Road", postcodes: ["CV9 1"] }),
  'nuneaton': buildTown({ name: "Nuneaton", phone: "01827 802163", landmark: "Nuneaton Town Centre", road: "Weddington Road", postcodes: ["CV10 0", "CV10 7", "CV10 8", "CV10 9"] }),
};

// =========================================================
// === HELPER EXPORTS FOR PAGE RENDERING & SCHEMA GENERATION
// =========================================================

export function generateLocalBusinessSchema(
  town: TownData,
  siteDomain: string = "https://no2experts.co.uk",
  serviceSlug: string = "blocked-drains"
) {
  const townSlug = town.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const primaryPostcode = town.postcodes[0] || "CV9 1";

  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "EmergencyService"],
    "name": `No2 Drainage Experts ${town.name}`,
    "url": `${siteDomain}/${serviceSlug}/${townSlug}/`,
    "telephone": town.phone,
    "priceRange": "££",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": town.geoCoordinates.lat,
      "longitude": town.geoCoordinates.lng
    },
    "areaServed": town.postcodes.map((pc) => ({
      "@type": "AdministrativeArea",
      "name": `${town.name} (${pc})`
    })),
    "description": town.description,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": town.name,
      "addressRegion": "Warwickshire",
      "postalCode": primaryPostcode,
      "addressCountry": "GB"
    }
  };
}

export function getTownSEO(slug: string, serviceSlug: string = "blocked-drains") {
  const town = towns[slug];
  if (!town) return null;
  return {
    title: town.metaTitle,
    description: town.metaDescription,
    canonical: `/${serviceSlug}/${slug}/`,
    schema: generateLocalBusinessSchema(town, "https://no2experts.co.uk", serviceSlug)
  };
}