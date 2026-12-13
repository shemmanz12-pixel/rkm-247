import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

// Components
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import About from '../components/About';
import Reviews from '../components/Reviews';
import ContactSection from '../components/ContactSection';
import Process from '../components/Process';
import FAQ from '../components/FAQ';
import MapSection from '../components/MapSection';
import Footer from '../components/Footer';

const Home = () => {
  const location = useLocation();

  // Scroll to homepage section when URL contains a hash (e.g. /#faq)
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }

    const id = location.hash.replace('#', '');
    const el = document.getElementById(id);
    if (!el) return;

    const timer = setTimeout(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);

    return () => clearTimeout(timer);
  }, [location.hash]);

  // Homepage Schema Graph for No2 Drainage Experts (Atherstone CV9 & North Warwickshire)
  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://no2experts.co.uk/#website",
        "url": "https://no2experts.co.uk/",
        "name": "No2 Drainage Experts",
        "publisher": { "@id": "https://no2experts.co.uk/#business" },
        "inLanguage": "en-GB"
      },
      {
        "@type": ["HomeAndConstructionBusiness", "EmergencyService"],
        "@id": "https://no2experts.co.uk/#business",
        "name": "No2 Drainage Experts",
        "alternateName": ["No2 Drainage Atherstone", "No2 Drain Unblocking Experts"],
        "url": "https://no2experts.co.uk/",
        "logo": "https://no2experts.co.uk/no2-logo.webp",
        "image": "https://no2experts.co.uk/no2-logo.webp",
        "telephone": "+441827802163",
        "priceRange": "££",
        "description": "24/7 emergency drain unblocking, high-pressure water jetting, internal blockage clearance, HD CCTV drain surveys, root cutting, and no-dig drain relining across Atherstone (CV9), Nuneaton (CV10), and North Warwickshire with £0 call-out fees.",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Atherstone",
          "addressRegion": "Warwickshire",
          "postalCode": "CV9",
          "addressCountry": "GB"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 52.5781,
          "longitude": -1.5421
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        },
        "areaServed": [
          {
            "@type": "GeoCircle",
            "geoMidpoint": {
              "@type": "GeoCoordinates",
              "latitude": 52.5781,
              "longitude": -1.5421
            },
            "geoRadius": "16000"
          },
          {
            "@type": "City",
            "name": "Atherstone"
          },
          {
            "@type": "City",
            "name": "Nuneaton"
          },
          {
            "@type": "PostalCode",
            "name": "CV9"
          },
          {
            "@type": "PostalCode",
            "name": "CV10"
          }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "24/7 Drainage & Drain Unblocking Services",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Emergency Drain Unblocking & High-Pressure Jetting",
                "description": "24/7 rapid external drain clearance, manhole unblocking, and high-pressure water jetting across Atherstone CV9 & CV10.",
                "url": "https://no2experts.co.uk/blocked-drains/atherstone/",
                "category": "Drainage Services"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Internal Toilet, Sink & Shower Blockages",
                "description": "Fast, clean clearance for blocked toilets, kitchen sinks, baths, and slow-draining internal waste pipes.",
                "url": "https://no2experts.co.uk/internal-blockages/atherstone/",
                "category": "Drainage Services"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "HD CCTV Drain Surveys & Homebuyer Reports",
                "description": "Full high-definition camera inspections, Severn Trent build-over surveys, and insurance drainage reports.",
                "url": "https://no2experts.co.uk/cctv-drain-survey/atherstone/",
                "category": "Drainage Inspection"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Mechanical Drain Root Cutting & Descaling",
                "description": "Specialist electro-mechanical root removal and heavy scale clearing for clay and pitch fibre drains.",
                "url": "https://no2experts.co.uk/root-cutting/atherstone/",
                "category": "Drainage Maintenance"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "No-Dig Drain Relining & Patch Repairs",
                "description": "Permanent structural CIPP patch repairs and full-length drain relining without excavating driveways or gardens.",
                "url": "https://no2experts.co.uk/drain-relining/atherstone/",
                "category": "Drainage Repairs"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Structural Drain Repairs & Excavation",
                "description": "Collapsed pipe replacement, gully repairs, and stainless-steel rat flap installations.",
                "url": "https://no2experts.co.uk/drain-repairs/atherstone/",
                "category": "Drainage Repairs"
              }
            }
          ]
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://no2experts.co.uk/"
          }
        ]
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Blocked Drains Atherstone CV9 | No2 Drainage Experts 24/7</title>
        <meta
          name="description"
          content="Blocked drain in Atherstone (CV9) or Nuneaton (CV10)? 24/7 emergency drain unblocking, high-pressure water jetting, CCTV drain surveys, root cutting & relining. £0 call out."
        />
        <link rel="canonical" href="https://no2experts.co.uk/" />
        <link rel="preload" as="image" href="/no2-logo.webp" />
        <meta property="og:title" content="Blocked Drains Atherstone CV9 | No2 Drainage Experts 24/7" />
        <meta
          property="og:description"
          content="Blocked drain in Atherstone (CV9) or Nuneaton (CV10)? 24/7 emergency drain unblocking, high-pressure water jetting, CCTV drain surveys, root cutting & relining. £0 call out."
        />
        <meta property="og:url" content="https://no2experts.co.uk/" />
        <meta property="og:image" content="https://no2experts.co.uk/no2-logo.webp" />
        <script type="application/ld+json">{JSON.stringify(homeSchema)}</script>
      </Helmet>

      {/* 1. HEADER (Top Navigation) */}
      <Header customPhone="01827 802163" />

      <main>
        {/* 2. HERO (Hook, Key Guarantees, Compact Trust Strip & 1-Tap Call) */}
        <Hero town="atherstone" service="blocked-drains" />

        {/* 3. SERVICES (Drainage Services Grid) */}
        <section id="services" className="scroll-mt-20">
          <div className="-mx-4 sm:mx-0">
            <Services currentLocation="atherstone" isDrainage={true} isHeating={false} />
          </div>
        </section>

        {/* 4. ABOUT (Local Drainage Authority) */}
        <section id="about" className="scroll-mt-20">
          <About />
        </section>

        {/* 5. REVIEWS (Customer Feedback) */}
        <section id="reviews" className="scroll-mt-20">
          <Reviews townSlug="atherstone" serviceSlug="blocked-drains" />
        </section>

        {/* 6. CONTACT (Booking Form & Direct Contact) */}
        <section id="contact" className="scroll-mt-20">
          <ContactSection
            townName="Atherstone"
            serviceName="blocked-drains"
            customPhone="01827 802163"
          />
        </section>

        {/* 7. PROCESS (How We Work) */}
        <section id="process" className="scroll-mt-20">
          <Process />
        </section>

        {/* 8. FAQ (Price Guarantees, £0 Call-Out Details & Drainage Questions) */}
        <section id="faq" className="scroll-mt-20">
          <FAQ townSlug="atherstone" serviceSlug="blocked-drains" />
        </section>

        {/* 9. MAP (Atherstone CV9 & North Warwickshire Coverage) */}
        <section id="map" className="scroll-mt-20">
          <MapSection townSlug="atherstone" serviceSlug="blocked-drains" />
        </section>
      </main>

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

export default Home;