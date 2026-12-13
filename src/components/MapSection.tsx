import { useRef, useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { towns } from '../townConfig';

interface MapSectionProps {
  townSlug?: string;
  serviceSlug?: string;
}

const MapSection = ({ townSlug, serviceSlug }: MapSectionProps) => {
  const params = useParams<{ townSlug?: string; serviceSlug?: string }>();

  const normalize = (value: string | undefined) =>
    (value || '').toLowerCase().replace(/\/$/, '').replace('.html', '').trim();

  const cleanTownKey = normalize(townSlug || params.townSlug);
  const cleanServiceKey = normalize(serviceSlug || params.serviceSlug);

  const townData = towns[cleanTownKey];

  const locationName =
    townData?.name ||
    (cleanTownKey
      ? cleanTownKey
          .split('-')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ')
      : 'Atherstone');

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  let heading = `Local Drainage Engineers in ${locationName}`;
  let body = `We provide 24/7 drain unblocking, high-pressure water jetting, internal blockage clearance, HD CCTV drain surveys, root cutting, and no-dig relining across ${locationName} and surrounding CV9 & CV10 villages.`;
  let radiusNote = `Rapid Drainage Response Around ${locationName}`;
  let coverageNote = `Covering Atherstone CV9, Nuneaton CV10 & surrounding North Warwickshire villages`;

  if (cleanServiceKey === 'cctv-drain-survey') {
    heading = `HD CCTV Drain Surveys in ${locationName}`;
    body = `We carry out full HD CCTV drain inspections, homebuyer drainage surveys, Severn Trent build-over checks, and insurance reports across ${locationName} and nearby villages.`;
  } else if (cleanServiceKey === 'drain-relining' || cleanServiceKey === 'drain-repairs') {
    heading = `No-Dig Drain Relining & Repairs in ${locationName}`;
    body = `We provide structural CIPP patch relining, full-length drain lining, and collapsed pipe repairs across ${locationName} without excavating driveways or gardens.`;
  } else if (cleanServiceKey === 'root-cutting') {
    heading = `Mechanical Root Cutting in ${locationName}`;
    body = `We clear invasive tree roots and heavy limescale from clay and pitch fibre drains across ${locationName} using rotary root cutting equipment and high-pressure jetting.`;
  } else if (cleanServiceKey === 'internal-blockages') {
    heading = `Internal Blocked Toilets & Sinks in ${locationName}`;
    body = `We provide fast, clean clearance for blocked toilets, kitchen sinks, baths, showers, and internal soil stacks across ${locationName} and surrounding CV9 / CV10 postcodes.`;
  }

  useEffect(() => {
    const el = containerRef.current;
    if (!el) {
      setIframeLoaded(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIframeLoaded(true);
            obs.disconnect();
            break;
          }
        }
      },
      { rootMargin: '300px' }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Generate a dynamic Google Maps Embed URL based on the location name
  const dynamicMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(locationName + ', Warwickshire, UK')}&t=&z=12&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="map" className="py-24 bg-white border-t border-gray-100 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A6892C] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#A6892C]"></span>
            </span>
            <span className="text-[#A6892C] font-black uppercase tracking-[0.2em] text-xs">
              Live Area Coverage
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase mb-6 tracking-tight">
            {heading.split(locationName)[0]}
            <span className="text-[#A6892C]">{locationName}</span>
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            {body}
          </p>
        </div>

        <div
          ref={containerRef}
          className="w-full h-[500px] bg-slate-100 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white relative"
        >
          {iframeLoaded ? (
            <iframe
              src={dynamicMapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              title={`No2 Drainage Experts Service Area Map - ${locationName}`}
              className="grayscale-[20%] contrast-[1.1]"
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-sm text-gray-400 gap-3">
              <div className="w-8 h-8 border-4 border-[#A6892C] border-t-transparent rounded-full animate-spin"></div>
              Locating {locationName}...
            </div>
          )}

          <noscript>
            <iframe
              src={dynamicMapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              title={`No2 Drainage Experts Service Area Map - ${locationName}`}
            />
          </noscript>
        </div>

        <div className="mt-8 flex flex-col items-center">
          <div className="bg-slate-900 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
            {radiusNote}
          </div>
          <p className="text-gray-400 text-[10px] mt-4 uppercase font-bold tracking-widest">
            {coverageNote}
          </p>
        </div>
      </div>

      <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#A6892C]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
    </section>
  );
};

export default MapSection;