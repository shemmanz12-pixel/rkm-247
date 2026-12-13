'use client';

import { useParams, useLocation, Link } from 'react-router-dom';
import {
  Phone,
  Calendar,
  ShieldCheck,
  Droplets,
  Camera,
  Layers,
  Scissors,
  Clock,
  Banknote,
  FileText,
  Building2,
  ArrowRight,
  PoundSterling,
} from 'lucide-react';
import { towns, TownData } from '../townConfig';
import Slideshow from './slideshow';

interface AboutProps {
  townSlug?: string;
  serviceSlug?: string;
}

const SERVICE_TITLES: Record<string, string> = {
  'blocked-drains': 'Blocked Drains & Unblocking',
  'drain-unblocking': 'Emergency Drain Unblocking',
  'internal-blockages': 'Internal Toilet & Sink Unblocking',
  'cctv-drain-survey': 'HD CCTV Drain Surveys',
  'drain-jetting': 'High-Pressure Water Jetting',
  'root-cutting': 'Mechanical Root Cutting',
  'drain-relining': 'No-Dig Drain Relining',
  'drain-repairs': 'Structural Drain Repairs',
};

const About = ({ townSlug: propTownSlug, serviceSlug: propServiceSlug }: AboutProps) => {
  const params = useParams<{
    serviceSlug?: string;
    townSlug?: string;
    service?: string;
    town?: string;
    slug?: string;
  }>();
  const location = useLocation();

  // 1. MULTI-ROUTE SLUG DETECTION
  const detectedLocationSlug = (() => {
    if (propTownSlug) return propTownSlug.toLowerCase().trim();
    if (params.townSlug) return params.townSlug.toLowerCase().trim();
    if (params.town) return params.town.toLowerCase().trim();
    if (params.slug && towns[params.slug.toLowerCase().trim()]) return params.slug.toLowerCase().trim();

    const lowerPath = location.pathname.toLowerCase();
    const segments = lowerPath.split('/').filter(Boolean);

    for (const segment of segments) {
      const clean = segment.replace('.html', '').replace(/^in-/, '');
      if (towns[clean]) {
        return clean;
      }
    }

    for (const slug of Object.keys(towns)) {
      if (lowerPath.includes(`/${slug}`) || lowerPath.endsWith(slug)) {
        return slug;
      }
    }

    return 'atherstone';
  })();

  // 2. DETECT SERVICE FROM PROPS, PARAMS, OR PATH
  const detectedServiceSlug = (() => {
    if (propServiceSlug) return propServiceSlug;
    if (params.serviceSlug) return params.serviceSlug;
    if (params.service) return params.service;

    const lowerPath = location.pathname.toLowerCase();
    const serviceKeys = Object.keys(SERVICE_TITLES);

    for (const key of serviceKeys) {
      if (lowerPath.includes(key)) {
        return key;
      }
    }

    return '';
  })();

  // 3. RETRIEVE TOWN CONFIGURATION WITH FALLBACKS
  const isHomepage = location.pathname === '/' || location.pathname === '';
  const currentTownKey = isHomepage ? 'atherstone' : detectedLocationSlug;
  const townData: Partial<TownData> = towns[currentTownKey] || towns['atherstone'] || {};

  const displayLocation = isHomepage
    ? 'Atherstone (CV9) & North Warwickshire'
    : townData.name ||
      currentTownKey
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');

  const customPhone = townData.phone || '01827 802163';
  const landmark = townData.landmark || (isHomepage ? 'Atherstone Market Square' : 'the local town centre');
  const road = townData.road || (isHomepage ? 'Long Street' : 'main access routes');
  const postcodes = townData.postcodes ? townData.postcodes.join(', ') : 'CV9 and CV10';

  const headingServiceLabel =
    SERVICE_TITLES[detectedServiceSlug.toLowerCase()] || 'Drainage & Unblocking';

  // 4. DRAINAGE SLIDESHOW IMAGES
  const images = [
    '/drain-unblock.webp',
    '/camera-survey.webp',
    '/drain-lining.webp',
    '/root-cutting.webp',
    '/blocked-toilet.webp',
    '/rat-flap.webp',
  ];

  // 5. DRAINAGE BADGES & TRUST GRID
  const quickBadges = [
    { icon: Droplets, label: 'High-Pressure Jetting' },
    { icon: Camera, label: 'HD CCTV Drain Surveys' },
    { icon: Layers, label: 'No-Dig Drain Relining' },
    { icon: Scissors, label: 'Root Cutting & Descaling' },
  ];

  const drainageTrustGrid = [
    {
      icon: Clock,
      title: 'Fast Local Response',
      desc: `Drainage engineers covering ${displayLocation} in 60–90 mins.`,
    },
    {
      icon: PoundSterling,
      title: '£0 Call-Out Charge',
      desc: 'Fair, fixed upfront rates with zero hidden extras.',
    },
    {
      icon: Banknote,
      title: 'Pay On Completion',
      desc: 'You only pay once the blockage is cleared and flowing.',
    },
    {
      icon: FileText,
      title: 'Free Upfront Quotes',
      desc: 'No-obligation pricing—we only proceed when you are happy.',
    },
    {
      icon: ShieldCheck,
      title: 'Vetted & £5M Insured',
      desc: 'Fully insured local drainage specialists equipped for every job.',
    },
    {
      icon: Building2,
      title: 'Homes & Commercial',
      desc: '365 days a year for domestic homes, pubs, shops & landlords.',
    },
  ];

  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      e.preventDefault();
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-24 bg-gray-50 border-t border-gray-100 overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* PHOTO SLIDESHOW */}
          <div className="order-1 relative lg:pt-6">
            <div className="relative">
              <Slideshow
                images={images}
                displayService={headingServiceLabel}
                displayLocation={displayLocation}
              />
            </div>

            {/* Decorative Offset Border */}
            <div className="absolute inset-0 border-2 border-[#A6892C] rounded-[2rem] -z-10 translate-x-4 translate-y-4 lg:mt-6 hidden lg:block transition-transform duration-500"></div>

            {/* CORE SERVICES QUICK BADGES */}
            <div className="grid grid-cols-2 gap-2.5 mt-6">
              {quickBadges.map((badge, idx) => {
                const BadgeIcon = badge.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 bg-white p-3 rounded-xl border border-slate-200 shadow-sm hover:border-[#A6892C]/60 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#A6892C]/10 flex items-center justify-center shrink-0">
                      <BadgeIcon className="w-4 h-4 text-[#A6892C]" />
                    </div>
                    <span className="text-xs font-bold text-slate-800 leading-snug">{badge.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* TEXT CONTENT */}
          <div className="order-2">
            <div className="inline-flex items-center gap-2 bg-[#A6892C]/10 text-[#8a701e] px-3 py-1 rounded-full text-xs font-black uppercase tracking-[0.15em] mb-3">
              Local {isHomepage ? 'Atherstone CV9' : displayLocation} Drainage Specialists
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-[1.1] mb-5 tracking-tight">
              Trusted {headingServiceLabel} Experts{' '}
              <span className="text-[#A6892C] block mt-1 text-2xl sm:text-3xl md:text-4xl">
                in {displayLocation}
              </span>
            </h2>

            {/* SEO PARAGRAPH 1 */}
            <p className="text-base sm:text-lg text-gray-600 mb-4 leading-relaxed font-medium">
              Need a fast, reliable{' '}
              <Link
                to={`/drain-unblocking/${currentTownKey}/`}
                className="font-bold text-slate-900 underline decoration-[#A6892C] decoration-2 underline-offset-2 hover:text-[#A6892C] transition-colors"
              >
                drain unblocker in {isHomepage ? 'Atherstone' : displayLocation}
              </Link>
              ? <strong>No2 Drainage Experts</strong> operates 24/7, 365 days a year—clearing overflowing manholes, blocked gullies, and stubborn internal toilet or sink blockages with high-pressure water jetting, HD CCTV drain surveys, root cutting, and no-dig relining.
            </p>

            {/* SEO PARAGRAPH 2 */}
            <p className="text-sm sm:text-base text-gray-600 mb-6 leading-relaxed">
              Whether you are a homeowner near <strong>{landmark}</strong>, situated along{' '}
              <strong>{road}</strong>, or managing a commercial property across <strong>{postcodes}</strong> dealing with slow drainage or hazardous overflows, we arrive equipped to solve the fault on the first visit—with <strong>£0 call-out fees</strong> and clear upfront pricing.
            </p>

            {/* WHY CHOOSE US GRID */}
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {drainageTrustGrid.map((item, idx) => {
                const ItemIcon = item.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white p-3.5 rounded-xl border border-slate-200/90 shadow-sm flex items-start gap-3 hover:border-[#A6892C]/50 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-900 text-[#A6892C] flex items-center justify-center shrink-0 mt-0.5">
                      <ItemIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-sm font-black text-slate-900 leading-tight mb-0.5">
                        {item.title}
                      </h3>
                      <p className="text-xs text-gray-600 leading-snug">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CALL TO ACTION BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${customPhone.replace(/\s+/g, '')}`}
                className="inline-flex bg-[#A6892C] hover:bg-[#c4a030] text-slate-900 font-black text-base sm:text-lg py-3.5 px-6 rounded-xl items-center justify-center gap-2.5 shadow-md transition-all active:scale-95"
              >
                <Phone className="w-5 h-5 animate-pulse" />
                <span>Call {customPhone}</span>
              </a>

              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="inline-flex bg-slate-900 hover:bg-slate-800 text-white font-bold text-base sm:text-lg py-3.5 px-6 rounded-xl items-center justify-center gap-2.5 shadow-md transition-all active:scale-95"
              >
                <Calendar className="w-5 h-5 text-[#A6892C]" />
                <span>Request Free Quote</span>
              </a>
            </div>
          </div>
        </div>

        {/* DRAINAGE SPECIALIST CROSS-LINK STRIP */}
        <div className="mt-12 pt-8 border-t border-slate-200/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div>
              <p className="text-xs font-black text-[#A6892C] uppercase tracking-wider mb-1">
                Specialist Drainage Diagnostics &amp; Repairs in {isHomepage ? 'Atherstone' : displayLocation}
              </p>
              <p className="text-sm text-gray-600 font-medium">
                Recurring blockages, homebuyer drain checks, or cracked clay pipework?
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                to={`/cctv-drain-survey/${currentTownKey}/`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 bg-gray-100 hover:bg-[#A6892C] hover:text-slate-900 px-3.5 py-2 rounded-lg transition-colors"
              >
                <span>HD CCTV Drain Surveys</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to={`/drain-relining/${currentTownKey}/`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 bg-gray-100 hover:bg-[#A6892C] hover:text-slate-900 px-3.5 py-2 rounded-lg transition-colors"
              >
                <span>No-Dig Drain Relining</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;