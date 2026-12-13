const g = "https://www.google.com/maps/search/?api=1&query=Atherstone+CV9", h = {
  CV9: { lat: 52.5781, lng: -1.5421 },
  CV10: { lat: 52.536, lng: -1.491 }
};
function y(e) {
  let r = 0;
  for (let s = 0; s < e.length; s++)
    r = (r << 5) - r + e.charCodeAt(s), r |= 0;
  return Math.abs(r);
}
function o(e) {
  const r = e.postcodes[0] ? e.postcodes[0].split(" ")[0] : "CV9", s = e.housingTypes ? e.housingTypes[0].toLowerCase() : "older village cottages and modern family homes", l = e.commonProblems ? e.commonProblems[0].toLowerCase() : "blocked outside drains, overflowing manholes, and internal toilet or sink blockages", c = e.soilType ? e.soilType.toLowerCase() : "clay soil prone to seasonal movement and tree root ingress", i = e.hubTown || "Atherstone", d = h[r] || { lat: 52.5781, lng: -1.5421 }, u = e.metaTitle || `Blocked Drains ${e.name} (${e.postcodes.join(", ")}) | No2 Drainage Experts 24/7`, p = e.metaDescription || `24/7 local drain unblocking, high-pressure water jetting, CCTV drain surveys & root cutting in ${e.name}. Fixed upfront rates, £0 call-out fee & pay on completion. Call ${e.phone}.`, t = y(e.name) % 3;
  let a = [];
  t === 0 ? a = [
    `Our local drainage engineers cover ${e.name} 24 hours a day, 365 days a year—helping homeowners, landlords, and commercial sites along ${e.road} and surrounding streets with ${l}.`,
    `With mobile drainage vans operating near ${e.landmark} across ${e.postcodes.join(" and ")}, we carry high-pressure water jetting units, mechanical root cutters, and HD CCTV drain cameras to resolve the blockage on the first visit.`
  ] : t === 1 ? a = [
    `When an outside drain overflows or an internal toilet blocks in ${e.name}, you need a genuine local drainage specialist rather than a national call centre. We regularly attend callouts near ${e.landmark} and along ${e.road}, offering fixed upfront quotes and pay-on-completion peace of mind.`,
    `Properties across ${e.postcodes.join(" and ")} include ${s}, where ${c} can crack or displace older clay pipework. We clear blockages fast with water jetting and confirm the pipe is clear with HD CCTV.`
  ] : a = [
    `No2 Drainage Experts provides fast 60–90 minute response across ${e.name} (${e.postcodes[0]}) for blocked drains, internal blockages, high-pressure jetting, and structural drain relining—with zero call-out fees.`,
    `From clearing stubborn tree root ingress and grease build-up around ${e.road} to carrying out full HD CCTV drain surveys near ${e.landmark}, our fully insured local engineers get your drainage flowing again without disruption.`
  ];
  const m = [
    {
      question: `How fast can a drainage engineer arrive in ${e.name}?`,
      answer: `We have local drainage engineers covering ${e.name} and the ${e.postcodes.join(", ")} area 24/7, with typical arrival times of 60 to 90 minutes for urgent drain unblocking emergencies.`
    },
    {
      question: `Do you charge a call-out fee in ${e.name}?`,
      answer: `No. We charge £0 call-out fees across ${e.name}. You receive a clear, fixed upfront quote before any work begins, and you only pay once the blockage is cleared.`
    },
    {
      question: "Do you carry high-pressure jetting, root cutters, and CCTV cameras?",
      answer: "Yes. Our vans arrive equipped with high-pressure water jetting units, electro-mechanical root cutting heads, and HD CCTV drain survey cameras to diagnose, clear, and inspect your drains in one visit."
    }
  ];
  return {
    name: e.name,
    phone: e.phone,
    landmark: e.landmark,
    road: e.road,
    postcodes: e.postcodes,
    description: e.description || `24/7 local drain unblocking, high-pressure water jetting, CCTV drain surveys, root cutting & drain relining across ${e.name} (${e.postcodes.join(", ")}). Fixed upfront rates & £0 call-out fee.`,
    mapSrc: e.mapSrc || g,
    housingTypes: e.housingTypes || ["Period Village Cottages", "Semi-Detached Family Homes", "Modern Residential Estates"],
    commonProblems: e.commonProblems || ["Blocked outside drains & manholes", "Tree root ingress in clay pipes", "Internal toilet, sink & bath blockages"],
    drainageTypes: e.drainageTypes || ["Older Clay & Pitch Fibre Drains", "Modern PVC Drainage Systems"],
    propertyAgeProfile: e.propertyAgeProfile || "Older clay and pitch fibre drains in historic properties, plus modern PVC estates.",
    commercialAreas: e.commercialAreas || [`${e.name} Local Businesses`, "Pubs, Shops, Farms & Commercial Sites"],
    nearbyAreas: e.nearbyAreas || [i, "Nuneaton", "North Warwickshire"],
    nearbyVillages: e.nearbyVillages || ["atherstone", "mancetter", "baddesley-ensor", "grendon", "ansley", "arley", "nuneaton"],
    soilType: e.soilType || "Clay soil prone to seasonal ground movement and tree root ingress.",
    floodRisk: e.floodRisk || "Low general risk; surface water gully pooling during heavy downpours.",
    insuranceNotes: e.insuranceNotes || "Full HD CCTV footage and written drainage reports provided for homebuyers and insurance claims.",
    typicalCallouts: e.typicalCallouts || ["Blocked outside drains & manholes", "Internal toilet & sink unblocking", "High-pressure water jetting", "HD CCTV drain surveys & relining"],
    authorityParagraphs: e.authorityParagraphs || a,
    metaTitle: u,
    metaDescription: p,
    geoCoordinates: e.geoCoordinates || d,
    hubTown: i,
    customFAQ: e.customFAQ || m
  };
}
const C = {
  // ==========================================
  // === CV9 & CV10 LOCATIONS (A-Z) ===========
  // ==========================================
  ansley: o({ name: "Ansley", phone: "01827 802163", landmark: "St Laurence Church", road: "Birmingham Road", postcodes: ["CV10 9", "CV9 2"] }),
  arley: o({ name: "Arley", phone: "01827 802163", landmark: "Arley Community Centre", road: "Gun Hill", postcodes: ["CV7 8", "CV9 2"] }),
  astley: o({ name: "Astley", phone: "01827 802163", landmark: "Astley Castle", road: "Astley Lane", postcodes: ["CV10 7", "CV9 2"] }),
  atherstone: o({ name: "Atherstone", phone: "01827 802163", landmark: "Atherstone Market Square", road: "Long Street", postcodes: ["CV9 1", "CV9 2"] }),
  "baddesley-ensor": o({ name: "Baddesley Ensor", phone: "01827 802163", landmark: "Baddesley Common", road: "New Street", postcodes: ["CV9 2"] }),
  baxterley: o({ name: "Baxterley", phone: "01827 802163", landmark: "The Rose & Crown", road: "Main Road", postcodes: ["CV9 2"] }),
  bentley: o({ name: "Bentley", phone: "01827 802163", landmark: "Bentley Woods", road: "Bentley Common", postcodes: ["CV9 2"] }),
  caldecote: o({ name: "Caldecote", phone: "01827 802163", landmark: "Caldecote Hall", road: "Weddington Road", postcodes: ["CV10 0"] }),
  grendon: o({ name: "Grendon", phone: "01827 802163", landmark: "Grendon Community Centre", road: "Watling Street", postcodes: ["CV9 2"] }),
  mancetter: o({ name: "Mancetter", phone: "01827 802163", landmark: "St Peter's Church", road: "Manor Road", postcodes: ["CV9 1"] }),
  nuneaton: o({ name: "Nuneaton", phone: "01827 802163", landmark: "Nuneaton Town Centre", road: "Weddington Road", postcodes: ["CV10 0", "CV10 7", "CV10 8", "CV10 9"] })
}, b = [
  "/",
  "/about",
  "/services",
  "/reviews",
  "/faq",
  "/locations"
], n = [];
Object.keys(C).forEach((e) => {
  n.push(`/blocked-drains/${e}/`), n.push(`/drain-unblocking/${e}/`), n.push(`/internal-blockages/${e}/`), n.push(`/cctv-drain-survey/${e}/`), n.push(`/drain-jetting/${e}/`), n.push(`/root-cutting/${e}/`), n.push(`/drain-relining/${e}/`), n.push(`/drain-repairs/${e}/`);
});
const f = [...b, ...n];
export {
  f as default
};
