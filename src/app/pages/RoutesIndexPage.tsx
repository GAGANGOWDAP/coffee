import { useState, useMemo } from "react";
import { Route as RouteIcon, Navigation, Search, X } from "lucide-react";
import { ROUTES } from "../data/routes";
import RouteCard from "../components/RouteCard";
import SEO from "../components/SEO";
import { getRoutesIndexSchema } from "../utils/seoSchemas";

export default function RoutesIndexPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRoutes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ROUTES;
    return ROUTES.filter(
      (route) =>
        route.from.toLowerCase().includes(q) ||
        route.to.toLowerCase().includes(q) ||
        route.title.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div className="pt-20 bg-[#FFFDF7] text-[#4B3832] min-h-screen">
      <SEO
        title="One Way Taxi Bangalore & Round Trip Outstation Cabs | Coffee Cabs"
        description="Book one way taxi Bangalore and round trip cab Bangalore with Coffee Cabs. Direct Bangalore to Mysore, Coorg, Chikmagalur, Hampi & Ooty cab service."
        canonicalUrl="https://gagangowdap.github.io/coffee/routes"
        schemaJson={getRoutesIndexSchema()}
      />
      {/* HEADER HERO */}
      <section className="relative bg-[#3D302B] text-[#FFFDF7] border-b border-[#DCC7AA] min-h-[calc(100svh-5rem)] flex flex-col justify-center py-10 sm:py-14 overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/routes-hero.jpg`}
          alt="Misty green hills along Karnataka outstation highway"
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(61,48,43,0.75) 0%, rgba(61,48,43,0.65) 50%, rgba(61,48,43,0.85) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#3D302B] bg-[#D8A92E] px-4 py-1.5 rounded-full mb-4 shadow-xs">
            <RouteIcon size={16} />
            <span>HIGH-INTENT OUTSTATION TAXI ROUTES</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#FFFDF7] tracking-tight mb-4">
            Bengaluru Outstation Taxi Routes &amp; Cabs
          </h1>

          <p className="text-[#FFFDF7] text-sm md:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            Reliable one-way and round-trip outstation taxi service from Bengaluru to Mysuru, Coorg, Chikkamagaluru, Hampi, Udupi, Gokarna, Mangaluru, Ooty and Goa.
          </p>
        </div>
      </section>

      {/* ROUTES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-lg font-bold text-[#4B3832]">
              <Navigation size={20} className="text-[#6F4E37]" />
              <span>
                PRIMARY OUTSTATION HIGHWAY CORRIDORS ({filteredRoutes.length})
              </span>
            </div>
            <span className="text-xs text-[#6F4E37]">
              All routes feature owner-approved transparent fare logic
            </span>
          </div>

          <div className="relative w-full md:w-80">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6F4E37]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by origin or destination..."
              aria-label="Search routes by origin or destination"
              className="w-full bg-[#FFFDF7] border border-[#DCC7AA] rounded-full pl-10 pr-9 py-2.5 text-xs text-[#4B3832] placeholder-[#6F4E37]/60 focus:outline-none focus:border-[#6F4E37]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear route search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6F4E37] hover:text-[#4B3832]"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {filteredRoutes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRoutes.map((route) => (
              <RouteCard key={route.id} route={route} />
            ))}
          </div>
        ) : (
          <div className="text-center py-14 px-6 bg-[#F5EBDD] rounded-3xl border border-[#DCC7AA]">
            <h3 className="text-lg font-bold text-[#4B3832] mb-2">
              No Routes Found
            </h3>
            <p className="text-xs text-[#6F4E37] mb-4">
              No outstation routes match &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="text-xs font-extrabold uppercase tracking-wider text-[#FFFDF7] bg-[#6F4E37] hover:bg-[#4B3832] px-5 py-2.5 rounded-full transition-colors min-h-[44px]"
            >
              Clear Search
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
