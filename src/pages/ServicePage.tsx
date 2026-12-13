import { useEffect, useMemo } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  MapPin,
  Zap,
  Clock,
  Shield,
  CheckCircle2,
  ArrowRight,
  Phone,
  Wrench,
  Banknote,
  Building2,
} from 'lucide-react';

import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import About from '../components/About';
import Reviews from '../components/Reviews';
import Process from '../components/Process';
import FAQ from '../components/FAQ';
import ContactSection from '../components/ContactSection';
import MapSection from '../components/MapSection';
import Footer from '../components/Footer';

import { towns } from '../townConfig';

const SERVICE_LABELS: Record<string, { heading: string; titleTag: string }> = {
  'blocked-drains': {
    heading: 'Blocked Drains & Drain Unblocking',
    titleTag: 'Blocked Drains & Drain Unblocking',
  },
  'drain-unblocking': {
    heading: '24/7 Emergency Drain Unblocking',
    titleTag: 'Emergency Drain Unblocking',
  },
  'internal-blockages': {
    heading: 'Internal Blocked Toilets, Sinks & Baths',
    titleTag: 'Internal Blocked Toilets & Sinks',
  },
  'cctv-drain-survey': {
    heading: 'HD CCTV Drain Surveys & Reports',
    titleTag: 'CCTV Drain Surveys & Reports',
  },
  'drain-jetting': {
    heading: 'High-Pressure Water Drain Jetting',
    titleTag: 'High-Pressure Drain Jetting',
  },
  'root-cutting': {
    heading: 'Mechanical Drain Root Cutting & Descaling',
    titleTag: 'Drain Root Cutting & Descaling',
  },
  'drain-relining': {
    heading: 'No-Dig Drain Relining & Patch Repairs',
    titleTag: 'No-Dig Drain Relining & Patching',
  },
  'drain-repairs': {
    heading: 'Structural Drain Repairs & Pipe Replacement',
    titleTag: 'Drain Repairs & Pipework',
  },
};

const ServicePage = () => {
  const { serviceSlug, townSlug } = useParams<{ serviceSlug: string; townSlug: string }>();
  const location = useLocation();

  let cleanTownKey = (townSlug || '').toLowerCase().trim();
  let cleanServiceKey = (serviceSlug || '').toLowerCase().trim();

  if (location.pathname) {
    const segments = location.pathname.toLowerCase().split('/').filter(Boolean);

    if (segments.length === 1) {
      if (towns[segments[0]]) {
        cleanTownKey = segments[0];
        cleanServiceKey = 'blocked-drains';
      } else {
        cleanServiceKey = segments[0];
      }
    } else if (segments.length >= 2) {
      cleanServiceKey = segments[0];
      cleanTownKey = segments[1].replace(/^in-/, '');
    }
  }

  if (!cleanTownKey || cleanTownKey === 'index.html') {
    cleanTownKey = 'atherstone';
  }
  if (!cleanServiceKey) {
    cleanServiceKey = 'blocked-drains';
  }

  const town = towns[cleanTownKey] || towns['atherstone'] || {};
  const serviceMeta = SERVICE_LABELS[cleanServiceKey] || {
    heading: 'Blocked Drains & Drain Unblocking',
    titleTag: 'Blocked Drains & Drain Unblocking',
  };

  const townName =
    town.name ||
    cleanTownKey
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  const landmark = town.landmark || 'the local area';
  const road = town.road || 'main access routes';
  const postcodesList = town.postcodes?.length ? town.postcodes : ['CV9 1', 'CV9 2'];
  const postcodes = postcodesList.join(', ');

  const canonicalUrl = `https://no2experts.co.uk/${cleanServiceKey}/${cleanTownKey}/`;
  const rawPhone = town.phone || '01827 802163';
  const cleanPhone = rawPhone.replace(/\s+/g, '');

  const pageTitle = `${serviceMeta.titleTag} ${townName} (${postcodesList[0]}) | No2 Drainage Experts`;

  const metaDesc = `24/7 ${serviceMeta.heading.toLowerCase()} in ${townName} (${postcodes}). High-pressure jetting, HD CCTV surveys, root cutting & no-dig relining. £0 call-out, fixed upfront rates & pay on completion. Call ${rawPhone}.`;

  const introLead = `24/7 blocked drains, internal toilet & sink clearance, high-pressure water jetting, HD CCTV drain surveys, mechanical root cutting, and no-dig drain relining across ${townName} and ${postcodes}.`;

  const bodyParagraphs = useMemo(() => {
    return [
      `We provide specialist ${serviceMeta.heading.toLowerCase()} in ${townName}, helping homeowners, landlords and commercial premises 365 days a year with blocked outdoor drains, overflowing manholes, internal toilet and sink blockages, and recurring drainage faults.`,
      `Beyond emergency high-pressure water jetting, our local engineers carry HD CCTV drain survey cameras, mechanical root cutting heads, and no-dig drain relining equipment. We regularly resolve tree root intrusion, cracked clay and pitch fibre pipes, and rodent entry points near ${landmark}, across ${road}, and throughout ${postcodes}.`,
      `Whether you need urgent 60–90 minute drain clearance, a homebuyer or Severn Trent build-over CCTV survey, or an insurance-ready drain repair quote, we operate across ${townName} with fixed upfront pricing, £0 call-out fees, and pay-on-completion peace of mind.`,
    ];
  }, [serviceMeta.heading, townName, landmark, road, postcodes]);

  const nearbyLinks = useMemo(() => {
    return Object.entries(towns)
      .filter(([, t]) => t.name !== town.name)
      .slice(0, 6)
      .map(([slug, t]) => ({
        slug,
        name: t.name,
        url: `/${cleanServiceKey}/${slug}/`,
      }));
  }, [town.name, cleanServiceKey]);

  const schemaPhone = town.phone
    ? `+44${town.phone.replace(/^0/, '').replace(/\s+/g, '')}`
    : '+441827802163';

  const ogImage = 'https://no2experts.co.uk/no2-logo.webp';

  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['HomeAndConstructionBusiness', 'EmergencyService'],
        '@id': 'https://no2experts.co.uk/#business',
        name: 'No2 Drainage Experts',
        url: 'https://no2experts.co.uk/',
        logo: 'https://no2experts.co.uk/no2-logo.webp',
        image: ogImage,
        telephone: schemaPhone,
        priceRange: '££',
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Atherstone',
          addressRegion: 'Warwickshire',
          postalCode: 'CV9',
          addressCountry: 'GB',
        },
        areaServed: [
          { '@type': 'Place', name: townName },
          ...postcodesList.map((pc) => ({ '@type': 'PostalCode', name: pc })),
        ],
      },
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: `${serviceMeta.heading} in ${townName}`,
        serviceType: serviceMeta.heading,
        url: canonicalUrl,
        description: metaDesc,
        provider: {
          '@id': 'https://no2experts.co.uk/#business',
        },
        areaServed: [
          { '@type': 'Place', name: townName },
          ...postcodesList.map((pc) => ({ '@type': 'PostalCode', name: pc })),
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `Drainage Services in ${townName}`,
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Emergency Drain Unblocking & High-Pressure Jetting' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Internal Toilet, Sink & Shower Blockage Clearance' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'HD CCTV Drain Surveys & Build-Over Inspections' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mechanical Root Cutting & Pipe Descaling' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'No-Dig Drain Relining & Patch Repairs' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Rat Flaps & Rodent Drain Investigations' } },
          ],
        },
        availableChannel: {
          '@type': 'ServiceChannel',
          servicePhone: {
            '@type': 'ContactPoint',
            telephone: schemaPhone,
            contactType: 'customer service',
            areaServed: townName,
          },
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: pageTitle,
        description: metaDesc,
        isPartOf: {
          '@type': 'WebSite',
          '@id': 'https://no2experts.co.uk/#website',
          url: 'https://no2experts.co.uk/',
          name: 'No2 Drainage Experts',
        },
        about: {
          '@id': `${canonicalUrl}#service`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumbs`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://no2experts.co.uk/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: serviceMeta.heading,
            item: `https://no2experts.co.uk/${cleanServiceKey}/`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: townName,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [cleanServiceKey, cleanTownKey]);

  const commonProblemsList = [
    'Blocked outside drains, manholes & gullies (High-Pressure Jetting)',
    'Internal blockages: toilets, sinks, baths & slow showers',
    'Tree root intrusion & heavy scale (Mechanical Root Cutting)',
    'Cracked clay & pitch fibre pipes (No-Dig Drain Relining)',
    'Homebuyer, insurance & Severn Trent build-over CCTV surveys',
    'Rodent drain entry investigations & stainless-steel rat flaps',
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDesc} />
        <link rel="canonical" href={canonicalUrl} />

        {/* OpenGraph Social Tags */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImage} />

        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      </Helmet>

      {/* 1. HEADER */}
      <Header customPhone={rawPhone} />

      <main className="flex-grow">
        {/* 1. HERO */}
        <Hero town={cleanTownKey} service={cleanServiceKey} />

        {/* 2. SERVICES */}
        <section id="services" className="scroll-mt-20">
          <section className="py-4 bg-slate-900 text-white overflow-hidden">
            <div className="container mx-auto px-4 flex flex-wrap justify-center gap-6 text-[10px] md:text-xs font-black uppercase tracking-widest">
              <div className="flex items-center gap-2 text-[#A6892C]">
                <MapPin className="w-4 h-4" /> Serving {townName}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#A6892C]" /> 60 Min Arrival
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#A6892C]" /> Same Day Service
              </div>
              <div className="flex items-center gap-2">
                <Banknote className="w-4 h-4 text-[#A6892C]" /> Pay on Completion
              </div>
            </div>
          </section>

          <div className="-mx-4 sm:mx-0">
            <Services
              currentLocation={cleanTownKey}
              isDrainage={true}
              isHeating={false}
            />
          </div>
        </section>

        {/* 3. ABOUT */}
        <section id="about" className="scroll-mt-20">
          <About />
        </section>

        {/* Service details and local SEO content */}
        <section className="py-14 sm:py-20 bg-[#FAF8F5] border-t border-b border-slate-200/80">
          <div className="container mx-auto px-4 max-w-5xl">
            {/* INTRO CARD */}
            <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-sm mb-10">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A6892C] bg-[#A6892C]/10 px-3 py-1 rounded-full mb-3">
                <MapPin className="w-3.5 h-3.5" />
                <span>Local {townName} Drainage Specialists</span>
              </div>

              {/* Demoted to h2 so Hero.tsx holds the sole h1 on the page */}
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
                {serviceMeta.heading}{' '}
                <span className="text-[#A6892C]">in {townName}</span>
              </h2>

              <div className="bg-[#FAF8F5] border-l-4 border-[#A6892C] rounded-r-2xl p-5 mb-6">
                <p className="font-bold text-base sm:text-lg text-slate-800 leading-relaxed">
                  {introLead}
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                {bodyParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            {/* 3-STEP DRAIN CLEARANCE & COMMERCIAL GUARANTEE STRIP */}
            <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm mb-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-[#A6892C]">
                    Fast, Transparent Process
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    Solve Your Blocked Drain in <span className="text-[#A6892C]">3 Simple Steps</span>
                  </h2>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full w-fit">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Domestic &amp; Commercial Sites</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-[#FAF8F5] rounded-2xl p-5 border border-slate-200/80">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-[#A6892C] font-black text-sm mb-3">
                    1
                  </span>
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base mb-1">
                    Call for a Free Quote
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Speak directly to our local team for {townName}—£0 call-out fee and no obligation.
                  </p>
                </div>

                <div className="bg-[#FAF8F5] rounded-2xl p-5 border border-slate-200/80">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-[#A6892C] font-black text-sm mb-3">
                    2
                  </span>
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base mb-1">
                    60–90 Min Local Dispatch
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Fully equipped van arrives with high-pressure water jetting &amp; HD CCTV cameras.
                  </p>
                </div>

                <div className="bg-[#FAF8F5] rounded-2xl p-5 border border-slate-200/80">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-[#A6892C] font-black text-sm mb-3">
                    3
                  </span>
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base mb-1">
                    Cleared &amp; Pay on Completion
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    We flush, test flow, leave the area clean, and you only pay once you are happy.
                  </p>
                </div>
              </div>
            </div>

            {/* COMMON PROBLEMS GRID */}
            <div className="mb-10">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A6892C] bg-[#A6892C]/10 px-3 py-1 rounded-full mb-2">
                  <span>Fast Local Solutions</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Common Drain Problems We Fix{' '}
                  <span className="text-[#A6892C]">in {townName}</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {commonProblemsList.map((problem, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200/90 hover:border-[#A6892C] rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-start gap-3.5"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#A6892C]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-[#A6892C]" />
                    </div>
                    <span className="text-sm sm:text-base font-semibold text-slate-800 leading-snug">
                      {problem}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* WHAT CAUSES SECTION */}
            <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm mb-10">
              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-11 h-11 rounded-full bg-slate-900 text-[#A6892C] flex items-center justify-center shrink-0 shadow-sm">
                  <Wrench className="w-5 h-5" />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  What Causes Drains to Block{' '}
                  <span className="text-[#A6892C]">in {townName}</span>
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                <p>
                  Common causes of blocked drains in {townName} include fat and grease build-up, wet wipes, limescale, silt, and tree root ingress into older clay and pitch fibre drainage pipes.
                </p>
                <p>
                  We regularly attend recurring blockages near {landmark}, along {road}, and across {postcodes}. Where ground movement or root damage has cracked a pipe, we can inspect it with our HD CCTV camera, cut out the roots mechanically, and install a permanent no-dig patch or full-length drain liner without excavating your driveway or garden.
                </p>
                <p>
                  If your outside drain keeps blocking, your toilet backs up, or you suspect a broken pipe, fast local jetting and CCTV diagnostics can solve the root cause before it leads to costly property damage.
                </p>
              </div>
            </div>

            {/* AREA EXPERTISE & VERIFIED LOCAL SERVICE (2-COL CARDS) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-full bg-slate-900 text-[#A6892C] flex items-center justify-center shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-extrabold text-slate-900 uppercase tracking-wide">
                    Area Expertise
                  </h2>
                </div>
                <ul className="divide-y divide-slate-100 text-sm">
                  <li className="py-3 flex justify-between gap-4">
                    <span className="font-semibold text-slate-500">Drainage Profile</span>
                    <span className="font-bold text-slate-900 text-right">{town.propertyAgeProfile || 'Clay, Pitch Fibre & PVC'}</span>
                  </li>
                  <li className="py-3 flex justify-between gap-4">
                    <span className="font-semibold text-slate-500">Ground Conditions</span>
                    <span className="font-bold text-slate-900 text-right">{town.soilType || 'Local Clay/Soil'}</span>
                  </li>
                  <li className="py-3 flex justify-between gap-4">
                    <span className="font-semibold text-slate-500">Coverage</span>
                    <span className="font-bold text-[#A6892C] text-right">{postcodes}</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-full bg-[#A6892C] text-slate-950 flex items-center justify-center shrink-0">
                    <Shield className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-extrabold text-slate-900 uppercase tracking-wide">
                    Verified Local Service
                  </h2>
                </div>
                <ul className="divide-y divide-slate-100 text-sm">
                  <li className="py-3 flex justify-between gap-4">
                    <span className="font-semibold text-slate-500 shrink-0">Common Callouts</span>
                    <span className="font-bold text-slate-900 text-right">
                      Blocked drains, internal blockages, CCTV, root cutting &amp; relining
                    </span>
                  </li>
                  <li className="py-3 flex justify-between gap-4">
                    <span className="font-semibold text-slate-500">Surface Flood Risk</span>
                    <span className="font-bold text-slate-900 text-right">{town.floodRisk || 'Low'}</span>
                  </li>
                  <li className="py-3 flex justify-between gap-4">
                    <span className="font-semibold text-slate-500">Call Out Fee</span>
                    <span className="font-extrabold text-emerald-600 text-right">£0.00</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* DARK CONTRAST AREAS WE COVER + DIRECT CALL CTA */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-md mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A6892C] bg-[#A6892C]/15 px-3 py-1 rounded-full mb-3">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Rapid Local Dispatch</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
                  Areas We Cover Near <span className="text-[#A6892C]">{townName}</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  We provide {serviceMeta.heading.toLowerCase()} across {townName} and surrounding areas, covering {postcodes}, close to {landmark} and along {road}.
                </p>
              </div>
              <a
                href={`tel:${cleanPhone}`}
                className="bg-[#A6892C] hover:bg-[#bfa03a] text-slate-950 font-extrabold py-3.5 px-6 rounded-xl inline-flex items-center justify-center gap-2.5 shadow-sm transition-all shrink-0 active:scale-95"
              >
                <Phone className="w-4 h-4 fill-slate-950" />
                <span>Call {rawPhone}</span>
              </a>
            </div>

            {/* LOCAL PROBLEMS WE REGULARLY FIX & RECENT WORK */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm">
                <h2 className="text-xl font-extrabold text-slate-900 mb-4 tracking-tight">
                  Local Problems We Fix in <span className="text-[#A6892C]">{townName}</span>
                </h2>
                <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                  <p>
                    We regularly help customers in {townName} with blocked outside drains, overflowing gullies, internal toilet and sink blockages, tree root intrusion, and cracked underground pipework.
                  </p>
                  <p>
                    From urgent high-pressure jetting to full HD CCTV drain surveys, mechanical root cutting, and no-dig drain relining, our local engineers handle the entire job from diagnosis to permanent repair.
                  </p>
                </div>
              </div>

              <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm">
                <h2 className="text-xl font-extrabold text-slate-900 mb-4 tracking-tight">
                  Recent Local <span className="text-[#A6892C]">{serviceMeta.heading}</span> Work
                </h2>
                <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                  <p>
                    Recent local drainage jobs include emergency high-pressure jetting in {townName}, internal toilet and kitchen waste clearances near {landmark}, mechanical root cutting along {road}, and HD CCTV drain surveys with no-dig patch relining across {postcodes}.
                  </p>
                  <p>
                    Every drainage callout is backed by fixed upfront pricing, £0 call-out fees, and full video footage whenever a CCTV inspection is carried out.
                  </p>
                </div>
              </div>
            </div>

            {/* NEARBY AREAS */}
            {nearbyLinks.length > 0 && (
              <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm">
                <h2 className="text-xl font-extrabold text-slate-900 mb-4 tracking-tight">
                  Nearby <span className="text-[#A6892C]">{serviceMeta.heading}</span> Areas
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {nearbyLinks.map((link) => (
                    <Link
                      key={link.slug}
                      to={link.url}
                      className="group flex items-center justify-between rounded-2xl bg-[#FAF8F5] border border-slate-200/90 hover:border-[#A6892C] px-5 py-3.5 text-sm font-bold text-slate-800 hover:text-[#A6892C] transition-all"
                    >
                      <span>
                        {serviceMeta.heading} in {link.name}
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#A6892C] group-hover:translate-x-1 transition-all shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 4. REVIEWS */}
        <section id="reviews" className="scroll-mt-20">
          <Reviews townSlug={cleanTownKey} serviceSlug={cleanServiceKey} />
        </section>

        {/* 5. CONTACT SECTION */}
        <section id="contact" className="scroll-mt-20">
          <ContactSection
            townName={townName}
            serviceName={cleanServiceKey}
            customPhone={rawPhone}
          />
        </section>

        {/* 6. PROCESS */}
        <section id="process" className="scroll-mt-20">
          <Process />
        </section>

        {/* 7. FAQ */}
        <section id="faq" className="scroll-mt-20">
          <FAQ townSlug={cleanTownKey} serviceSlug={cleanServiceKey} />
        </section>

        {/* 8. MAP SECTION */}
        <section id="map" className="scroll-mt-20">
          <MapSection townSlug={cleanTownKey} serviceSlug={cleanServiceKey} />
        </section>
      </main>

      {/* 13. FOOTER */}
      <Footer
        customPhone={rawPhone}
        townName={townName}
        postcodeLabel={town.postcodes ? town.postcodes[0] : 'CV9 1'}
        roadName={road}
        serviceName={cleanServiceKey}
      />
    </div>
  );
};

export default ServicePage;