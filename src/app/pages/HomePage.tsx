import { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../utils/gsapSetup";
import {
  ArrowRight,
  Search,
  Car,
  ChevronDown,
  ChevronUp,
  MapPin,
  FileText,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Award,
} from "lucide-react";
import { Link } from "react-router";
import { VEHICLES } from "../data/vehicles";
import { DESTINATIONS } from "../data/destinations";
import { PACKAGES } from "../data/packages";
import PackageCard from "../components/PackageCard";
import SEO from "../components/SEO";
import { getHomePageSchema } from "../utils/seoSchemas";
import PlanYourJourney from "../components/travel/PlanYourJourney";
import PopularRoutesSection from "../components/travel/PopularRoutesSection";

export default function HomePage() {
  const homeRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const categories = [
    "All",
    "Hill Station",
    "Heritage",
    "Nature",
    "Beach",
    "Wildlife",
    "Pilgrimage",
    "Waterfalls",
  ];

  const defaultFallbackImg = `${import.meta.env.BASE_URL}images/destinations/001-bengaluru.webp`;

  const featuredPackages = PACKAGES.slice(0, 3);

  const filteredDestinations = DESTINATIONS.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.region.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || d.categories.includes(selectedCategory);
    return matchesSearch && matchesCategory;
  }).slice(0, 8);

  const faqs = [
    {
      q: "What is the best outstation cab service in Bangalore?",
      a: "Coffee Cabs is a reliable choice for Bangalore outstation cabs, offering a 100% owned, commercial-permit registered fleet with experienced drivers for Coorg, Mysore, Chikmagalur, Ooty, Wayanad, and across Karnataka.",
      link: { to: "/fleet", label: "Explore Our Fleet" },
    },
    {
      q: "Where can I find affordable taxi services in Bangalore?",
      a: "You can book transparent, owner-approved per-kilometer outstation taxis directly with Coffee Cabs without middleman markups. Check our official tariff and driver allowance details before you travel.",
      link: { to: "/pricing", label: "View Official Pricing" },
    },
    {
      q: "How can I book cheap outstation cabs from Bangalore?",
      a: "Booking directly with a fleet owner like Coffee Cabs helps you avoid aggregator surge pricing. Share your travel dates, pickup point, and destination on our booking page or via WhatsApp (+91 76767 26209) for a clear quote.",
      link: { to: "/booking", label: "Request a Quote" },
    },
    {
      q: "Can I book outstation cabs in Bangalore with a driver?",
      a: "Yes. Every Coffee Cabs vehicle — from Innova Crysta and Force Urbania to 7+1 Luxury Tempo Travellers — comes with an experienced, uniformed chauffeur familiar with Karnataka highways and hill-station routes.",
      link: { to: "/fleet", label: "View Chauffeur-Driven Vehicles" },
    },
    {
      q: "Do you offer round-trip outstation cabs from Bangalore?",
      a: "Yes, we offer both round-trip outstation cabs and one-way drops from Bangalore to popular Karnataka and South India destinations, as well as multi-day Karnataka tour packages.",
      link: { to: "/routes", label: "Browse Outstation Routes" },
    },
    {
      q: "How can I book an outstation cab online in Bangalore?",
      a: "Fill out our online Booking & Enquiry form with your trip type, pickup date, and vehicle preference, or message us directly on WhatsApp (+91 76767 26209) for quick availability and driver confirmation.",
      link: { to: "/booking", label: "Book Online Now" },
    },
    {
      q: "What are the taxi rates in Bangalore for outstation trips?",
      a: "Coffee Cabs follows transparent per-kilometer rates (such as ₹19/km for Innova Crysta, ₹35/km for 7+1 TT Recliner, ₹38–₹50/km for Force Urbania variants, and ₹55/km for Luxury Buses) with a 300 km/day minimum billing rule plus driver daily allowance.",
      link: { to: "/pricing", label: "See Full Rate Card" },
    },
    {
      q: "What cab services does Coffee Cabs offer in Bangalore?",
      a: "We provide Bangalore outstation cabs, round-trip and one-way taxis, Kempegowda Airport transfers, corporate car rentals, family weekend trip packages, and luxury group transportation.",
      link: { to: "/travel/packages", label: "Explore Karnataka Packages" },
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  // GSAP Animations with reduced-motion & hash-navigation safety
  useGSAP(
    () => {
      if (!homeRef.current) return;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".gsap-hero-eyebrow", { y: 16, opacity: 0, duration: 0.55 })
        .from(".gsap-hero-headline", { y: 22, opacity: 0, duration: 0.65 }, "-=0.35")
        .from(".gsap-hero-desc", { y: 16, opacity: 0, duration: 0.55 }, "-=0.4")
        .from(
          ".gsap-hero-cta",
          { y: 16, opacity: 0, duration: 0.55, stagger: 0.1 },
          "-=0.4"
        );

      // Subtle scroll-reveal that never leaves hash-targeted sections invisible
      if (!window.location.hash) {
        gsap.utils
          .toArray<HTMLElement>(".gsap-section-reveal")
          .forEach((section) => {
            gsap.from(section, {
              y: 28,
              duration: 0.65,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 88%",
                once: true,
              },
            });
          });
      }
    },
    { scope: homeRef }
  );

  return (
    <div ref={homeRef} className="bg-[#FFFDF7] text-[#4B3832] overflow-x-hidden">
      <SEO
        title="Bangalore Outstation Cabs & Taxi Service | Coffee Cabs"
        description="Book reliable Bangalore outstation cabs with Coffee Cabs. Explore Karnataka, Coorg, Mysore, Chikmagalur and more with comfortable cars, experienced drivers and flexible travel packages."
        canonicalUrl="https://gagangowdap.github.io/coffee/"
        schemaJson={[getHomePageSchema(), faqSchema]}
      />

      {/* ── 1. HERO + PLAN YOUR JOURNEY ── */}
      <section className="relative bg-[#3D302B] text-[#FFFDF7] min-h-[100svh] flex flex-col justify-center pt-24 sm:pt-28 pb-10 sm:pb-12 overflow-hidden border-b border-[#4B3832]">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src={`${import.meta.env.BASE_URL}images/packages/western-ghats-1.webp`}
            alt="Winding highway through the misty green Western Ghats of Karnataka"
            {...({ fetchpriority: "high" } as React.ImgHTMLAttributes<HTMLImageElement>)}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(61,48,43,0.92) 0%, rgba(61,48,43,0.78) 50%, rgba(75,56,50,0.62) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col justify-center text-left">
              <div className="gsap-hero-eyebrow inline-flex items-center mb-5 sm:mb-4">
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] font-extrabold text-[#D8A92E] text-balance">
                  PREMIUM TRAVEL • BENGALURU &amp; BEYOND
                </span>
              </div>

              <h1 className="gsap-hero-headline text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.18] sm:leading-[1.12] text-[#FFFDF7] mb-4">
                Reliable Bangalore Outstation Cabs for Every Journey
              </h1>

              <p className="gsap-hero-desc text-[13px] sm:text-sm text-[#F5E6CA]/90 font-medium leading-[1.65] sm:leading-relaxed max-w-lg mb-7 sm:mb-6">
                Affordable outstation taxi Bangalore and Bangalore car rental with driver for airport transfers, Bangalore weekend trips, corporate travel, and Karnataka tour packages from Bangalore.
              </p>

              <div className="gsap-hero-cta flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-3">
                <Link
                  to="/booking"
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#D8A92E] text-[#3D302B] text-xs uppercase tracking-wider font-extrabold rounded-full hover:bg-[#c49722] transition-all duration-300 text-center shadow-md flex items-center justify-center gap-2 group min-h-[48px]"
                >
                  BOOK YOUR RIDE{" "}
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform shrink-0"
                  />
                </Link>
                <Link
                  to="/fleet"
                  className="w-full sm:w-auto px-6 py-3.5 bg-transparent border border-[#F5E6CA]/50 text-[#FFFDF7] hover:bg-[#FFFDF7]/10 text-xs uppercase tracking-wider font-bold rounded-full transition-all duration-300 text-center flex items-center justify-center gap-2 group min-h-[48px]"
                >
                  EXPLORE OUR FLEET{" "}
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform shrink-0"
                  />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 w-full">
              <PlanYourJourney className="w-full relative z-20 text-left shadow-lg border border-[#DCC7AA]" />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. FEATURED FLEET ── */}
      <section
        id="fleet"
        className="gsap-section-reveal py-14 sm:py-20 bg-[#F5E6CA] border-b border-[#DCC7AA]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#6F4E37] font-extrabold block mb-2">
                Our Fleet
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3D302B] tracking-tight">
                The Right Ride for Every Journey
              </h2>
              <p className="text-xs sm:text-sm text-[#6F4E37] font-medium mt-2 max-w-xl">
                From comfortable family travel to premium group journeys, find the right vehicle for your next trip.
              </p>
            </div>
            <Link
              to="/fleet"
              className="self-start md:self-auto inline-flex items-center gap-2 px-6 py-3 bg-[#4B3832] text-[#FFFDF7] text-xs font-extrabold uppercase tracking-wider rounded-full hover:bg-[#3D302B] transition-colors shrink-0 min-h-[44px]"
            >
              <span>Explore Full Fleet</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {VEHICLES.slice(0, 8).map((v) => (
              <Link
                key={v.id}
                to={`/fleet/${v.slug || v.id}`}
                className="group h-full bg-[#FFFDF7] border border-[#DCC7AA] rounded-2xl overflow-hidden hover:border-[#6F4E37]/50 hover:-translate-y-1 transition-all duration-300 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4E37]"
              >
                <div className="h-40 w-full bg-[#F5EBDD] overflow-hidden shrink-0">
                  <img
                    src={v.image}
                    alt={v.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-base font-extrabold text-[#3D302B] group-hover:text-[#6F4E37] transition-colors line-clamp-2 min-h-[2.75rem] leading-snug mb-1">
                    {v.name}
                  </h3>
                  <p className="text-xs font-bold text-[#6F4E37] mb-2">
                    {v.seats} Seater
                  </p>
                  <p className="text-xs text-[#6F4E37]/90 line-clamp-2 min-h-[2.25rem] leading-relaxed mb-4">
                    {v.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-extrabold text-[#4B3832] group-hover:text-[#6F4E37]">
                    <span>View Vehicle</span>
                    <ArrowRight
                      size={13}
                      className="group-hover:translate-x-0.5 transition-transform"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. FEATURED PACKAGES ── */}
      <section className="gsap-section-reveal py-14 sm:py-20 bg-[#FFFDF7] border-b border-[#DCC7AA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-[#6F4E37] font-extrabold mb-2">
                CURATED GETAWAYS
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#4B3832] tracking-tight">
                Featured Tour Packages
              </h2>
              <p className="text-xs sm:text-sm text-[#6F4E37] font-medium mt-2 max-w-xl">
                Handpicked outstation itineraries from Bengaluru with dedicated
                vehicles and experienced chauffeurs.
              </p>
            </div>
            <Link
              to="/travel/packages"
              className="self-start md:self-auto inline-flex items-center gap-2 px-6 py-3 bg-[#D8A92E] text-[#3D302B] text-xs font-extrabold uppercase tracking-wider rounded-full hover:bg-[#c49722] transition-colors shadow-sm min-h-[44px]"
            >
              <span>VIEW ALL PACKAGES</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. DESTINATIONS EXPLORER ── */}
      <section className="gsap-section-reveal py-14 sm:py-20 bg-[#F5EBDD] border-b border-[#DCC7AA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-[#6F4E37] font-extrabold mb-2">
                WEEKEND GETAWAYS &amp; OUTSTATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#4B3832]">
                Explore Destinations Across Karnataka
              </h2>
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
                placeholder="Search destinations..."
                aria-label="Search destinations"
                className="w-full bg-[#FFFDF7] border border-[#DCC7AA] rounded-full pl-10 pr-4 py-2.5 text-xs text-[#4B3832] placeholder-[#6F4E37]/60 focus:outline-none focus:border-[#6F4E37]"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 text-xs font-bold px-4 py-2 rounded-full border transition-all min-h-[40px] ${
                  selectedCategory === cat
                    ? "bg-[#6F4E37] text-[#FFFDF7] border-[#6F4E37]"
                    : "bg-[#FFFDF7] text-[#4B3832] border-[#DCC7AA] hover:border-[#6F4E37]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredDestinations.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredDestinations.map((d) => (
                <Link
                  key={d.id}
                  to={`/travel/destinations/${d.slug}`}
                  className="bg-[#FFFDF7] rounded-2xl overflow-hidden border border-[#DCC7AA] hover:border-[#6F4E37]/50 hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#F5E6CA] overflow-hidden relative">
                      <img
                        src={d.heroImage || defaultFallbackImg}
                        alt={`${d.name} Coffee Cabs`}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.src = defaultFallbackImg;
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3 bg-[#FFFDF7]/95 text-[#6F4E37] border border-[#DCC7AA] text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                        {d.approximateDistanceFromBengaluru}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="text-[10px] uppercase tracking-wider text-[#6F4E37] font-bold mb-1">
                        {d.region}
                      </div>
                      <h3 className="text-base font-bold text-[#4B3832] mb-1 group-hover:text-[#6F4E37] transition-colors">
                        {d.name}
                      </h3>
                      <p className="text-[11px] text-[#6F4E37] flex items-center gap-1 font-medium">
                        <MapPin size={11} className="text-[#6F4E37]" />{" "}
                        {d.approximateDriveTime}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4">
                    <div className="pt-3 border-t border-[#DCC7AA] flex items-center justify-between text-xs font-bold text-[#4B3832] group-hover:translate-x-0.5 transition-transform">
                      <span>EXPLORE GUIDE</span>
                      <ArrowRight size={12} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 px-6 bg-[#FFFDF7] rounded-2xl border border-[#DCC7AA]">
              <h3 className="text-base font-bold text-[#4B3832] mb-1.5">
                No Destinations Found
              </h3>
              <p className="text-xs text-[#6F4E37] mb-4">
                No destinations match your current search or category filter.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="text-xs font-extrabold uppercase tracking-wider text-[#FFFDF7] bg-[#6F4E37] hover:bg-[#4B3832] px-5 py-2.5 rounded-full transition-colors min-h-[40px]"
              >
                RESET FILTERS
              </button>
            </div>
          )}

          <div className="mt-10 text-center">
            <Link
              to="/travel"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#6F4E37] hover:bg-[#4B3832] text-[#FFFDF7] font-bold text-xs rounded-full shadow-sm transition-all min-h-[46px]"
            >
              <span>EXPLORE ALL KARNATAKA DESTINATIONS</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 5. HOW IT WORKS + WHY CHOOSE US ── */}
      <section
        id="about"
        className="gsap-section-reveal py-14 sm:py-20 bg-[#FFFDF7] border-b border-[#DCC7AA]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-xs uppercase tracking-[0.2em] text-[#6F4E37] font-extrabold mb-2">
              SIMPLE &amp; RELIABLE
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#4B3832] tracking-tight">
              How It Works &amp; Why Coffee Cabs
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {[
              {
                step: "01",
                title: "Choose Your Vehicle",
                desc: "Select a vehicle based on your group size and travel needs.",
                icon: Car,
              },
              {
                step: "02",
                title: "Share Your Trip",
                desc: "Send your pickup, destination, date and trip details.",
                icon: MapPin,
              },
              {
                step: "03",
                title: "Get Your Fare",
                desc: "Receive your fare details based on your selected trip and vehicle.",
                icon: FileText,
              },
              {
                step: "04",
                title: "Confirm & Ride",
                desc: "Confirm your booking and enjoy a comfortable journey.",
                icon: CheckCircle2,
              },
            ].map((s) => {
              const IconComponent = s.icon;
              return (
                <div
                  key={s.step}
                  className="bg-[#F5EBDD] border border-[#DCC7AA] p-5 sm:p-6 rounded-3xl flex flex-col items-start gap-3"
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="w-11 h-11 rounded-2xl bg-[#FFFDF7] border border-[#DCC7AA] text-[#6F4E37] flex items-center justify-center shrink-0">
                      <IconComponent size={20} />
                    </div>
                    <span className="text-[11px] font-extrabold text-[#6F4E37] uppercase tracking-wider bg-[#FFFDF7] px-2.5 py-1 rounded-full border border-[#DCC7AA]">
                      STEP {s.step}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#4B3832]">
                    {s.title}
                  </h3>
                  <p className="text-xs text-[#6F4E37] leading-relaxed font-medium">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Why Choose Us Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {[
              {
                icon: ShieldCheck,
                title: "100% Owned & Insured Fleet",
                desc: "Commercial-permit registered vehicles maintained in-house for mechanical safety and dual-AC comfort.",
              },
              {
                icon: Award,
                title: "Owner-Approved Transparent Tariffs",
                desc: "Clear per-km rates with no hidden surprises—confirm your exact quote before you ride.",
              },
              {
                icon: Clock,
                title: "24/7 Chauffeur Availability",
                desc: "Experienced, courteous drivers for airport transfers, corporate travel, and multi-day outstation trips.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#FFFDF7] border border-[#DCC7AA] rounded-2xl p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F5E6CA] text-[#6F4E37] flex items-center justify-center shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#4B3832] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6F4E37] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compact Booking CTA (replacing duplicate middle-page form) */}
          <div className="bg-[#3D302B] text-[#FFFDF7] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold mb-1">
                Ready for a Custom Quote?
              </h3>
              <p className="text-xs sm:text-sm text-[#F5E6CA]/85">
                Share your itinerary and get instant vehicle availability and
                owner-approved pricing.
              </p>
            </div>
            <Link
              to="/booking"
              className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 bg-[#D8A92E] hover:bg-[#c49722] text-[#3D302B] text-xs font-extrabold uppercase tracking-wider rounded-full transition-colors min-h-[46px]"
            >
              <span>REQUEST A QUOTE</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 7. FAQ SECTION ── */}
      <section className="gsap-section-reveal py-14 sm:py-20 bg-[#FFFDF7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-10">
            <div className="text-xs uppercase tracking-[0.2em] text-[#6F4E37] font-extrabold mb-2">
              GOT QUESTIONS?
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#4B3832]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-[#FFFDF7] rounded-2xl border border-[#DCC7AA] overflow-hidden shadow-xs"
              >
                <button
                  onClick={() =>
                    setOpenFaqIndex(openFaqIndex === index ? null : index)
                  }
                  aria-expanded={openFaqIndex === index}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-sm text-[#4B3832] min-h-[52px]"
                >
                  <span>{faq.q}</span>
                  {openFaqIndex === index ? (
                    <ChevronUp size={18} className="text-[#6F4E37] shrink-0" />
                  ) : (
                    <ChevronDown size={18} className="text-[#6F4E37] shrink-0" />
                  )}
                </button>
                {openFaqIndex === index && (
                  <div className="px-5 pb-5 text-xs text-[#6F4E37] leading-relaxed border-t border-[#DCC7AA] pt-3 font-medium">
                    <p>{faq.a}</p>
                    {faq.link && (
                      <Link
                        to={faq.link.to}
                        className="inline-flex items-center gap-1 mt-2.5 text-[#3D302B] font-bold underline decoration-[#D8A92E] underline-offset-4 hover:text-[#6F4E37]"
                      >
                        {faq.link.label} <ArrowRight size={13} />
                      </Link>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
