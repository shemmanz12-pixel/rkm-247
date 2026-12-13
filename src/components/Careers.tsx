import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  GraduationCap,
  ArrowRight,
  Target,
  Shield,
  Award,
} from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

const Careers: React.FC = () => {
  const jobSchema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    "title": "Trainee Drainage Engineer (Intake Register)",
    "description": "<p>No2 Drainage Experts is opening its register for trainee and experienced drainage engineers in Atherstone (CV9) and Nuneaton (CV10).</p>",
    "datePosted": "2026-02-10",
    "validThrough": "2026-12-31",
    "employmentType": "FULL_TIME",
    "hiringOrganization": {
      "@type": "Organization",
      "name": "No2 Drainage Experts",
      "sameAs": "https://no2experts.co.uk",
    },
    "jobLocation": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Atherstone",
        "addressRegion": "Warwickshire",
        "postalCode": "CV9",
        "addressCountry": "GB"
      }
    }
  };

  return (
    <>
      <Header customPhone="01827 802163" />
      <div className="min-h-screen bg-slate-50 pt-32 pb-12 font-sans">
        <Helmet>
          <title>Careers &amp; Trainee Register | No2 Drainage Experts Atherstone CV9</title>
          <meta
            name="description"
            content="Join the No2 Drainage Experts future talent register. We are looking for trainee and experienced drainage engineers across Atherstone (CV9) and Nuneaton (CV10)."
          />
          <link rel="canonical" href="https://no2experts.co.uk/training-register/" />
        </Helmet>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jobSchema) }}
        />

        <div className="container mx-auto px-4 max-w-4xl">
          {/* MAIN HEADER */}
          <div className="bg-white rounded-2xl p-8 md:p-16 shadow-sm border border-gray-100 mb-8 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Shield className="w-32 h-32" />
            </div>
            <div className="inline-flex items-center justify-center p-4 bg-[#A6892C]/10 rounded-2xl mb-6">
              <GraduationCap className="w-10 h-10 text-[#A6892C]" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 uppercase tracking-tight">
              Drainage <span className="text-[#A6892C]">Talent</span> Register
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Building the next generation of{' '}
              <span className="text-slate-900 font-bold underline decoration-[#A6892C]">
                Drainage Engineers
              </span>{' '}
              across Atherstone CV9, Nuneaton CV10 &amp; North Warwickshire.
            </p>
          </div>

          {/* THE SEO HUB GRID */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-8">
              <Target className="w-6 h-6 text-[#A6892C]" />
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">
                Drainage Specialisms
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                to="/drain-jetting/atherstone/"
                className="group bg-white p-8 rounded-2xl border border-gray-100 hover:border-[#A6892C] hover:shadow-xl transition-all duration-300"
              >
                <Award className="w-8 h-8 text-[#A6892C] mb-4" />
                <h4 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-[#A6892C]">
                  High-Pressure Jetting
                </h4>
                <p className="text-sm text-gray-500 mb-4">
                  Commercial jetting unit operation and external sewer clearance across Atherstone.
                </p>
                <span className="text-xs font-black text-[#A6892C] uppercase flex items-center gap-2">
                  View Atherstone Service <ArrowRight className="w-4 h-4" />
                </span>
              </Link>

              <Link
                to="/cctv-drain-survey/nuneaton/"
                className="group bg-white p-8 rounded-2xl border border-gray-100 hover:border-[#A6892C] hover:shadow-xl transition-all duration-300"
              >
                <Target className="w-8 h-8 text-[#A6892C] mb-4" />
                <h4 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-[#A6892C]">
                  HD CCTV Diagnostics
                </h4>
                <p className="text-sm text-gray-500 mb-4">
                  Camera survey reporting and build-over inspections across Nuneaton CV10.
                </p>
                <span className="text-xs font-black text-[#A6892C] uppercase flex items-center gap-2">
                  View CCTV Service <ArrowRight className="w-4 h-4" />
                </span>
              </Link>

              <Link
                to="/drain-relining/atherstone/"
                className="group bg-white p-8 rounded-2xl border border-gray-100 hover:border-[#A6892C] hover:shadow-xl transition-all duration-300"
              >
                <Shield className="w-8 h-8 text-slate-900 mb-4" />
                <h4 className="font-bold text-lg text-slate-900 mb-2 underline decoration-[#A6892C]">
                  No-Dig Drain Relining
                </h4>
                <p className="text-sm text-gray-500 mb-4">
                  Mechanical root cutting and structural CIPP patch lining across CV9 &amp; CV10.
                </p>
                <span className="text-xs font-black text-[#A6892C] uppercase flex items-center gap-2">
                  View Relining Service <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>

          {/* CALL TO ACTION */}
          <div className="bg-[#A6892C] rounded-3xl p-10 md:p-16 text-center text-slate-900 shadow-2xl mb-12">
            <h2 className="text-3xl md:text-4xl font-black mb-4 uppercase tracking-tighter">
              Ready to join the team?
            </h2>
            <p className="text-slate-800 font-medium mb-10 max-w-xl mx-auto">
              We are currently reviewing applications from trainee and experienced drainage engineers. Submit your CV and a brief cover note today.
            </p>
            <a
              href="mailto:info@no2experts.co.uk?subject=Drainage Engineer Application"
              className="inline-flex items-center justify-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-xl font-black uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all transform hover:scale-105 shadow-lg"
            >
              Email Your CV <ArrowRight className="w-6 h-6" />
            </a>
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

export default Careers;