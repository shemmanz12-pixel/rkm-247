import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import Footer from '../components/Footer';

const LegalPolicies: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'cookies' | 'services'>('privacy');

  useEffect(() => {
    // SSG Check just in case
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [activeTab]);

  return (
    <>
      <Header />
      <div className="bg-slate-50 min-h-screen pt-32 pb-32">
        <Helmet>
          <title>Privacy Policy & Terms of Service | RKM Plumbing</title>
          <meta name="description" content="Read the Privacy Policy, Cookie Policy, and Service Scope for RKM Plumbing Heating & Drainage Services. Understand how we handle your data and our terms of service." />
          <link rel="canonical" href="https://rkm247.co.uk/privacy-policy/" />
        </Helmet>

        <div className="container mx-auto px-4 max-w-4xl">
          
          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-4 md:gap-8 mb-8 border-b border-gray-200">
            {['privacy', 'cookies', 'services'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`pb-4 px-2 text-sm font-bold uppercase tracking-widest transition-colors ${
                  activeTab === tab 
                  ? 'border-b-2 border-[#A6892C] text-[#A6892C]' 
                  : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {tab.replace('-', ' ')} {tab === 'services' ? 'Scope & Terms' : 'Policy'}
              </button>
            ))}
          </div>

          <div className="bg-white p-8 md:p-12 rounded-xl border border-gray-200 shadow-sm">
            
            {/* PRIVACY POLICY TAB */}
            {activeTab === 'privacy' && (
              <section className="transition-opacity duration-300">
                <h1 className="text-3xl font-bold text-gray-900 mb-2 uppercase">
                  Privacy Policy
                  <br /><span className="text-sm font-normal normal-case block mt-2 text-gray-500 italic">Last Updated On 27-Dec-2026 | Effective Date 10-Feb-2026</span>
                </h1>

                <div className="prose prose-slate max-w-none text-gray-700 leading-relaxed space-y-6 mt-8">
                  <p>
                    This Privacy Policy describes the policies of <strong>RKM Plumbing Heating &amp; Drainage Services</strong>, 
                    51 Hodgetts Street, Leicestershire LE67 2JH, United Kingdom, 
                    email: <a href="mailto:info@rkm247.co.uk" className="text-[#A6892C] font-bold">info@rkm247.co.uk</a>. By accessing or using the Service, you are consenting to the collection, 
                    use and disclosure of your information in accordance with this Privacy Policy. 
                  </p>
                  <ol className="list-decimal pl-5 space-y-8 mt-6">
                    <li>
                      <h2 className="text-xl font-bold text-gray-900 mb-3">How We Use Your Information:</h2>
                      <p>We will use the information that we collect about you for the following purposes:</p>
                      <ul className="list-disc pl-5 mt-2">
                        <li>Site protection and internal analytics</li>
                        <li>Booking, scheduling, and delivering plumbing, heating, and drainage services</li>
                        <li>Sending service reminders and customer updates (where you have opted in or soft opt-in applies)</li>
                      </ul>
                    </li>
                    <li>
                      <h2 className="text-xl font-bold text-gray-900 mb-3">Cookies Etc.</h2>
                      <p>
                        To learn more about how we use these and your choices in relation to these tracking technologies, please refer to our <button onClick={() => setActiveTab('cookies')} className="text-[#A6892C] font-bold hover:underline">Cookie Policy.</button>
                      </p>
                    </li>
                    <li>
                      <h2 className="text-xl font-bold text-gray-900 mb-3">Service Reminders &amp; Marketing Communications:</h2>
                      <p>
                        When you book a job or contact RKM Plumbing Heating &amp; Drainage Services via our website, Google Calendar booking form, WhatsApp Business, or phone, you may be given the option to receive occasional reminders regarding <strong>annual boiler servicing, boiler installations, plumbing repairs, and drain unblocking</strong> via SMS, WhatsApp, or email.
                      </p>
                      <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>We only send these reminders if you have actively opted in (e.g., replying/typing <strong>YES</strong>) or fall under the UK PECR &ldquo;soft opt-in&rdquo; rules as a customer who has engaged with our services.</li>
                        <li>You can withdraw your consent or opt out at any time at no cost by replying <strong>STOP</strong> to any message or emailing us directly.</li>
                        <li>We do not sell or share your phone number or personal details with third parties for marketing purposes.</li>
                      </ul>
                    </li>
                  </ol>
                </div>
              </section>
            )}

            {/* COOKIE POLICY TAB */}
            {activeTab === 'cookies' && (
              <section className="transition-opacity duration-300">
                <h1 className="text-3xl font-bold text-gray-900 mb-2 uppercase">Cookie Policy</h1>
                <p className="text-sm text-gray-500 mb-8 italic text-[#A6892C]">Last Updated: 10-Feb-2026</p>
                <div className="prose prose-slate max-w-none text-gray-700 leading-relaxed space-y-6">
                  <p>We use cookies to optimize our service pages for users searching for local engineers in <strong>Coalville</strong> and <strong>Ashby</strong>. Cookies allow us to remember your preferences and ensure our emergency contact forms function correctly.</p>
                </div>
              </section>
            )}

            {/* SERVICE SCOPE & TERMS TAB */}
            {activeTab === 'services' && (
              <section className="transition-opacity duration-300">
                <h1 className="text-3xl font-bold text-gray-900 mb-2 uppercase">Service Scope &amp; Terms</h1>
                <p className="text-sm text-gray-500 mb-8 italic text-[#A6892C]">Comprehensive Coverage for LE65 &amp; LE67</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-bold text-gray-900 uppercase underline decoration-[#A6892C]">General Plumbing</h3>
                      <p className="text-gray-600">Maintenance including leaking pipes, tap repairs, and toilet fixes.</p>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 uppercase underline decoration-[#A6892C]">Emergency Plumber</h3>
                      <p className="text-gray-600">24/7 rapid assistance for burst pipes and urgent leak repairs.</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-bold text-gray-900 uppercase underline decoration-[#A6892C]">Heating Engineer</h3>
                      <p className="text-gray-600">Radiator replacements, system flushing, and thermostat upgrades.</p>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 uppercase underline decoration-[#A6892C]">Leak Detection</h3>
                      <p className="text-gray-600">Trace and access services using visual and technical inspection methods.</p>
                    </div>
                  </div>
                </div>

                {/* COMPREHENSIVE TERMS & CONDITIONS */}
                <div className="mt-10 pt-8 border-t border-gray-200 space-y-6 text-sm text-gray-700 leading-relaxed">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 uppercase">
                      Terms &amp; Conditions of Service
                    </h2>
                    <p className="text-xs text-gray-500 italic mt-1">
                      Last Updated: 27-Dec-2026 | Applies to all domestic &amp; commercial bookings in England &amp; Wales
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 uppercase mb-1">1. Company Details</h3>
                    <p>
                      These Terms &amp; Conditions apply to all services provided by <strong>RKM Plumbing Heating &amp; Drainage Services LTD</strong> (Gas Safe Reg No. 987039), 51 Hodgetts Street, Coalville, Leicestershire, LE67 2JH. By booking an appointment online, by phone, or via WhatsApp, you agree to be bound by these terms.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 uppercase mb-1">2. Quotations &amp; Estimates</h3>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>We charge a <strong>£0 call-out fee</strong> for standard attendance.</li>
                      <li><strong>Estimates</strong> are an approximate cost based on the information provided and are not a fixed price. If unforeseen faults, hidden pipework, or additional parts are required, we will notify you and obtain your approval before proceeding with extra work.</li>
                      <li><strong>Fixed quotations</strong> remain valid for 30 days from the date of issue unless otherwise stated in writing, subject to supplier material price changes.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 uppercase mb-1">3. Holding Deposit &amp; Bookings</h3>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>A <strong>£60 holding deposit</strong> is required to secure your allocated engineer slot via our online booking system. This deposit is credited 100% towards your final invoice upon completion of the work.</li>
                      <li>All arrival times are provided in good faith; due to the nature of emergency plumbing and heating work, we cannot be held liable for reasonable delays caused by traffic or preceding emergencies.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 uppercase mb-1">4. Cancellations, Rescheduling &amp; No-Shows</h3>
                    <ul className="list-disc pl-5 space-y-1">
                      <li><strong>Free Cancellation:</strong> You may cancel or reschedule with <strong>24+ hours&apos; notice</strong> prior to your scheduled appointment for a full refund of your £60 holding deposit.</li>
                      <li><strong>Late Notice / No-Show:</strong> Cancellations made with less than 24 hours&apos; notice, refusal of access on arrival, or missed appointments will forfeit the £60 holding deposit to cover allocated engineer routing and lost scheduling time.</li>
                      <li><strong>Our Guarantee:</strong> If RKM Plumbing Heating &amp; Drainage Services LTD needs to reschedule due to an emergency or unforeseen circumstance, your deposit will either be refunded immediately or transferred to the next available priority slot.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 uppercase mb-1">5. Payment Terms &amp; Title of Goods</h3>
                    <ul className="list-disc pl-5 space-y-1">
                      <li><strong>Payment on Completion:</strong> The remaining balance (after deducting your £60 holding deposit) is payable in full immediately upon completion of the work, unless alternative written terms (e.g., approved boiler finance via TradeHelp Ltd) have been agreed in advance.</li>
                      <li><strong>Accepted Methods:</strong> Bank transfer, debit/credit card, or cash.</li>
                      <li><strong>Late Payment:</strong> For commercial clients, overdue invoices may incur statutory interest and recovery costs under the Late Payment of Commercial Debts (Interest) Act 1998.</li>
                      <li><strong>Ownership of Materials:</strong> Legal ownership of any boilers, parts, or materials supplied by us remains with RKM Plumbing Heating &amp; Drainage Services LTD until the invoice has been paid in full.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 uppercase mb-1">6. Access, Safety &amp; Customer Responsibilities</h3>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>The customer must provide safe, clear access to the work area, stopcocks, boilers, manholes, or drainage points, as well as reasonable access to electricity and water supplies where required.</li>
                      <li>We reserve the right to pause or refuse work if the environment is deemed unsafe (including suspected asbestos, structural hazards, or abusive behaviour).</li>
                      <li>Where flooring, tiles, boxing-in, or walls must be lifted or cut for access (such as leak detection or pipe repairs), we will take reasonable care; however, making good (re-tiling, plastering, decorating) is not included unless explicitly stated in your quote.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 uppercase mb-1">7. Workmanship Guarantee &amp; Warranties</h3>
                    <ul className="list-disc pl-5 space-y-1">
                      <li><strong>Workmanship:</strong> We provide a 3-month guarantee on our workmanship from the date of completion.</li>
                      <li><strong>Manufacturer Warranties:</strong> Boilers, parts, and appliances are covered by their respective manufacturer warranties (which may require proof of annual servicing to remain valid).</li>
                      <li><strong>Exclusions:</strong> Guarantees do not cover blockages caused by misuse/foreign objects, pre-existing system defects (such as sludge, corrosion, or fragile old pipework disturbed during necessary repairs), frost damage, or issues caused by third-party interference.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 uppercase mb-1">8. Liability</h3>
                    <p>
                      Nothing in these terms limits or excludes our liability for death or personal injury caused by negligence, fraud, or any liability that cannot be excluded under UK law (including your statutory rights under the Consumer Rights Act 2015). Subject to this, our liability is limited to foreseeable loss or damage directly caused by our breach of these terms, and we are not liable for indirect or consequential losses.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 uppercase mb-1">9. Consumer Cancellation Rights (Distance Contracts)</h3>
                    <p>
                      Where a booking is made online or over the phone as a consumer, you generally have a 14-day cooling-off period under the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013. However, if you request urgent emergency work or ask us to begin non-emergency work before the 14 days expire, you acknowledge that you will remain responsible for paying for the work completed up to the point of cancellation.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 uppercase mb-1">10. Service Reminders &amp; Data Protection</h3>
                    <p>
                      Personal data is processed in accordance with our Privacy Policy and UK GDPR/PECR. If you opt in via our booking form, WhatsApp, or where soft opt-in applies, we may send occasional reminders regarding annual boiler servicing, boiler installations, plumbing repairs, and drain unblocking via SMS, WhatsApp, or email. You can opt out at any time by replying <strong>STOP</strong>.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 uppercase mb-1">11. Complaints &amp; Governing Law</h3>
                    <p>
                      If you are unhappy with any aspect of our service, please contact us promptly at{' '}
                      <a href="mailto:info@rkm247.co.uk" className="text-[#A6892C] font-bold hover:underline">
                        info@rkm247.co.uk
                      </a>{' '}
                      or <strong>01530 654 062</strong> so we can investigate and aim to put things right. These terms are governed by the laws of England and Wales, and the courts of England and Wales have jurisdiction.
                    </p>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default LegalPolicies;