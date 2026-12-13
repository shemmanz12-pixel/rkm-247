import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import Services from '../components/Services';
import Footer from '../components/Footer';

const ServicesPage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>Drainage Services | Blocked Drains, Jetting &amp; CCTV | No2 Drainage Experts</title>
        <meta
          name="description"
          content="Explore 24/7 drainage services from No2 Drainage Experts across Atherstone (CV9) and Nuneaton (CV10): drain unblocking, internal blockages, water jetting, HD CCTV surveys, root cutting & relining."
        />
        <link rel="canonical" href="https://no2experts.co.uk/services/" />
      </Helmet>

      <Header customPhone="01827 802163" />

      <main className="flex-grow pt-32 lg:pt-40">
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-4xl font-black mb-10">
            OUR <span className="text-[#A6892C]">DRAINAGE SERVICES</span>
          </h1>
          <Services currentLocation="atherstone" isDrainage={true} isHeating={false} />
        </div>
      </main>

      <Footer
        customPhone="01827 802163"
        townName="Atherstone"
        postcodeLabel="CV9"
        roadName="Long Street"
        serviceName="blocked-drains"
      />
    </div>
  );
};

export default ServicesPage;