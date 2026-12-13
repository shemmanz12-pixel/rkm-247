import { useRef } from 'react';
import {
  Star,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { useParams } from 'react-router-dom';
import { towns } from '../townConfig';

interface ReviewsProps {
  townSlug?: string;
  serviceSlug?: string;
}

interface ReviewItem {
  name: string;
  location: string;
  text: string;
  serviceTag?: string;
}

const getVerifiedDrainageReviews = (locationName: string): ReviewItem[] => [
  {
    name: 'ThePhantom666',
    location: locationName,
    serviceTag: 'Drain Cleaning',
    text: 'The toilet was blocked and it turned out to be a blocked drain. The team unblocked the drain, flushed everything through, and got the toilet working again. Quick, efficient, and no mess. Would highly recommend and will use them again if I need to.',
  },
  {
    name: 'Craig',
    location: locationName,
    serviceTag: 'Internal Blockage',
    text: 'Cleared a stubborn bath blockage which had withstood all other clearing attempts. Reasonable price and great service.',
  },
  {
    name: 'Jordan Carmichael',
    location: locationName,
    serviceTag: 'Emergency Drain Unblocking',
    text: 'We had a blocked drain pipe that was causing both the toilet and bath to back up. Called at 8pm and they came out immediately to assess the issue. Resolved in under 2 hours, cleared up and working perfectly again, also installed an access point for the future. Massive help and very efficient.',
  },
  {
    name: 'Kayley',
    location: locationName,
    serviceTag: 'Blocked Outside Drain',
    text: `Great price. Unblocked our drains quickly in ${locationName} with zero mess left behind.`,
  },
  {
    name: 'J D',
    location: locationName,
    serviceTag: 'Commercial Drain Clearance',
    text: `Fast response for a commercial blocked drain in ${locationName}, good communication and great customer service.`,
  },
  {
    name: 'Tony M.',
    location: locationName,
    serviceTag: 'Toilet & Waste Clearance',
    text: `We had a toilet that wouldn't flush in ${locationName}. The engineer arrived on time and sorted the blockage quickly at a fair upfront price.`,
  },
];

const Reviews = ({ townSlug }: ReviewsProps) => {
  const params = useParams<{ townSlug?: string; serviceSlug?: string }>();
  const scrollRef = useRef<HTMLDivElement>(null);

  const normalize = (value: string | undefined) =>
    (value || '').toLowerCase().replace(/\/$/, '').replace(/\.html$/, '').trim();

  const cleanTownKey = normalize(townSlug || params.townSlug);
  const locationName = towns[cleanTownKey]?.name || 'Atherstone';

  const reviews = getVerifiedDrainageReviews(locationName);

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const distance = scrollRef.current.clientWidth * 0.85;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      e.preventDefault();
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="reviews" className="py-12 sm:py-16 lg:py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* HEADER */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200/90 px-3.5 py-1.5 rounded-full shadow-sm mb-3">
            <ShieldCheck className="w-4 h-4 text-[#A6892C] shrink-0" />
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-800">
              Verified Customer Feedback
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-black text-slate-900 uppercase mb-3 tracking-tight leading-tight">
            5-Star{' '}
            <span className="text-[#A6892C]">Drainage Reviews</span>
          </h2>

          <div className="flex flex-col items-center justify-center gap-1.5">
            <div className="flex items-center gap-2">
              <div className="flex text-[#A6892C]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
                ))}
              </div>
              <span className="font-black text-xl sm:text-2xl text-slate-900">5.0</span>
            </div>
            <p className="text-slate-500 font-bold uppercase tracking-[0.14em] text-[11px] sm:text-xs">
              Trusted for drain &amp; toilet unblocking in {locationName}
            </p>
          </div>
        </div>

        {/* MOBILE SWIPE HINT + CONTROLS */}
        <div className="flex md:hidden items-center justify-between mb-3 px-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Swipe to read reviews ({reviews.length})
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleScroll('left')}
              aria-label="Previous review"
              className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 active:scale-95 shadow-xs"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              aria-label="Next review"
              className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 active:scale-95 shadow-xs"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* MOBILE HORIZONTAL SNAP CAROUSEL / DESKTOP 3-COL GRID */}
        <div
          ref={scrollRef}
          className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {reviews.map((rev, i) => (
            <article
              key={i}
              className="snap-start shrink-0 w-[84vw] sm:w-[60vw] md:w-auto relative bg-white p-5 sm:p-7 rounded-2xl sm:rounded-3xl shadow-sm border border-slate-200/80 transition-all duration-300 hover:shadow-xl hover:border-[#A6892C]/50 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5 sm:mb-4 gap-2">
                  <div className="flex text-[#A6892C]">
                    {[...Array(5)].map((_, starIdx) => (
                      <Star key={starIdx} className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                    ))}
                  </div>

                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                  </div>
                </div>

                {rev.serviceTag && (
                  <span className="inline-block text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#A6892C] bg-[#A6892C]/10 px-2.5 py-0.5 rounded-full mb-2.5">
                    {rev.serviceTag}
                  </span>
                )}

                <p className="text-slate-700 text-sm sm:text-base lg:text-lg leading-relaxed mb-4 sm:mb-5 font-medium">
                  "{rev.text}"
                </p>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 border-t border-slate-100 pt-4 sm:pt-5 mt-auto">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-900 rounded-xl sm:rounded-2xl flex items-center justify-center text-[#A6892C] font-black text-base sm:text-lg shadow-inner shrink-0">
                  {rev.name[0].toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900 flex items-center gap-1.5 text-sm sm:text-base truncate">
                    <span className="truncate">{rev.name}</span>
                    <CheckCircle className="w-4 h-4 text-[#A6892C] shrink-0" />
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#A6892C] font-black uppercase tracking-wider truncate">
                    {rev.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-8 sm:mt-12 text-center">
          <a
            href="#contact"
            onClick={handleScrollToContact}
            className="group inline-flex items-center justify-center gap-2.5 bg-white border border-slate-200 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl text-slate-900 text-sm sm:text-base font-bold hover:border-[#A6892C] hover:text-[#A6892C] active:scale-[0.99] transition-all shadow-sm hover:shadow-md w-full sm:w-auto"
          >
            <span>Request a Free Drainage Quote in {locationName}</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-1 transition-transform shrink-0" />
          </a>
          <p className="text-[11px] sm:text-xs text-slate-500 font-medium mt-2">
            £0 Call-Out Fee • Fixed Upfront Pricing • Pay on Completion
          </p>
        </div>
      </div>
    </section>
  );
};

export default Reviews;