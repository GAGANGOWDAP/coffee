import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import {
  Package as PackageIcon,
  Search,
  ArrowUpDown,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { PACKAGES } from "../data/packages";
import PackageCard from "../components/PackageCard";
import SEO from "../components/SEO";
import { getPackagesIndexSchema } from "../utils/seoSchemas";

export default function PackagesIndexPage() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedDuration, setSelectedDuration] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("default");

  const carouselRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [canScrollPrev, setCanScrollPrev] = useState<boolean>(false);
  const [canScrollNext, setCanScrollNext] = useState<boolean>(true);
  const [hasOverflow, setHasOverflow] = useState<boolean>(true);

  const categories = useMemo(() => {
    const uniqueCats = Array.from(new Set(PACKAGES.map((p) => p.category)));
    return ["All", ...uniqueCats];
  }, []);

  const durations = [
    { label: "All Durations", value: "All" },
    { label: "1 Day", value: "1 Day" },
    { label: "2 Days", value: "2 Days" },
    { label: "3 Days", value: "3 Days" },
    { label: "4 Days", value: "4 Days" },
    { label: "5+ Days", value: "5+" },
  ];

  const filteredAndSortedPackages = useMemo(() => {
    let result = PACKAGES.filter((pkg) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = pkg.title.toLowerCase().includes(q);
        const matchesRoute = pkg.route.toLowerCase().includes(q);
        const matchesCat = pkg.category.toLowerCase().includes(q);
        if (!matchesTitle && !matchesRoute && !matchesCat) return false;
      }

      if (selectedCategory !== "All") {
        if (pkg.category.toLowerCase() !== selectedCategory.toLowerCase()) {
          return false;
        }
      }

      if (selectedDuration !== "All") {
        const d = pkg.duration.toLowerCase();
        if (selectedDuration === "1 Day" && !d.includes("1 day")) return false;
        if (selectedDuration === "2 Days" && !d.includes("2 day")) return false;
        if (selectedDuration === "3 Days" && !d.includes("3 day")) return false;
        if (selectedDuration === "4 Days" && !d.includes("4 day")) return false;
        if (
          selectedDuration === "5+" &&
          !(
            d.includes("5 day") ||
            d.includes("6 day") ||
            d.includes("7 day") ||
            d.includes("10 day")
          )
        ) {
          return false;
        }
      }

      return true;
    });

    if (sortBy === "a-z") {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "duration-asc") {
      result = [...result].sort((a, b) => a.duration.localeCompare(b.duration));
    } else if (sortBy === "duration-desc") {
      result = [...result].sort((a, b) => b.duration.localeCompare(a.duration));
    }

    return result;
  }, [searchQuery, selectedCategory, selectedDuration, sortBy]);

  const updateScrollState = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 1) {
      setHasOverflow(false);
      setScrollProgress(100);
      setCanScrollPrev(false);
      setCanScrollNext(false);
      return;
    }
    setHasOverflow(true);
    const current = el.scrollLeft;
    setScrollProgress(Math.min(100, Math.max(0, (current / maxScroll) * 100)));
    setCanScrollPrev(current > 4);
    setCanScrollNext(current < maxScroll - 4);
  }, []);

  // Reset carousel position whenever filters or sorting change
  useEffect(() => {
    const el = carouselRef.current;
    if (el) {
      el.scrollTo({ left: 0, behavior: "auto" });
    }
    const timer = setTimeout(updateScrollState, 50);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory, selectedDuration, sortBy, updateScrollState]);

  useEffect(() => {
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollCarousel = (direction: "prev" | "next") => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.72, 280);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedDuration("All");
    setSortBy("default");
  };

  const hasActiveFilters =
    Boolean(searchQuery) ||
    selectedCategory !== "All" ||
    selectedDuration !== "All" ||
    sortBy !== "default";

  return (
    <div className="bg-[#F5EBDD] text-[#4B3832] min-h-screen overflow-x-hidden">
      <SEO
        title="Karnataka Tour Packages from Bangalore | Weekend & Family Trips | Coffee Cabs"
        description="Book Karnataka tour packages from Bangalore with Coffee Cabs. Explore Bangalore weekend trip packages and family trip packages from Bangalore with private chauffeurs."
        canonicalUrl="https://gagangowdap.github.io/coffee/travel/packages"
        schemaJson={getPackagesIndexSchema()}
      />

      {/* HEADER HERO */}
      <section className="relative bg-[#3D302B] text-[#FFFDF7] border-b border-[#DCC7AA] min-h-[100svh] flex flex-col justify-center pt-20 sm:pt-28 pb-10 sm:pb-14 px-4 sm:px-8 text-center overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/packages-hero.webp`}
          alt="Hampi Karnataka sunset heritage landscape"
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
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#3D302B] bg-[#D8A92E] px-4 py-1.5 rounded-full mb-4 shadow-2xs">
            <PackageIcon size={15} />
            <span>CUSTOM CHAUFFEUR TOUR PACKAGES</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#FFFDF7] tracking-tight mb-3">
            Outstation Tour Packages from Bengaluru
          </h1>

          <p className="text-[#FFFDF7] text-sm md:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            Hassle-free outstation holidays with dedicated vehicles and experienced drivers. Enjoy transparent owner-approved pricing on enquiry.
          </p>
        </div>
      </section>

      {/* EXPLORE OUR JOURNEYS (DARK COFFEE OUTER SECTION) */}
      <section id="explore-journeys" className="bg-[#3D302B] py-12 md:py-16 px-3 sm:px-6 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          {/* Heading & Count on Dark Coffee Background */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 px-1">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-[#F5EBDD]">
                EXPLORE OUR JOURNEYS
              </h2>
              <p className="text-xs font-semibold text-[#F5EBDD]/80 mt-1">
                Showing {filteredAndSortedPackages.length} of {PACKAGES.length} curated packages
              </p>
            </div>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="self-start sm:self-auto text-xs font-bold text-[#D8A92E] hover:text-[#F5EBDD] underline underline-offset-4"
              >
                Clear All Filters
              </button>
            )}
          </div>

          {/* WARM-CREAM CATALOGUE PANEL */}
          <div className="bg-[#F5EBDD] rounded-[2rem] p-5 sm:p-8 md:p-10 shadow-2xl border border-[#DCC7AA]/60">

          {/* Horizontal Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 text-xs font-bold px-4 py-2 rounded-full transition-all border ${
                  selectedCategory === cat
                    ? "bg-[#D8A92E] text-[#3D302B] border-[#D8A92E] shadow-sm"
                    : "bg-[#FFFDF7] text-[#4B3832] border-[#DCC7AA] hover:border-[#6F4E37]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search, Duration & Sort Controls */}
          <div className="bg-[#FFFDF7]/80 border border-[#DCC7AA] rounded-2xl p-4 mb-8 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
              <div className="md:col-span-2 relative">
                <Search
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6F4E37]"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search packages by title, route, or destination..."
                  className="w-full bg-[#FFFDF7] border border-[#DCC7AA] rounded-xl pl-10 pr-9 py-2.5 text-sm text-[#4B3832] placeholder-[#6F4E37]/60 focus:outline-none focus:border-[#6F4E37]"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6F4E37] hover:text-[#3D302B]"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between md:justify-end gap-2">
                <div className="flex items-center gap-1.5 text-xs text-[#6F4E37] font-bold">
                  <ArrowUpDown size={15} />
                  <span>SORT:</span>
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#FFFDF7] text-[#4B3832] border border-[#DCC7AA] rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#6F4E37]"
                >
                  <option value="default">Default Catalog Order</option>
                  <option value="a-z">Title (A – Z)</option>
                  <option value="duration-asc">Duration (Short to Long)</option>
                  <option value="duration-desc">Duration (Long to Short)</option>
                </select>
              </div>
            </div>

            {/* Duration Filter Pills */}
            <div className="flex flex-nowrap overflow-x-auto sm:flex-wrap items-center gap-2 pt-1 pb-1">
              <span className="text-[11px] font-bold text-[#6F4E37] uppercase tracking-wider mr-1">
                Duration:
              </span>
              {durations.map((dur) => (
                <button
                  key={dur.value}
                  onClick={() => setSelectedDuration(dur.value)}
                  className={`text-xs font-semibold px-3 py-1 rounded-full border transition-all ${
                    selectedDuration === dur.value
                      ? "bg-[#4B3832] text-[#FFFDF7] border-[#4B3832]"
                      : "bg-[#FFFDF7] text-[#4B3832] border-[#DCC7AA] hover:border-[#6F4E37]"
                  }`}
                >
                  {dur.label}
                </button>
              ))}
            </div>
          </div>

          {/* ONE CONTINUOUS HORIZONTAL CAROUSEL */}
          {filteredAndSortedPackages.length > 0 ? (
            <div>
              <div
                ref={carouselRef}
                onScroll={updateScrollState}
                tabIndex={0}
                aria-label="Tour packages carousel"
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") {
                    e.preventDefault();
                    scrollCarousel("next");
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    scrollCarousel("prev");
                  }
                }}
                className="flex gap-5 sm:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4E37] rounded-2xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
              >
                {filteredAndSortedPackages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="shrink-0 snap-start w-[84%] sm:w-[62%] md:w-[46%] lg:w-[29.5%]"
                  >
                    <PackageCard pkg={pkg} />
                  </div>
                ))}
              </div>

              {/* Bottom Progress Indicator & Circular Navigation Arrows */}
              {hasOverflow && (
                <div className="mt-7 flex items-center justify-between gap-6">
                  <div className="flex-1 max-w-xs h-1 bg-[#DCC7AA] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#3D302B] rounded-full transition-all duration-150"
                      style={{ width: `${Math.max(scrollProgress, 12)}%` }}
                    />
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      onClick={() => scrollCarousel("prev")}
                      disabled={!canScrollPrev}
                      aria-label="Previous packages"
                      className="w-10 h-10 rounded-full border border-[#DCC7AA] bg-[#FFFDF7] text-[#3D302B] flex items-center justify-center transition-all hover:bg-[#F5E6CA] disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={() => scrollCarousel("next")}
                      disabled={!canScrollNext}
                      aria-label="Next packages"
                      className="w-10 h-10 rounded-full bg-[#D8A92E] text-[#3D302B] flex items-center justify-center transition-all hover:bg-[#c49722] disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-14 bg-[#FFFDF7] rounded-2xl border border-[#DCC7AA]">
              <h3 className="text-lg font-bold text-[#4B3832] mb-2">
                No Packages Found
              </h3>
              <p className="text-sm text-[#6F4E37] mb-4">
                No tour packages match your active search terms, duration, or category filters.
              </p>
              <button
                onClick={resetFilters}
                className="text-xs font-bold text-[#FFFDF7] bg-[#6F4E37] px-5 py-2.5 rounded-xl hover:bg-[#4B3832] transition-all"
              >
                Clear Filters
              </button>
            </div>
          )}
          </div>
        </div>
      </section>
    </div>
  );
}
