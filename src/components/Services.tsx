import { useLocation, useParams, Link } from 'react-router-dom';
import {
  Wrench,
  Phone,
  Droplets,
  CheckCircle2,
  Calendar,
  Camera,
  Layers,
  Scissors,
  ShieldCheck,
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
  isQuoteScroll?: boolean;
  pageLink: string;
  pageLinkLabel: string;
}

// STARTING RATES FOR NO2 DRAINAGE EXPERTS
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

const Services = ({ currentLocation }: ServicesProps) => {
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
    'atherstone';

  const activeSlug = normalizeKey(rawSlug) || 'atherstone';

  const townData =
    towns[activeSlug] ||
    Object.values(towns).find((t) => normalizeKey(t.name) === activeSlug) ||
    towns['atherstone'];

  const activeTownName =
    townData?.name ||
    activeSlug
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');

  const phone = townData?.phone || '01827 802163';
  const cleanPhone = phone.replace(/\s+/g, '');
  const TEL_LINK = `tel:${cleanPhone}`;

  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      e.preventDefault();
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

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
      pageLink: `/drain-unblocking/${activeSlug}/`,
      pageLinkLabel: `Drain Unblocking ${activeTownName} →`,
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
      pageLink: `/cctv-drain-survey/${activeSlug}/`,
      pageLinkLabel: `CCTV Surveys ${activeTownName} →`,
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
      pageLink: `/drain-relining/${activeSlug}/`,
      pageLinkLabel: `Drain Relining ${activeTownName} →`,
    },
    {
      icon: Scissors,
      title: 'Root Cutting & Descaling',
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
      pageLink: `/root-cutting/${activeSlug}/`,
      pageLinkLabel: `Root Cutting ${activeTownName} →`,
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
      href: '#contact',
      ctaLabel: 'Request Free Quote',
      isQuoteScroll: true,
      pageLink: `/internal-blockages/${activeSlug}/`,
      pageLinkLabel: `Internal Blockages ${activeTownName} →`,
    },
    {
      icon: ShieldCheck,
      title: 'Drain Repairs & Rat Flaps',
      image: '/rat-flap.webp',
      badgeBg: 'bg-slate-900 text-[#A6892C]',
      desc: `Structural pipe repairs, CCTV rodent entry investigations, stainless-steel rat blockers, and anti-flood valves in ${activeTownName}.`,
      items: [
        'Locate & repair collapsed or broken pipes',
        'Stainless-steel non-return rat flaps fitted',
        'Anti-flood valves to stop sewage backflow',
      ],
      href: '#contact',
      ctaLabel: 'Request Free Quote',
      isQuoteScroll: true,
      pageLink: `/drain-repairs/${activeSlug}/`,
      pageLinkLabel: `Drain Repairs ${activeTownName} →`,
    },
  ];

  return (
    <section id="services" className="py-12 sm:py-16 lg:py-24 bg-[#FAF8F5] relative z-10 border-b border-slate-200/80">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* HEADER */}
        <div className="text-center sm:text-left max-w-2xl mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A6892C] bg-[#A6892C]/10 px-3 py-1 rounded-full mb-2.5">
            <span>24/7 Local Drainage Specialists</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Drainage Services{' '}
            <span className="text-[#A6892C]">in {activeTownName}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1.5">
            Fixed-price outside drain unblocking, internal blockages, high-pressure jetting, HD CCTV surveys, root cutting, and no-dig drain relining across {activeTownName} with £0 call-out fee.
          </p>
        </div>

        {/* TRANSPARENT STARTING RATES STRIP */}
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

        {/* PHOTO CARD GRID (Mobile 1-Col -> Tablet 2-Col -> Desktop 3-Col) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {drainageServices.map((service, index) => {
            const IconComponent = service.icon;

            return (
              <div
                key={index}
                className="group bg-white border border-slate-200/90 hover:border-[#A6892C] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Top Photo */}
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
                      <Link to={service.pageLink} className="hover:underline">
                        {service.title}
                      </Link>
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

                  {/* Direct Town-Specific Call / Quote CTA + Service Page Link */}
                  <div className="pt-2 flex items-center justify-between gap-3 flex-wrap">
                    <a
                      href={service.href}
                      onClick={service.isQuoteScroll ? handleScrollToContact : undefined}
                      aria-label={`${service.ctaLabel} for ${service.title} in ${activeTownName}`}
                      className="inline-flex items-center gap-2 text-sm font-extrabold text-[#A6892C] hover:text-slate-900 underline decoration-2 underline-offset-4 transition-colors"
                    >
                      {service.isQuoteScroll ? (
                        <Calendar className="w-4 h-4 shrink-0" />
                      ) : (
                        <Phone className="w-4 h-4 shrink-0" />
                      )}
                      <span>{service.ctaLabel}</span>
                    </a>

                    <Link
                      to={service.pageLink}
                      className="text-xs font-bold text-slate-600 hover:text-[#A6892C] transition-colors"
                    >
                      {service.pageLinkLabel}
                    </Link>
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