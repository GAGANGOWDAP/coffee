import { useState, useMemo, useEffect } from "react";
import { Compass, Filter } from "lucide-react";
import { DESTINATIONS } from "../data/destinations";
import DestinationCard from "../components/DestinationCard";
import TravelSearch from "../components/TravelSearch";
import SEO from "../components/SEO";
import { getTravelIndexSchema } from "../utils/seoSchemas";

export default function TravelIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedRegion, setSelectedRegion] = useState<string>("All");
  const [selectedDistance, setSelectedDistance] = useState<string>("All");
  const [onlyFeatured, setOnlyFeatured] = useState<boolean>(false);
  const [visibleCount, setVisibleCount] = useState<number>(24);

  useEffect(() => {
    setVisibleCount(24);
  }, [selectedCategory, selectedRegion, selectedDistance, onlyFeatured]);

  const categories = [
    "All",
    "Western Ghats",
    "Nature",
    "Heritage",
    "Pilgrimage",
    "Wildlife",
    "Beach",
    "Hill Station",
    "Adventure",
    "Family"
  ];

  const regions = [
    "All",
    "Greater Bengaluru",
    "Mysuru Region",
    "Kodagu (Coorg)",
    "Malnad & Central Ghats",
    "Coastal Canara",
    "Deccan & North Heritage"
  ];

  const distanceRanges = [
    { label: "All Distances", value: "All" },
    { label: "Under 100 km", value: "<100" },
    { label: "100 km – 250 km", value: "100-250" },
    { label: "250 km – 400 km", value: "250-400" },
    { label: "400+ km", value: "400+" }
  ];

  const filteredDestinations = useMemo(() => {
    return DESTINATIONS.filter((d) => {
      // Featured Filter
      if (onlyFeatured && !(d as { featured?: boolean }).featured) {
        return false;
      }

      // Category Filter
      if (selectedCategory !== "All" && !d.categories.includes(selectedCategory)) {
        return false;
      }

      // Region Filter
      if (selectedRegion !== "All" && d.region.toLowerCase() !== selectedRegion.toLowerCase()) {
        return false;
      }

      // Distance Filter
      const kmNum = parseInt(d.approximateDistanceFromBengaluru.replace(/[^0-9]/g, "")) || 0;
      if (selectedDistance === "<100" && kmNum >= 100) return false;
      if (selectedDistance === "100-250" && (kmNum < 100 || kmNum > 250)) return false;
      if (selectedDistance === "250-400" && (kmNum < 250 || kmNum > 400)) return false;
      if (selectedDistance === "400+" && kmNum <= 400) return false;

      return true;
    });
  }, [selectedCategory, selectedRegion, selectedDistance, onlyFeatured]);

  return (
    <div className="bg-[#FFFDF7] text-[#4B3832] min-h-screen">
      <SEO
        title="Places to Visit Near Bangalore | Weekend Getaways & Karnataka Destinations | Coffee Cabs"
        description="Discover 100 places to visit near Bangalore and weekend getaways from Bangalore. Explore Karnataka tourist destinations with Coffee Cabs."
        canonicalUrl="https://gagangowdap.github.io/coffee/travel"
        schemaJson={getTravelIndexSchema()}
      />
      {/* HEADER HERO */}
      <section className="relative bg-[#3D302B] text-[#FFFDF7] border-b border-[#DCC7AA] min-h-[100svh] flex flex-col justify-center pt-20 sm:pt-28 pb-10 sm:pb-14 overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/travel-hero.webp`}
          alt="Lush green Western Ghats hills of Karnataka"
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
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#3D302B] bg-[#D8A92E] px-4 py-1.5 rounded-full mb-5 shadow-xs">
            <Compass size={15} />
            <span>KARNATAKA TRAVEL GUIDE</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-5xl font-extrabold text-[#FFFDF7] tracking-tight mb-4 max-w-4xl mx-auto leading-tight sm:leading-snug">
            Explore Karnataka from Bengaluru
          </h1>

          <p className="text-[#FFFDF7] text-sm sm:text-base max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-medium">
            Discover 100 curated destinations across Karnataka — from heritage towns and hill stations to waterfalls, wildlife sanctuaries, and coastal escapes.
          </p>

          {/* Unified Search Component */}
          <div className="max-w-xl sm:max-w-2xl mx-auto">
            <TravelSearch placeholder="Search destinations — e.g. Mysuru, Gokarna, Coorg, Hampi" />
          </div>
        </div>
      </section>

      {/* FILTER CONTROLS & GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        {/* Filter Pills Bar */}
        <div className="bg-[#FFFDF7] border border-[#DCC7AA] rounded-3xl p-6 mb-10 space-y-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#DCC7AA] pb-4">
            <div className="flex items-center gap-3 text-sm font-bold text-[#4B3832]">
              <Filter size={18} className="text-[#6F4E37]" />
              <span>EXPLORE & FILTER DESTINATIONS ({filteredDestinations.length} / {DESTINATIONS.length})</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setOnlyFeatured(!onlyFeatured)}
                className={`text-xs font-extrabold px-3 py-1 rounded-full border transition-all ${
                  onlyFeatured
                    ? "bg-[#6F4E37] text-[#FFFDF7] border-[#6F4E37]"
                    : "bg-[#F5E6CA] text-[#4B3832] border-[#DCC7AA] hover:border-[#6F4E37]"
                }`}
              >
                ★ Featured Only
              </button>

              {(selectedCategory !== "All" || selectedRegion !== "All" || selectedDistance !== "All" || onlyFeatured) && (
                <button
                  onClick={() => {
                    setSelectedCategory("All");
                    setSelectedRegion("All");
                    setSelectedDistance("All");
                    setOnlyFeatured(false);
                  }}
                  className="text-xs font-bold text-[#6F4E37] hover:underline"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div>
            <span className="text-[11px] font-bold text-[#6F4E37] uppercase tracking-wider block mb-2">
              BY CATEGORY:
            </span>
            <div className="flex flex-nowrap overflow-x-auto sm:flex-wrap gap-2 pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-xl border transition-all ${
                    selectedCategory === cat
                      ? "bg-[#6F4E37] text-[#FFFDF7] border-[#6F4E37]"
                      : "bg-[#FFFDF7] text-[#6F4E37] border-[#DCC7AA] hover:border-[#6F4E37]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Region Filter Pills */}
          <div>
            <span className="text-[11px] font-bold text-[#6F4E37] uppercase tracking-wider block mb-2">
              BY REGION:
            </span>
            <div className="flex flex-nowrap overflow-x-auto sm:flex-wrap gap-2 pb-1">
              {regions.map((reg) => (
                <button
                  key={reg}
                  onClick={() => setSelectedRegion(reg)}
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-xl border transition-all ${
                    selectedRegion === reg
                      ? "bg-[#6F4E37] text-[#FFFDF7] border-[#6F4E37]"
                      : "bg-[#FFFDF7] text-[#6F4E37] border-[#DCC7AA] hover:border-[#6F4E37]"
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          {/* Distance Filter Pills */}
          <div>
            <span className="text-[11px] font-bold text-[#6F4E37] uppercase tracking-wider block mb-2">
              BY DISTANCE FROM BENGALURU:
            </span>
            <div className="flex flex-nowrap overflow-x-auto sm:flex-wrap gap-2 pb-1">
              {distanceRanges.map((dist) => (
                <button
                  key={dist.value}
                  onClick={() => setSelectedDistance(dist.value)}
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-xl border transition-all ${
                    selectedDistance === dist.value
                      ? "bg-[#6F4E37] text-[#FFFDF7] border-[#6F4E37]"
                      : "bg-[#FFFDF7] text-[#6F4E37] border-[#DCC7AA] hover:border-[#6F4E37]"
                  }`}
                >
                  {dist.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* DESTINATION CARDS GRID */}
        {filteredDestinations.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDestinations.slice(0, visibleCount).map((destination) => (
                <DestinationCard key={destination.id} destination={destination} />
              ))}
            </div>

            {visibleCount < filteredDestinations.length && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 24)}
                  className="inline-flex items-center justify-center px-8 py-3.5 bg-[#6F4E37] hover:bg-[#4B3832] text-[#FFFDF7] text-xs font-extrabold uppercase tracking-wider rounded-full transition-colors shadow-sm min-h-[46px]"
                >
                  Load More Destinations ({filteredDestinations.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16 bg-[#FFFDF7] rounded-3xl border border-[#DCC7AA]">
            <h3 className="text-lg font-bold text-[#4B3832] mb-2">No Destinations Found</h3>
            <p className="text-sm text-[#6F4E37] mb-4 font-medium">
              No destinations match your active category, region, or distance filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSelectedRegion("All");
                setSelectedDistance("All");
              }}
              className="text-xs font-bold text-[#FFFDF7] bg-[#6F4E37] px-5 py-2.5 rounded-xl border border-[#6F4E37] hover:bg-[#4B3832] transition-all"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
