import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { MapPin, Shield } from 'lucide-react';
import Hero from '../components/Hero';
import Reviews from '../components/Reviews';
import FAQ from '../components/FAQ';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import Header from '../components/Header';

import { towns } from '../townConfig';
import { serviceContent } from '../data/serviceData';

const LandingPage = () => {
  const params = useParams();
  const rawService = params.serviceSlug || params.service;
  const rawTown = params.townSlug || params.town;

  const normalize = (str: any) => {
    if (!str) return '';
    return str
      .toString()
      .toLowerCase()
      .split('?')[0]
      .split('#')[0]
      .replace(/\/$/, '')
      .replace('.html', '')
      .trim();
  };

  const serviceKey = normalize(rawService) || 'blocked-drains';
  const townKey = normalize(rawTown) || 'atherstone';

  const service = serviceContent[serviceKey] || serviceContent['blocked-drains'];
  const town = towns[townKey] || towns['atherstone'] || ({} as any);

  const townName =
    town.name ||
    (townKey
      ? townKey
          .split('-')
          .map((w: string) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ')
      : 'Atherstone');
  const landmark = town.landmark || 'local landmarks';
  const road = town.road || 'main access routes';
  const postcodes = town.postcodes?.length ? town.postcodes.join(', ') : 'CV9 & CV10';
  const rawPhone = town.phone || '01827 802163';

  const pageTitle = `${service.title} in ${townName} | No2 Drainage Experts`;
  const metaDescription =
    town.metaDescription ||
    `${service.title} in ${townName}. We cover ${postcodes} near ${landmark}. 24/7 emergency response, £0 call-out fee. Call ${rawPhone}.`;

  const canonicalUrl = `https://no2experts.co.uk/${serviceKey}/${townKey}/`;

  const localSpice =
    `24/7 local drainage specialists across ${townName}, covering ${road} and all surrounding ${postcodes} postcodes.`;

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://no2experts.co.uk/no2-logo.webp" />
      </Helmet>

      <Header customPhone={rawPhone} />

      <main>
        <Hero town={townKey} service={serviceKey} />

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-[#A6892C]/10 text-[#A6892C] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Verified Local Drainage Service
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 uppercase leading-tight">
                {service.title} in <span className="text-[#A6892C]">{townName}</span>
              </h1>

              <div className="prose prose-lg text-gray-600 mb-8 max-w-none">
                <p className="font-bold text-xl text-slate-800 mb-4">
                  {localSpice}
                </p>

                {town.authorityParagraphs ? (
                  town.authorityParagraphs.map((para: string, index: number) => (
                    <p key={index} className="mb-4">{para}</p>
                  ))
                ) : (
                  <p>
                    No2 Drainage Experts provides fast, reliable drainage assistance throughout <strong>{townName}</strong>.
                    Whether you're facing a blocked outside drain near {landmark} or need a CCTV survey or no-dig relining along {road},
                    our local engineers are available 24/7 with £0 call-out fees.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <MapPin className="text-[#A6892C] w-5 h-5" /> Local Knowledge
                  </h3>
                  <ul className="text-sm space-y-2 text-gray-600">
                    <li>• Specialist service for <strong>{town.propertyAgeProfile || 'clay, pitch fibre & PVC drains'}</strong></li>
                    <li>• Knowledge of <strong>{town.soilType || 'local clay'}</strong> ground conditions</li>
                    <li>• Coverage for <strong>{postcodes}</strong></li>
                  </ul>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Shield className="text-[#A6892C] w-5 h-5" /> No2 Drainage Guarantee
                  </h3>
                  <ul className="text-sm space-y-2 text-gray-600">
                    <li>• 60–90 Minute Emergency Response</li>
                    <li>• £0 Call-Out Fees in {townName}</li>
                    <li>• Pay on Completion &amp; £5M Insured</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Reviews townSlug={townKey} serviceSlug={serviceKey} />
        <FAQ townSlug={townKey} serviceSlug={serviceKey} />
        <ContactSection townName={townName} serviceName={serviceKey} customPhone={rawPhone} />
      </main>

      <Footer
        customPhone={rawPhone}
        townName={townName}
        postcodeLabel={town.postcodes?.[0] || 'CV9'}
        roadName={road}
        serviceName={serviceKey}
      />
    </>
  );
};

export default LandingPage;