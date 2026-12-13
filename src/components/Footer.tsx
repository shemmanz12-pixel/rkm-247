import { useLocation, useParams, Link } from 'react-router-dom';
import {
  Phone,
  MapPin,
  Shield,
  CheckCircle,
  Percent,
  Wrench,
  BadgePercent,
  Users,
  Sparkles,
  Award,
  Clock,
  Mail,
  Droplets,
} from 'lucide-react';
import { towns } from '../townConfig';

interface FooterProps {
  customPhone?: string;
  townName?: string;
  postcodeLabel?: string;
  roadName?: string;
  serviceName?: string;
}

const Footer = ({
  customPhone,
  townName,
  postcodeLabel,
  roadName,
  serviceName,
}: FooterProps) => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const params = useParams<{ service?: string; town?: string; slug?: string }>();

  // 1. DYNAMIC LOCATION & SERVICE DETECTION
  const pathSegments = (location?.pathname || '').split('/').filter(Boolean);
  const detectedService = serviceName || params.service || (pathSegments.length > 1 ? pathSegments[0] : '');
  const detectedTownSlug = (
    townName ||
    params.town ||
    params.slug ||
    (pathSegments.length > 1 ? pathSegments[pathSegments.length - 1] : '')
  )
    .toLowerCase()
    .replace(/ /g, '-');

  const townData = (towns as any)?.[detectedTownSlug] || {};

  const formatName = (slug?: string) =>
    slug
      ? slug
          .split('-')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ')
      : '';

  const activeTown = townData.name || formatName(detectedTownSlug) || 'Atherstone';
  const activePhone = customPhone || townData.phone || '01827 802163';
  const activePostcode = postcodeLabel || townData.postcodes?.[0] || 'CV9';
  const serviceKey = (detectedService || '').toLowerCase();

  // 2. DYNAMIC DRAINAGE SEO CONTENT
  let seoData = {
    brandTitle: 'No2 Drainage Experts',
    desc: `No2 Drainage Experts provides 24/7 emergency drain unblocking, high-pressure water jetting, internal blockage clearance, HD CCTV drain surveys, root cutting, and no-dig relining across ${activeTown} and North Warwickshire with £0 call-out fees.`,
    trustSignal3Title: 'Jetting, CCTV & Relining',
    trustSignal3Desc: `Van-mounted high-pressure water jetters, HD CCTV drain survey cameras, mechanical root cutters, and no-dig patch relining in ${activeTown}.`,
  };

  if (serviceKey.includes('cctv')) {
    seoData = {
      brandTitle: 'HD CCTV Drain Surveys & Reports',
      desc: `High-definition CCTV drain camera inspections, homebuyer drainage surveys, Severn Trent build-over reports, and insurance fault diagnostics across ${activeTown} (${activePostcode}).`,
      trustSignal3Title: 'HD Camera Diagnostics',
      trustSignal3Desc: `Full recorded CCTV footage and written structural drainage reports delivered quickly for properties in ${activeTown}.`,
    };
  } else if (serviceKey.includes('relining') || serviceKey.includes('repair') || serviceKey.includes('root')) {
    seoData = {
      brandTitle: 'Root Cutting & No-Dig Drain Relining',
      desc: `Specialist electro-mechanical root cutting, heavy scale removal, and structural CIPP patch relining across ${activeTown}. Permanent drain repairs without digging up driveways or gardens.`,
      trustSignal3Title: 'No-Dig Structural Repairs',
      trustSignal3Desc: `CIPP patch lining and mechanical root removal to restore cracked clay and pitch fibre drains in ${activeTown}.`,
    };
  } else if (serviceKey.includes('internal')) {
    seoData = {
      brandTitle: 'Internal Blocked Toilets, Sinks & Baths',
      desc: `Rapid, clean clearance for blocked toilets, kitchen sinks, baths, showers, and internal soil stacks across ${activeTown} (${activePostcode}). Fixed upfront pricing with £0 call-out.`,
      trustSignal3Title: 'Clean Internal Clearance',
      trustSignal3Desc: `Specialist electro-mechanical clearing for stubborn internal waste pipes and soil stacks across ${activeTown}.`,
    };
  }

  return (
    <footer className="bg-slate-50 text-slate-700 pt-12 sm:pt-16 pb-24 sm:pb-12 border-t-2 border-[#A6892C] relative">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* 3-COLUMN MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-12">
          {/* COL 1: BRAND, SEO AUTHORITY & COMPACT OFFERS HUB */}
          <div>
            <h3 className="text-slate-900 font-extrabold text-xl sm:text-2xl mb-2.5 tracking-tight">
              {seoData.brandTitle} <span className="text-[#A6892C]">in {activeTown}</span>
            </h3>

            <p className="text-slate-600 mb-5 leading-relaxed text-xs sm:text-sm">
              {seoData.desc}
            </p>

            {/* COMPACT OFFERS CONTAINER (TARGET ANCHOR: #offers) */}
            <div id="offers" className="space-y-2.5 scroll-mt-24">
              <div className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#A6892C] mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Current Customer Promotions &amp; Guarantees</span>
              </div>

              {/* OFFER 1: FIXED PRICE UNBLOCKING */}
              <div className="border border-[#A6892C]/30 bg-white rounded-xl p-3 shadow-sm hover:border-[#A6892C] transition-colors">
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <div className="flex items-center gap-2">
                    <BadgePercent className="w-3.5 h-3.5 text-[#A6892C] shrink-0" />
                    <span className="text-slate-900 font-bold text-xs">
                      Fixed Price Drain Unblocking
                    </span>
                  </div>
                  <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-[#A6892C]/10 text-[#A6892C] shrink-0">
                    £0 Call-Out
                  </span>
                </div>
                <p className="text-slate-500 text-[11px] leading-relaxed">
                  Clear upfront pricing before work starts—no hourly clock-watching and pay only on completion.
                </p>
              </div>

              {/* OFFER 2: REFER A FRIEND */}
              <div className="border border-slate-200 bg-white rounded-xl p-3 shadow-sm hover:border-[#A6892C] transition-colors">
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-[#A6892C] shrink-0" />
                    <span className="text-slate-900 font-bold text-xs">
                      £30 Refer-A-Friend Reward
                    </span>
                  </div>
                  <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                    Cash / Voucher
                  </span>
                </div>
                <p className="text-slate-500 text-[11px] leading-relaxed">
                  Recommend a neighbour, friend, or local landlord for CCTV surveys or drain relining to claim £30.
                </p>
              </div>

              {/* OFFER 3: OAP DISCOUNT */}
              <div className="border border-slate-200 bg-white rounded-xl p-3 shadow-sm hover:border-[#A6892C] transition-colors">
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <div className="flex items-center gap-2">
                    <Percent className="w-3.5 h-3.5 text-[#A6892C] shrink-0" />
                    <span className="text-slate-900 font-bold text-xs">
                      10% Senior &amp; Pensioner Discount
                    </span>
                  </div>
                  <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">
                    Labour Discount
                  </span>
                </div>
                <p className="text-slate-500 text-[11px] leading-relaxed">
                  10% deduction on domestic drain clearance and CCTV inspections for senior residents in {activeTown}.
                </p>
              </div>
            </div>
          </div>

          {/* COL 2: TRUST SIGNALS */}
          <div>
            <h3 className="text-slate-900 font-bold text-sm mb-4 uppercase tracking-wider">
              Why Choose No2 Drainage Experts?
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-[#A6892C] shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-900 font-bold block text-xs uppercase tracking-wide">
                    £0 Call-Out Charge
                  </span>
                  <span className="text-slate-600 text-xs leading-relaxed">
                    Transparent fixed quotes with zero call-out fee. Pay only once your drain is cleared.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#A6892C] shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-900 font-bold block text-xs uppercase tracking-wide">
                    24/7 Rapid Emergency Response
                  </span>
                  <span className="text-slate-600 text-xs leading-relaxed">
                    Fast local dispatch across Atherstone CV9, Nuneaton CV10 &amp; surrounding villages in 60–90 minutes.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Droplets className="w-5 h-5 text-[#A6892C] shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-900 font-bold block text-xs uppercase tracking-wide">
                    {seoData.trustSignal3Title}
                  </span>
                  <span className="text-slate-600 text-xs leading-relaxed">
                    {seoData.trustSignal3Desc}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Award className="w-5 h-5 text-[#A6892C] shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-900 font-bold block text-xs uppercase tracking-wide">
                    Domestic &amp; Commercial Specialists
                  </span>
                  <span className="text-slate-600 text-xs leading-relaxed">
                    Fully insured local drainage engineers trusted by homeowners, letting agents, and commercial sites.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* COL 3: CONTACT & BRANDED EMAIL */}
          <div>
            <h3 className="text-slate-900 font-bold text-sm mb-4 uppercase tracking-wider">Contact Us</h3>
            <div className="space-y-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                  24/7 Drainage Dispatch
                </p>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#A6892C]" />
                  <a
                    href={`tel:${activePhone.replace(/\s+/g, '')}`}
                    className="text-xl sm:text-2xl font-black text-slate-900 hover:text-[#A6892C] transition-colors tracking-tight"
                  >
                    {activePhone}
                  </a>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-700 text-xs font-bold mt-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Lines Open 24 Hours / 7 Days A Week</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A6892C] mt-1 shrink-0" />
                <span className="text-slate-600 text-xs font-medium leading-relaxed">
                  Serving {roadName ? `${roadName}, ` : ''}{activeTown} ({activePostcode}), Atherstone &amp; North Warwickshire
                </span>
              </div>

              {/* BRANDED EMAIL SECTION */}
              <div className="pt-4 border-t border-slate-200">
                <p className="text-[#A6892C] text-xs font-bold uppercase tracking-wider mb-1">
                  Direct Enquiries &amp; CCTV Reports
                </p>
                <p className="text-slate-500 text-xs leading-relaxed mb-2.5">
                  For homebuyer CCTV quotes, commercial contracts, or drainage enquiries:
                </p>
                <a
                  href="mailto:info@no2experts.co.uk"
                  className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:border-[#A6892C] px-3 py-2 rounded-xl shadow-sm text-slate-800 hover:text-[#A6892C] transition-all"
                >
                  <Mail className="w-4 h-4 text-[#A6892C]" />
                  <span className="text-xs font-bold">info@no2experts.co.uk</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* REGIONAL STANDARDS STRIP */}
        <div className="border-t border-slate-200 py-6 mb-2">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#A6892C]/10 rounded-xl border border-[#A6892C]/20 shrink-0">
                <Wrench className="w-5 h-5 text-[#A6892C]" />
              </div>
              <div className="text-center md:text-left">
                <h4 className="text-slate-900 font-bold text-xs uppercase tracking-wider">
                  Local Warwickshire Drainage Standards
                </h4>
                <p className="text-slate-500 text-[11px] font-medium mt-0.5">
                  Fully Insured Drainage Specialists · Atherstone CV9 &amp; Nuneaton CV10
                </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-900 border border-[#A6892C]/40 bg-[#A6892C]/15 px-2.5 py-1 rounded-md">
                High-Pressure Jetting
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-700 border border-slate-200 bg-white px-2.5 py-1 rounded-md">
                HD CCTV Surveys
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-700 border border-slate-200 bg-white px-2.5 py-1 rounded-md">
                £0 Call Out
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-700 border border-slate-200 bg-white px-2.5 py-1 rounded-md">
                24/7 Response
              </span>
            </div>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="border-t border-slate-200 pt-4 flex flex-col md:flex-row justify-between items-center text-[11px] font-medium text-slate-500 gap-2">
          <p>&copy; {currentYear} No2 Drainage Experts. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy-policy" className="hover:text-slate-900 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/locations" className="text-[#A6892C] hover:underline">
              CV9 &amp; CV10 Areas Covered
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;