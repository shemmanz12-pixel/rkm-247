import { useLocation, useParams, Link } from 'react-router-dom';
import {
  Wrench,
  Phone,
  Droplets,
  Flame,
  Search,
  CheckCircle2,
  Calendar,
  Camera,
  Layers,
  Scissors,
  ShieldCheck,
  Thermometer,
  ClipboardCheck,
  PoundSterling,
  LucideIcon,
} from 'lucide-react';
import { towns } from '../townConfig';

interface ServicesProps {
  currentLocation?: string;
  isDrainage?: boolean;
  isHeating?: boolean;
}

interface ServiceItem {
  icon: LucideIcon;
  title: string;
  image: string;
  badgeBg: string;
  desc: string;
  items: string[];
  href: string;
  ctaLabel: string;
  isBooking: boolean;
  pageLink?: string;
  pageLinkLabel?: string;
}

// UPDATE THESE 3 STARTING PRICES TO MATCH YOUR EXACT FIXED RATES
const DRAINAGE_RATES = [
  {
    service: 'Standard Drain Unblock',
    price: 'From £120',
    detail: 'Blocked toilets, sinks & baths cleared fast.',
  },
  {
    service: 'High-Pressure Water Jetting',
    price: 'From £160',
    detail: 'Heavy grease, silt, overflowing manholes & main sewer lines.',
  },
  {
    service: 'HD CCTV Drain Survey',
    price: 'From £200',
    detail: 'Full HD camera inspection, video footage & written report.',
  },
];

const Services = ({ currentLocation, isDrainage, isHeating }: ServicesProps) => {
  let pathname = '';
  let params: { town?: string; townSlug?: string; slug?: string; location?: string } = {};

  try {
    const loc = useLocation();
    pathname = loc?.pathname || '';
  } catch (e) {
    pathname = '';
  }

  try {
    params = useParams<{ town?: string; townSlug?: string; slug?: string; location?: string }>() || {};
  } catch (e) {
    params = {};
  }

  const normalizeKey = (value?: string) =>
    (value || '')
      .toLowerCase()
      .replace(/\/$/, '')
      .replace(/\.html$/, '')
      .trim()
      .replace(/\s+/g, '-');

  const isHomepage = pathname === '/' || pathname === '' || pathname === '/index.html';
  const lowerPath = pathname.toLowerCase();

  const pathSegments = pathname.split('/').filter(Boolean);
  const lastSegment = pathSegments[pathSegments.length - 1] || '';
  const detectedFromPath = towns[normalizeKey(lastSegment)] ? lastSegment : '';

  const rawSlug =
    currentLocation ||
    params.town ||
    params.townSlug ||
    params.slug ||
    params.location ||
    detectedFromPath ||
    'coalville';

  const activeSlug = normalizeKey(rawSlug) || 'coalville';

  const townData =
    towns[activeSlug] ||
    Object.values(towns).find((t) => normalizeKey(t.name) === activeSlug) ||
    towns['coalville'];

  const activeTownName =
    townData?.name ||
    activeSlug
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');

  const phone = townData?.phone || '01530 654062';
  const cleanPhone = phone.replace(/\s+/g, '');
  const TEL_LINK = `tel:${cleanPhone}`;
  const CALENDAR_LINK = 'https://calendar.app.google/pbb7EJraxjMQd1xS9';

  const isDrainagePage = isDrainage ?? lowerPath.includes('drain');
  const isHeatingPage =
    isHeating ??
    (!isDrainagePage &&
      (lowerPath.includes('heat') ||
        lowerPath.includes('boiler') ||
        lowerPath.includes('gas') ||
        lowerPath.includes('radiator')));

  const defaultServices: ServiceItem[] = [
    {
      icon: Phone,
      title: 'Emergency Plumbing',
      image: '/emergency-plumber.webp',
      badgeBg: 'bg-[#A6892C] text-slate-950',
      desc: `24/7 immediate dispatch across ${activeTownName} for burst pipes and sudden water leaks.`,
      items: [
        'Burst pipes & active water leaks',
        'Failed stopcocks & isolation valves',
        'Rapid 60-minute emergency response',
      ],
      href: TEL_LINK,
      ctaLabel: `Call ${phone}`,
      ...(isHomepage && {
        pageLink: '/emergency-plumber/coalville/',
        pageLinkLabel: 'Emergency Plumber Coalville →',
      }),
      isBooking: false,
    },
    {
      icon: Droplets,
      title: 'Drain Unblocking',
      image: '/drain-unblock.webp',
      badgeBg: 'bg-slate-900 text-[#A6892C]',
      desc: `High-pressure water jetting for blocked outdoor drains, toilets, and gullies in ${activeTownName}.`,
      items: [
        'High-pressure drain jetting',
        'Blocked toilets, sinks & outside drains',
        'HD CCTV drain camera surveys',
      ],
      href: TEL_LINK,
      ctaLabel: `Call ${phone}`,
      ...(isHomepage && {
        pageLink: '/drain-unblocking/coalville/',
        pageLinkLabel: 'Drain Unblocking Coalville →',
      }),
      isBooking: false,
    },
    {
      icon: Flame,
      title: 'Boilers & Heating',
      image: '/team-photo.webp',
      badgeBg: 'bg-slate-900 text-[#A6892C]',
      desc: `Gas Safe boiler installs, annual servicing, and breakdown repairs in ${activeTownName}.`,
      items: [
        'Combi replacements & annual servicing',
        'Boiler breakdown diagnostics',
        'Radiator valves & power flushing',
      ],
      href: TEL_LINK,
      ctaLabel: `Call ${phone}`,
      ...(isHomepage && {
        pageLink: '/heating-engineer/coalville/',
        pageLinkLabel: 'Heating Engineer Coalville →',
      }),
      isBooking: false,
    },
    {
      icon: Search,
      title: 'Leak Detection',
      image: '/leak-detection.webp',
      badgeBg: 'bg-[#A6892C] text-slate-950',
      desc: `Thermal imaging and acoustic trace & access to pinpoint hidden floor and wall leaks in ${activeTownName}.`,
      items: [
        'Thermal imaging camera inspections',
        'Non-destructive floor & wall tracing',
        'Insurance-approved leak reports',
      ],
      href: TEL_LINK,
      ctaLabel: `Call ${phone}`,
      ...(isHomepage && {
        pageLink: '/leak-detection/coalville/',
        pageLinkLabel: 'Leak Detection Coalville →',
      }),
      isBooking: false,
    },
    {
      icon: Wrench,
      title: 'General Plumbing',
      image: '/general-plumbing.webp',
      badgeBg: 'bg-slate-900 text-[#A6892C]',
      desc: `Everyday domestic repairs, shower valves, dripping taps, and pipework across ${activeTownName}.`,
      items: [
        'Shower mixer valves & cartridges',
        'Dripping taps & running toilets',
        'Waste pipe & trap repairs',
      ],
      href: CALENDAR_LINK,
      ctaLabel: 'Book Online',
      ...(isHomepage && {
        pageLink: '/local-plumber/coalville/',
        pageLinkLabel: 'Local Plumber Coalville →',
      }),
      isBooking: true,
    },
    {
      icon: Wrench,
      title: 'Appliance & Installs',
      image: '/appliance-install.webp',
      badgeBg: 'bg-slate-900 text-[#A6892C]',
      desc: `Professional plumbing installation of washing machines, dishwashers, and kitchen fixtures in ${activeTownName}.`,
      items: [
        'Washing machines & dishwashers',
        'Kitchen sinks, mixer & outside taps',
        'Instant online slot confirmation',
      ],
      href: CALENDAR_LINK,
      ctaLabel: 'Book Online',
      isBooking: true,
    },
  ];

  const drainageServices: ServiceItem[] = [
    {
      icon: Droplets,
      title: 'Emergency Drain Unblocking',
      image: '/drain-unblock.webp',
      badgeBg: 'bg-[#A6892C] text-slate-950',
      desc: `24/7 external drain cleaning and high-pressure water jetting for overflowing manholes, gullies, and main sewers across ${activeTownName}.`,
      items: [
        'High-pressure water jetting clearance',
        'Rapid 60–90 minute local dispatch',
        '28-day guarantee & £0 call-out fee',
      ],
      href: TEL_LINK,
      ctaLabel: `Call ${phone}`,
      isBooking: false,
    },
    {
      icon: Camera,
      title: 'HD CCTV Drain Surveys',
      image: '/camera-survey.webp',
      badgeBg: 'bg-slate-900 text-[#A6892C]',
      desc: `Full HD camera inspections with video footage and written reports for homes and businesses in ${activeTownName}.`,
      items: [
        'Homebuyer & Severn Trent build-over surveys',
        'Pinpoint cracks, collapses & root ingress',
        'Buildings insurance claim reports & quotes',
      ],
      href: TEL_LINK,
      ctaLabel: `Call ${phone}`,
      isBooking: false,
    },
    {
      icon: Layers,
      title: 'No-Dig Drain Relining',
      image: '/drain-lining.webp',
      badgeBg: 'bg-slate-900 text-[#A6892C]',
      desc: `Structural outside drain repairs and full-length pipe relining in ${activeTownName} without digging up driveways or gardens.`,
      items: [
        'CIPP patch & full-length drain lining',
        'Clay & pitch fibre pipe rehabilitation',
        'Often covered under buildings insurance',
      ],
      href: TEL_LINK,
      ctaLabel: `Call ${phone}`,
      isBooking: false,
    },
    {
      icon: Scissors,
      title: 'Root Cutting & Grease Traps',
      image: '/root-cutting.webp',
      badgeBg: 'bg-[#A6892C] text-slate-950',
      desc: `Mechanical root cutting, heavy scale removal, and commercial FOG (fats, oils & grease) management across ${activeTownName}.`,
      items: [
        'Rotary mechanical tree root removal',
        'Commercial grease trap & FOG cleaning',
        '3, 6 & 12-month preventative maintenance',
      ],
      href: TEL_LINK,
      ctaLabel: `Call ${phone}`,
      isBooking: false,
    },
    {
      icon: Wrench,
      title: 'Internal Blockages',
      image: '/blocked-toilet.webp',
      badgeBg: 'bg-slate-900 text-[#A6892C]',
      desc: `Clean, fast clearance for stubborn indoor blockages across ${activeTownName} with zero mess left behind.`,
      items: [
        'Blocked toilets & soil stacks',
        'Kitchen sinks, baths & slow-draining showers',
        'Waste pipe & trap descaling / repairs',
      ],
      href: CALENDAR_LINK,
      ctaLabel: 'Book Online',
      isBooking: true,
    },
    {
      icon: ShieldCheck,
      title: 'Rat Flaps & Anti-Flood Valves',
      image: '/rat-flap.webp',
      badgeBg: 'bg-slate-900 text-[#A6892C]',
      desc: `CCTV rodent entry investigations, stainless-steel rat blockers, and anti-flood non-return valves for properties in ${activeTownName}.`,
      items: [
        'Locate broken pipes letting rodents in',
        'Stainless-steel non-return rat flaps fitted',
        'Anti-flood valves to stop sewage backflow',
      ],
      href: CALENDAR_LINK,
      ctaLabel: 'Book Online',
      isBooking: true,
    },
  ];

  const heatingServices: ServiceItem[] = [
    {
      icon: Flame,
      title: 'New Boiler Installations',
      image: '/boiler-install.webp',
      badgeBg: 'bg-[#A6892C] text-slate-950',
      desc: `High-efficiency combi, system, and regular boiler upgrades across ${activeTownName} with flexible finance available.`,
      items: [
        'Vaillant, Worcester & Ideal accredited',
        'Flexible boiler finance options available',
        'Up to 10-year manufacturer warranties',
      ],
      href: TEL_LINK,
      ctaLabel: `Call ${phone}`,
      isBooking: false,
    },
    {
      icon: Wrench,
      title: 'Boiler Breakdown & Repairs',
      image: '/boiler-repair.webp',
      badgeBg: 'bg-slate-900 text-[#A6892C]',
      desc: `Fast same-day boiler diagnostics and emergency breakdown repairs across ${activeTownName} with £0 call-out fee.`,
      items: [
        'Fault codes, ignition & pressure loss',
        'Leaking boilers, pumps & diverter valves',
        'Rapid local dispatch for no heating',
      ],
      href: TEL_LINK,
      ctaLabel: `Call ${phone}`,
      isBooking: false,
    },
    {
      icon: ShieldCheck,
      title: 'Annual Boiler Servicing',
      image: '/vaillant-boiler.webp',
      badgeBg: 'bg-slate-900 text-[#A6892C]',
      desc: `Comprehensive Gas Safe (#987039) boiler servicing in ${activeTownName} to keep your warranty valid and bills low.`,
      items: [
        'Full flue gas & safety combustion checks',
        'Maintains manufacturer warranty cover',
        'Prevents costly winter breakdowns',
      ],
      href: CALENDAR_LINK,
      ctaLabel: 'Book Online',
      isBooking: true,
    },
    {
      icon: Thermometer,
      title: 'Radiators & Central Heating',
      image: '/team-photo.webp',
      badgeBg: 'bg-[#A6892C] text-slate-950',
      desc: `New radiator installations, smart thermostats, and circulation fault repairs for homes in ${activeTownName}.`,
      items: [
        'New radiators, TRVs & system balancing',
        'Fix cold radiators & noisy pipework',
        'Hive, Nest & smart thermostat upgrades',
      ],
      href: TEL_LINK,
      ctaLabel: `Call ${phone}`,
      isBooking: false,
    },
    {
      icon: Droplets,
      title: 'Power Flushing & Descaling',
      image: '/boiler-repair.webp',
      badgeBg: 'bg-slate-900 text-[#A6892C]',
      desc: `Deep central heating power flushing in ${activeTownName} to clear sludge, restore heat, and protect your boiler.`,
      items: [
        'Removes black iron oxide sludge & rust',
        'Restores full radiator heat output',
        'Magnetic filter & inhibitor installation',
      ],
      href: CALENDAR_LINK,
      ctaLabel: 'Book Online',
      isBooking: true,
    },
    {
      icon: ClipboardCheck,
      title: 'Landlord CP12 & Gas Safety',
      image: '/vaillant-boiler.webp',
      badgeBg: 'bg-slate-900 text-[#A6892C]',
      desc: `Annual Landlord Gas Safety Certificates (CP12) and gas appliance inspections across ${activeTownName}.`,
      items: [
        'Digital CP12 certificates issued same day',
        'Boilers, gas hobs & cookers inspected',
        'Trusted by local landlords & agents',
      ],
      href: CALENDAR_LINK,
      ctaLabel: 'Book Online',
      isBooking: true,
    },
  ];

  const services = isDrainagePage
    ? drainageServices
    : isHeatingPage
    ? heatingServices
    : defaultServices;

  const badgeText = isDrainagePage
    ? '24/7 Local Drainage Specialists'
    : isHeatingPage
    ? 'Gas Safe Heating Specialists (#987039)'
    : 'Direct Local Dispatch';

  const headingPrefix = isDrainagePage
    ? 'Our Drainage Services'
    : isHeatingPage
    ? 'Our Boiler & Heating Services'
    : 'Our Services';

  const subtitleText = isDrainagePage
    ? `Fixed-price outside drain unblocking, high-pressure jetting, HD CCTV surveys, root cutting, and no-dig drain relining across ${activeTownName} with £0 call-out fee.`
    : isHeatingPage
    ? `Gas Safe registered (#987039) boiler installations with finance available, emergency breakdown repairs, annual servicing, and central heating upgrades across ${activeTownName} with £0 call-out fee.`
    : 'Gas Safe registered (#987039) plumbing, heating, and drainage engineers available 24/7 for domestic homes and commercial sites.';

  return (
    <section id="services" className="py-12 sm:py-16 lg:py-24 bg-[#FAF8F5] relative z-10 border-b border-slate-200/80">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* HEADER */}
        <div className="text-center sm:text-left max-w-2xl mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A6892C] bg-[#A6892C]/10 px-3 py-1 rounded-full mb-2.5">
            <span>{badgeText}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            {headingPrefix}{' '}
            <span className="text-[#A6892C]">in {activeTownName}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1.5">
            {subtitleText}
          </p>
        </div>

        {/* TRANSPARENT STARTING RATES STRIP (Drainage Pages Only — Undercuts National Call Centres) */}
        {isDrainagePage && (
          <div className="mb-10 bg-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-md border border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <PoundSterling className="w-5 h-5 text-[#A6892C] shrink-0" />
                <h3 className="text-sm sm:text-base font-extrabold tracking-tight">
                  Transparent Drainage Rates in {activeTownName}
                </h3>
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-[#c4a030] uppercase tracking-wider">
                £0 Call-Out • 28-Day Guarantee • Pay on Completion
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              {DRAINAGE_RATES.map((rate, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800/70 border border-slate-700/80 rounded-xl p-4 flex flex-col justify-between"
                >
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <span className="text-xs sm:text-sm font-bold text-white">{rate.service}</span>
                    <span className="text-base sm:text-lg font-black text-[#c4a030] whitespace-nowrap">
                      {rate.price}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-snug">{rate.detail}</p>
                </div>
              ))}
            </div>

            {/* BUILDINGS INSURANCE & COMMERCIAL MAINTENANCE NOTE */}
            <div className="mt-4 pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-slate-300">
              <div className="flex items-start sm:items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#A6892C] shrink-0 mt-0.5 sm:mt-0" />
                <span>
                  <strong className="text-white">Damaged Drain?</strong> Structural repairs found via CCTV are often covered by{' '}
                  <strong className="text-white">buildings insurance</strong>—we supply full reports &amp; quotes for your claim.
                </span>
              </div>
              <span className="text-[11px] font-semibold text-[#c4a030] shrink-0">
                Commercial 3, 6 &amp; 12-Month Plans Available
              </span>
            </div>
          </div>
        )}

        {/* PHOTO CARD GRID (Mobile 1-Col -> Tablet 2-Col -> Desktop 3-Col) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;

            return (
              <div
                key={index}
                className="group bg-white border border-slate-200/90 hover:border-[#A6892C] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Top Photo (Clean, zero pricing overlays) */}
                <div className="relative aspect-[16/10] w-full bg-slate-200 overflow-hidden">
                  <img
                    src={service.image}
                    alt={`${service.title} in ${activeTownName}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Card Content with Overlapping Circular Badge */}
                <div className="relative px-5 sm:px-6 pt-9 pb-6 flex-1 flex flex-col justify-between">
                  {/* Circular Icon Badge straddling the photo bottom border */}
                  <div
                    className={`absolute -top-7 left-5 sm:left-6 w-14 h-14 rounded-full border-4 border-white shadow-md flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${service.badgeBg}`}
                  >
                    <IconComponent className="w-6 h-6 stroke-[2.2]" />
                  </div>

                  <div>
                    {/* Title & Description */}
                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2 tracking-tight group-hover:text-[#A6892C] transition-colors">
                      {service.pageLink ? (
                        <Link to={service.pageLink} className="hover:underline">
                          {service.title}
                        </Link>
                      ) : (
                        service.title
                      )}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed mb-4">
                      {service.desc}
                    </p>

                    {/* Problem Checkmarks */}
                    <ul className="space-y-1.5 mb-5 pt-3 border-t border-slate-100">
                      {service.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#A6892C] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Direct Town-Specific Call / Book Online CTA + Optional Service Page Link */}
                  <div className="pt-2 flex items-center justify-between gap-3 flex-wrap">
                    <a
                      href={service.href}
                      target={service.isBooking ? '_blank' : undefined}
                      rel={service.isBooking ? 'noopener noreferrer' : undefined}
                      aria-label={`${service.ctaLabel} for ${service.title} in ${activeTownName}`}
                      className="inline-flex items-center gap-2 text-sm font-extrabold text-[#A6892C] hover:text-slate-900 underline decoration-2 underline-offset-4 transition-colors"
                    >
                      {service.isBooking ? (
                        <Calendar className="w-4 h-4 shrink-0" />
                      ) : (
                        <Phone className="w-4 h-4 shrink-0" />
                      )}
                      <span>{service.ctaLabel}</span>
                    </a>

                    {service.pageLink && (
                      <Link
                        to={service.pageLink}
                        className="text-xs font-bold text-slate-600 hover:text-[#A6892C] transition-colors"
                      >
                        {service.pageLinkLabel || `View ${service.title} →`}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;