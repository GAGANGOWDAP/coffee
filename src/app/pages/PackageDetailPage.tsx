import { useState } from "react";
import { useParams, Link } from "react-router";
import {
  Clock,
  Navigation,
  CheckCircle2,
  XCircle,
  Car,
  ShieldCheck,
  Calendar,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { PACKAGES } from "../data/packages";
import { VEHICLES } from "../data/vehicles";
import { DESTINATIONS } from "../data/destinations";
import DestinationCard from "../components/DestinationCard";
import PackageCard from "../components/PackageCard";
import SEO from "../components/SEO";
import { getPackageDetailSchema } from "../utils/seoSchemas";

export default function PackageDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const pkg = PACKAGES.find((p) => p.slug === slug);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  if (!pkg) {
    return (
      <div className="pt-28 pb-16 min-h-screen bg-[#FFFDF7] text-[#4B3832] flex items-center justify-center px-4">
        <div className="text-center max-w-md bg-[#FFFDF7] p-8 rounded-3xl border border-[#DCC7AA] shadow-sm">
          <h1 className="text-2xl font-bold text-[#4B3832] mb-3">
            Tour Package Not Found
          </h1>
          <p className="text-sm text-[#6F4E37] mb-6">
            The requested tour package could not be found in our packages catalog.
          </p>
          <Link
            to="/travel/packages"
            className="inline-flex items-center gap-2 bg-[#6F4E37] text-[#FFFDF7] font-extrabold text-xs px-6 py-3 rounded-xl transition-all hover:bg-[#4B3832]"
          >
            <ArrowLeft size={16} />
            <span>EXPLORE ALL PACKAGES</span>
          </Link>
        </div>
      </div>
    );
  }

  const suitableVehicles = VEHICLES.filter((v) =>
    pkg.vehicleIds.includes(v.id)
  );
  const includedDestinations = DESTINATIONS.filter((d) =>
    pkg.destinationIds.includes(d.id)
  );
  const relatedPackages = PACKAGES.filter((p) => p.id !== pkg.id).slice(0, 3);

  const fallbackHeroImg =
    includedDestinations[0]?.heroImage ||
    `${import.meta.env.BASE_URL}images/destinations/001-bengaluru.webp`;
  const heroImg = `${import.meta.env.BASE_URL}images/packages/${pkg.id}.webp`;

  const whatsappMsg = encodeURIComponent(
    `Hi Coffee Cabs! I would like to inquire about booking the "${pkg.title}" (${pkg.duration}). Please share vehicle availability & fare details.`
  );

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://gagangowdap.github.io/coffee/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Travel",
        item: "https://gagangowdap.github.io/coffee/travel",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Packages",
        item: "https://gagangowdap.github.io/coffee/travel/packages",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: pkg.title,
        item: `https://gagangowdap.github.io/coffee/travel/packages/${pkg.slug}`,
      },
    ],
  };

  return (
    <article className="pt-20 bg-[#FFFDF7] text-[#4B3832] min-h-screen overflow-x-hidden">
      <SEO
        title={`${pkg.title} (${pkg.duration}) Tour Package`}
        description={`Book ${pkg.title}. Route: ${pkg.route}. Duration: ${pkg.duration}. Rent Toyota Innova Crysta, Force Urbania or Tempo Traveller with Coffee Cabs.`}
        canonicalUrl={`https://gagangowdap.github.io/coffee/travel/packages/${pkg.slug}`}
        schemaJson={[getPackageDetailSchema(pkg), breadcrumbSchema]}
      />

      {/* PHOTOGRAPHIC HERO */}
      <section className="relative bg-[#3D302B] text-[#FFFDF7] overflow-hidden border-b border-[#DCC7AA]">
        <img
          src={heroImg}
          alt={pkg.title}
          onError={(e) => {
            if (e.currentTarget.src !== fallbackHeroImg) {
              e.currentTarget.src = fallbackHeroImg;
            }
          }}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3D302B] via-[#3D302B]/70 to-[#3D302B]/50" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-12 md:py-16">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[#F5E6CA]/85 mb-6 min-w-0"
          >
            <Link to="/" className="hover:text-[#FFFDF7] shrink-0">
              Home
            </Link>
            <span className="shrink-0">/</span>
            <Link to="/travel" className="hover:text-[#FFFDF7] shrink-0">
              Travel
            </Link>
            <span className="shrink-0">/</span>
            <Link
              to="/travel/packages"
              className="hover:text-[#FFFDF7] shrink-0"
            >
              Packages
            </Link>
            <span className="shrink-0">/</span>
            <span className="text-[#FFFDF7] font-bold truncate">
              {pkg.title}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="bg-[#D8A92E] text-[#3D302B] text-xs font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider">
              {pkg.category}
            </span>
            <span className="flex items-center gap-1 text-xs font-bold text-[#FFFDF7] bg-[#FFFDF7]/15 backdrop-blur-sm px-3 py-1 rounded-full border border-[#FFFDF7]/25">
              <Clock size={14} className="text-[#D8A92E]" />
              {pkg.duration}
            </span>
            <span className="text-xs text-[#F5E6CA] font-semibold bg-[#FFFDF7]/10 px-3 py-1 rounded-full border border-[#FFFDF7]/20">
              ~{pkg.approximateDistance}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#FFFDF7] tracking-tight mb-4 max-w-4xl leading-tight">
            {pkg.title}
          </h1>

          <div className="flex items-start gap-2.5 text-sm text-[#F5E6CA] bg-[#3D302B]/80 backdrop-blur-sm p-4 rounded-2xl border border-[#F5E6CA]/20 max-w-3xl">
            <Navigation size={18} className="text-[#D8A92E] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#FFFDF7]">Route Circuit:</strong>{" "}
              {pkg.route}
            </span>
          </div>
        </div>
      </section>

      {/* MAIN LAYOUT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* LEFT COLUMN - ITINERARY & DETAILS */}
        <div className="lg:col-span-2 space-y-12">
          {/* DAY-WISE ITINERARY TIMELINE */}
          <div>
            <h2 className="text-2xl font-extrabold text-[#4B3832] mb-6 pb-2 border-b border-[#DCC7AA] flex items-center gap-2">
              <Calendar size={22} className="text-[#6F4E37]" />
              Day-Wise Tour Itinerary
            </h2>

            <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#DCC7AA]">
              {pkg.dayWiseItinerary.map((day) => (
                <div
                  key={day.day}
                  className="relative bg-[#FFFDF7] border border-[#DCC7AA] rounded-3xl p-5 sm:p-6 shadow-xs"
                >
                  <span className="absolute -left-9 sm:-left-10 top-6 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#6F4E37] text-[#FFFDF7] font-extrabold text-xs flex items-center justify-center shadow-xs">
                    D{day.day}
                  </span>

                  <h3 className="text-lg font-extrabold text-[#4B3832] mb-3">
                    {day.title}
                  </h3>

                  <div className="space-y-2 mb-4">
                    {day.activities.map((act, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#6F4E37]"
                      >
                        <span className="text-[#D8A92E] font-bold shrink-0">
                          •
                        </span>
                        <span>{act}</span>
                      </div>
                    ))}
                  </div>

                  {day.highlights.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-3 border-t border-[#DCC7AA]">
                      {day.highlights.map((hl, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-semibold bg-[#F5E6CA] text-[#4B3832] px-3 py-1 rounded-full border border-[#DCC7AA]"
                        >
                          ★ {hl}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* PICKUP & DROP LOCATIONS */}
          <div className="bg-[#F5EBDD] border border-[#DCC7AA] rounded-3xl p-6">
            <h3 className="text-lg font-extrabold text-[#4B3832] mb-3">
              Doorstep Pickup &amp; Drop Logistics
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#6F4E37]">
              <div>
                <strong className="text-[#4B3832] block mb-1">
                  PICKUP COVERAGE:
                </strong>
                <ul className="list-disc pl-4 space-y-1">
                  {pkg.pickupAreas.map((area, i) => (
                    <li key={i}>{area}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong className="text-[#4B3832] block mb-1">
                  DROP COVERAGE:
                </strong>
                <ul className="list-disc pl-4 space-y-1">
                  {pkg.dropAreas.map((area, i) => (
                    <li key={i}>{area}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* SUITABLE VEHICLES */}
          <div>
            <h2 className="text-2xl font-extrabold text-[#4B3832] mb-6 pb-2 border-b border-[#DCC7AA] flex items-center gap-2">
              <Car size={22} className="text-[#6F4E37]" />
              Available Chauffeur Fleet for this Package
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {suitableVehicles.map((v) => (
                <Link
                  key={v.id}
                  to={`/fleet/${v.slug}`}
                  className="bg-[#FFFDF7] border border-[#DCC7AA] hover:border-[#6F4E37] rounded-2xl p-4 flex items-center gap-4 shadow-xs transition-all group"
                >
                  <img
                    src={v.image}
                    alt={v.name}
                    loading="lazy"
                    decoding="async"
                    className="w-20 h-16 object-cover rounded-xl shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-bold text-[#4B3832] group-hover:text-[#6F4E37] transition-colors truncate">
                      {v.shortName}
                    </h4>
                    <p className="text-xs text-[#6F4E37]">
                      {v.seatingCapacity}
                    </p>
                    <span className="text-[11px] text-[#6F4E37] font-semibold">
                      ₹{v.pricePerKm}/km base rate
                    </span>
                  </div>
                  <ArrowRight
                    size={16}
                    className="text-[#6F4E37] shrink-0 group-hover:translate-x-0.5 transition-transform"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* INCLUSIONS & EXCLUSIONS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#FFFDF7] border border-[#DCC7AA] rounded-3xl p-6 shadow-xs">
              <h3 className="text-lg font-extrabold text-[#4B3832] mb-4 flex items-center gap-2">
                <CheckCircle2 size={18} className="text-[#6F4E37]" />
                Package Inclusions
              </h3>
              <ul className="space-y-2.5 text-xs text-[#6F4E37]">
                {pkg.inclusions.map((inc, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#6F4E37] font-bold shrink-0">✓</span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#FFFDF7] border border-[#DCC7AA] rounded-3xl p-6 shadow-xs">
              <h3 className="text-lg font-extrabold text-[#4B3832] mb-4 flex items-center gap-2">
                <XCircle size={18} className="text-[#B86F52]" />
                Exclusions &amp; Extras
              </h3>
              <ul className="space-y-2.5 text-xs text-[#6F4E37]">
                {pkg.exclusions.map((exc, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#B86F52] font-bold shrink-0">✕</span>
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* FAQS */}
          {pkg.faqs.length > 0 && (
            <div>
              <h2 className="text-2xl font-extrabold text-[#4B3832] mb-6 pb-2 border-b border-[#DCC7AA] flex items-center gap-2">
                <HelpCircle size={22} className="text-[#6F4E37]" />
                Package FAQs
              </h2>

              <div className="space-y-3">
                {pkg.faqs.map((faq, i) => (
                  <div
                    key={i}
                    className="bg-[#FFFDF7] border border-[#DCC7AA] rounded-2xl overflow-hidden shadow-xs"
                  >
                    <button
                      onClick={() =>
                        setOpenFaqIndex(openFaqIndex === i ? null : i)
                      }
                      aria-expanded={openFaqIndex === i}
                      className="w-full text-left p-4 text-sm font-bold text-[#4B3832] flex items-center justify-between gap-4 hover:text-[#6F4E37] transition-colors min-h-[48px]"
                    >
                      <span>{faq.question}</span>
                      {openFaqIndex === i ? (
                        <ChevronUp size={16} className="shrink-0" />
                      ) : (
                        <ChevronDown size={16} className="shrink-0" />
                      )}
                    </button>
                    {openFaqIndex === i && (
                      <div className="p-4 pt-3 text-xs text-[#6F4E37] border-t border-[#DCC7AA] leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN - HIGH-CONTRAST STICKY BOOKING SIDEBAR */}
        <div className="space-y-8">
          <div className="bg-[#3D302B] text-[#FFFDF7] border border-[#6F4E37] rounded-3xl p-6 shadow-lg sticky top-28">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#3D302B] bg-[#D8A92E] px-3 py-1 rounded-full inline-block mb-3">
              TRANSPARENT PRICING
            </span>

            <h3 className="text-2xl font-extrabold text-[#FFFDF7] mb-2">
              {pkg.pricingStatus === "approved"
                ? pkg.startingFareNote
                : "Owner-Approved Fare"}
            </h3>

            <p className="text-xs text-[#F5E6CA]/85 leading-relaxed mb-6">
              {pkg.notes ||
                "Final package pricing is confirmed by our reservation team based on your travel dates, pickup location, and selected vehicle."}
            </p>

            <div className="space-y-3">
              <Link
                to={`/booking?package=${encodeURIComponent(pkg.title)}`}
                className="w-full py-3.5 px-5 bg-[#D8A92E] hover:bg-[#c49722] text-[#3D302B] text-xs font-extrabold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2 min-h-[46px]"
              >
                <span>BOOK NOW</span>
                <ArrowRight size={14} />
              </Link>

              <a
                href={`https://wa.me/917676726209?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 bg-[#FFFDF7]/10 hover:bg-[#FFFDF7]/20 border border-[#F5E6CA]/30 text-[#FFFDF7] text-xs font-extrabold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2 min-h-[46px]"
              >
                <MessageCircle size={15} />
                <span>WHATSAPP ENQUIRY</span>
              </a>
            </div>

            <div className="mt-5 pt-4 border-t border-[#F5E6CA]/15 flex items-center gap-2 text-[11px] text-[#F5E6CA]/80">
              <ShieldCheck size={15} className="text-[#D8A92E] shrink-0" />
              <span>100% Owned Fleet • Verified Chauffeurs</span>
            </div>
          </div>

          {includedDestinations.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-base font-extrabold text-[#4B3832] uppercase tracking-wider">
                Destinations Covered
              </h3>
              <div className="space-y-4">
                {includedDestinations.slice(0, 2).map((dest) => (
                  <DestinationCard key={dest.id} destination={dest} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* RELATED PACKAGES */}
      {relatedPackages.length > 0 && (
        <section className="bg-[#F5EBDD] border-t border-[#DCC7AA] py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#6F4E37]">
                  EXPLORE MORE
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#4B3832] mt-1">
                  Related Tour Packages
                </h2>
              </div>
              <Link
                to="/travel/packages"
                className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#6F4E37] hover:text-[#4B3832]"
              >
                <span>VIEW ALL PACKAGES</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {relatedPackages.map((rel) => (
                <PackageCard key={rel.id} pkg={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
