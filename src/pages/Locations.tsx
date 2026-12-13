import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { MapPin, ChevronRight, Search, Phone } from 'lucide-react';
import { towns } from '../townConfig';

const Locations = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const sortedTowns = useMemo(() => {
    return Object.entries(towns)
      .map(([slug, data]) => ({
        slug,
        name: data.name,
        postcode: data.postcodes?.[0] || 'CV9',
        allPostcodes: data.postcodes?.join(', ') || 'CV9',
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const filteredTowns = useMemo(() => {
    if (!searchQuery.trim()) return sortedTowns;
    const query = searchQuery.toLowerCase().trim();
    return sortedTowns.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.slug.toLowerCase().includes(query) ||
        item.allPostcodes.toLowerCase().includes(query)
    );
  }, [sortedTowns, searchQuery]);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Helmet>
        <title>Areas We Cover | Atherstone CV9 &amp; Nuneaton CV10 | No2 Drainage Experts</title>
        <meta
          name="description"
          content="24/7 emergency drain unblocking, high-pressure water jetting, HD CCTV drain surveys, root cutting & no-dig relining across Atherstone CV9, Nuneaton CV10 & surrounding villages."
        />
        <link rel="canonical" href="https://no2experts.co.uk/locations/" />
      </Helmet>

      <Header customPhone="01827 802163" />

      <main className="flex-grow pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="mb-10 border-l-4 border-[#A6892C] pl-6">
              <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-4 uppercase tracking-tight">
                Areas <span className="text-[#A6892C]">We Cover</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mb-6">
                No2 Drainage Experts provides 24/7 emergency drain unblocking, high-pressure water jetting, HD CCTV surveys, root cutting, and no-dig relining across our {sortedTowns.length} core CV9 &amp; CV10 towns and villages. Select your area below for local services and £0 call-out dispatch.
              </p>

              {/* Search Bar */}
              <div className="relative max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search town, village, or postcode (e.g. CV9)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-white rounded-xl border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#A6892C] focus:border-transparent transition-all shadow-sm text-sm"
                />
              </div>
            </div>

            {/* Location Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredTowns.map((item) => (
                <div
                  key={item.slug}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-[#A6892C] hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-[#A6892C] shrink-0" />
                      <h3 className="font-black text-lg text-slate-900 uppercase tracking-tight group-hover:text-[#A6892C] transition-colors">
                        {item.name}
                      </h3>
                    </div>
                    {item.postcode && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">
                        {item.postcode}
                      </span>
                    )}
                  </div>

                  <nav className="flex flex-col space-y-1">
                    <Link
                      to={`/blocked-drains/${item.slug}/`}
                      className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#A6892C] p-2 rounded-lg hover:bg-slate-50 transition-all"
                    >
                      Blocked Drains 24/7 <ChevronRight className="w-3 h-3" />
                    </Link>
                    <Link
                      to={`/drain-unblocking/${item.slug}/`}
                      className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#A6892C] p-2 rounded-lg hover:bg-slate-50 transition-all"
                    >
                      Drain Unblocking <ChevronRight className="w-3 h-3" />
                    </Link>
                    <Link
                      to={`/internal-blockages/${item.slug}/`}
                      className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#A6892C] p-2 rounded-lg hover:bg-slate-50 transition-all"
                    >
                      Internal Blockages <ChevronRight className="w-3 h-3" />
                    </Link>
                    <Link
                      to={`/drain-jetting/${item.slug}/`}
                      className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#A6892C] p-2 rounded-lg hover:bg-slate-50 transition-all"
                    >
                      High-Pressure Jetting <ChevronRight className="w-3 h-3" />
                    </Link>
                    <Link
                      to={`/cctv-drain-survey/${item.slug}/`}
                      className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#A6892C] p-2 rounded-lg hover:bg-slate-50 transition-all"
                    >
                      CCTV Drain Survey <ChevronRight className="w-3 h-3" />
                    </Link>
                    <Link
                      to={`/root-cutting/${item.slug}/`}
                      className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#A6892C] p-2 rounded-lg hover:bg-slate-50 transition-all"
                    >
                      Root Cutting <ChevronRight className="w-3 h-3" />
                    </Link>
                    <Link
                      to={`/drain-relining/${item.slug}/`}
                      className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#A6892C] p-2 rounded-lg hover:bg-slate-50 transition-all"
                    >
                      Drain Relining <ChevronRight className="w-3 h-3" />
                    </Link>
                    <Link
                      to={`/drain-repairs/${item.slug}/`}
                      className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#A6892C] p-2 rounded-lg hover:bg-slate-50 transition-all"
                    >
                      Drain Repairs <ChevronRight className="w-3 h-3" />
                    </Link>
                  </nav>
                </div>
              ))}
            </div>

            {filteredTowns.length === 0 && (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
                <p className="text-lg font-bold text-slate-700 mb-2">
                  No matching areas found for "{searchQuery}"
                </p>
                <p className="text-sm text-slate-500 mb-6">
                  We provide 24/7 drainage dispatch across Atherstone CV9, Nuneaton CV10, and surrounding North Warwickshire villages.
                </p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-black uppercase text-[#A6892C] hover:underline"
                >
                  Clear search query
                </button>
              </div>
            )}

            {/* Bottom Call-to-Action */}
            <div className="mt-16 bg-slate-900 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-3xl font-black uppercase mb-4">Don't see your village listed?</h2>
                <p className="text-slate-400 mb-8 max-w-xl mx-auto">
                  Our local drainage vans cover Atherstone CV9, Nuneaton CV10, and surrounding North Warwickshire parishes 24/7 with £0 call-out fees.
                </p>
                <a
                  href="tel:01827802163"
                  className="inline-flex items-center gap-2 bg-[#A6892C] text-slate-900 font-black px-10 py-4 rounded-xl hover:bg-white transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call 01827 802163</span>
                </a>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#A6892C] opacity-10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
            </div>
          </div>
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

export default Locations;