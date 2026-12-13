import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import Footer from '../components/Footer';

const LegalPolicies: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'cookies' | 'services'>('privacy');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [activeTab]);

  return (
    <>
      <Header customPhone="01827 802163" />
      <div className="bg-slate-50 min-h-screen pt-32 pb-32">
        <Helmet>
          <title>Privacy Policy &amp; Service Scope | No2 Drainage Experts</title>
          <meta
            name="description"
            content="Read the Privacy Policy, Cookie Policy, and Drainage Service Scope for No2 Drainage Experts across Atherstone (CV9) and Nuneaton (CV10)."
          />
          <link rel="canonical" href="https://no2experts.co.uk/privacy-policy/" />
        </Helmet>

        <div className="container mx-auto px-4 max-w-4xl">
          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-4 md:gap-8 mb-8 border-b border-gray-200">
            {(['privacy', 'cookies', 'services'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 px-2 text-sm font-bold uppercase tracking-widest transition-colors ${
                  activeTab === tab
                    ? 'border-b-2 border-[#A6892C] text-[#A6892C]'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {tab} {tab === 'services' ? 'Scope' : 'Policy'}
              </button>
            ))}
          </div>

          <div className="bg-white p-8 md:p-12 rounded-xl border border-gray-200 shadow-sm">
            {/* PRIVACY POLICY TAB */}
            {activeTab === 'privacy' && (
              <section className="transition-opacity duration-300">
                <h1 className="text-3xl font-bold text-gray-900 mb-2 uppercase">
                  Privacy Policy
                  <br />
                  <span className="text-sm font-normal normal-case block mt-2 text-gray-500 italic">
                    Last Updated: 2026 | No2 Drainage Experts
                  </span>
                </h1>

                <div className="prose prose-slate max-w-none text-gray-700 leading-relaxed space-y-6 mt-8">
                  <p>
                    This Privacy Policy describes the policies of <strong>No2 Drainage Experts</strong>,
                    serving Atherstone (CV9), Nuneaton (CV10), and North Warwickshire, United Kingdom,
                    email:{' '}
                    <a href="mailto:info@no2experts.co.uk" className="text-[#A6892C] font-bold">
                      info@no2experts.co.uk
                    </a>{' '}
                    | telephone:{' '}
                    <a href="tel:01827802163" className="text-[#A6892C] font-bold">
                      01827 802163
                    </a>
                    . By accessing or using our website or requesting a drainage quote, you consent to
                    the collection and use of your information in accordance with this Privacy Policy.
                  </p>
                  <ol className="list-decimal pl-5 space-y-8 mt-6">
                    <li>
                      <h2 className="text-xl font-bold text-gray-900 mb-3">How We Use Your Information:</h2>
                      <p>We use the contact and property details you submit solely for the following purposes:</p>
                      <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>Dispatching local drainage engineers and providing fixed upfront quotes</li>
                        <li>Issuing HD CCTV drain survey video footage, written reports, and receipts</li>
                        <li>Website security, performance monitoring, and internal analytics</li>
                      </ul>
                    </li>
                    <li>
                      <h2 className="text-xl font-bold text-gray-900 mb-3">Cookies &amp; Tracking Technologies</h2>
                      <p>
                        To learn more about how we use cookies and your preferences, please refer to our{' '}
                        <button
                          onClick={() => setActiveTab('cookies')}
                          className="text-[#A6892C] font-bold hover:underline"
                        >
                          Cookie Policy.
                        </button>
                      </p>
                    </li>
                  </ol>
                </div>
              </section>
            )}

            {/* COOKIE POLICY TAB */}
            {activeTab === 'cookies' && (
              <section className="transition-opacity duration-300">
                <h1 className="text-3xl font-bold text-gray-900 mb-2 uppercase">Cookie Policy</h1>
                <p className="text-sm mb-8 italic text-[#A6892C]">No2 Drainage Experts (no2experts.co.uk)</p>
                <div className="prose prose-slate max-w-none text-gray-700 leading-relaxed space-y-6">
                  <p>
                    We use essential cookies to ensure our website loads quickly and our callback and
                    quote forms function reliably for customers searching for drainage engineers in{' '}
                    <strong>Atherstone (CV9)</strong>, <strong>Nuneaton (CV10)</strong>, and surrounding
                    Warwickshire villages.
                  </p>
                </div>
              </section>
            )}

            {/* SERVICE SCOPE TAB */}
            {activeTab === 'services' && (
              <section className="transition-opacity duration-300">
                <h1 className="text-3xl font-bold text-gray-900 mb-2 uppercase">Service Scope &amp; Terms</h1>
                <p className="text-sm mb-8 italic text-[#A6892C]">
                  24/7 Drainage Coverage Across Atherstone CV9 &amp; Nuneaton CV10
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-bold text-gray-900 uppercase underline decoration-[#A6892C]">
                        Blocked Drains &amp; Water Jetting
                      </h3>
                      <p className="text-gray-600">
                        24/7 external drain unblocking, overflowing manholes, gullies, and high-pressure water jetting with £0 call-out fees.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 uppercase underline decoration-[#A6892C]">
                        Internal Blockages
                      </h3>
                      <p className="text-gray-600">
                        Clean, rapid clearance for blocked toilets, kitchen sinks, baths, showers, and soil stacks.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-bold text-gray-900 uppercase underline decoration-[#A6892C]">
                        HD CCTV Drain Surveys
                      </h3>
                      <p className="text-gray-600">
                        High-definition camera inspections, pre-purchase homebuyer reports, Severn Trent build-over surveys, and insurance reports.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 uppercase underline decoration-[#A6892C]">
                        Root Cutting &amp; No-Dig Relining
                      </h3>
                      <p className="text-gray-600">
                        Rotary mechanical root removal, heavy scale descaling, CIPP patch lining, and structural pipe repairs.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
      <Footer
        customPhone="01827 802163"
        townName="Atherstone"
        postcodeLabel="CV9"
        roadName="Long Street"
        serviceName="blocked-drains"
      />
    </>
  );
};

export default LegalPolicies;