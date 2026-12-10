import { Link } from "react-router";
import { Clock, Car, ArrowRight } from "lucide-react";
import { TourPackage } from "../data/packages";
import { DESTINATIONS } from "../data/destinations";

interface PackageCardProps {
  pkg: TourPackage;
}

export default function PackageCard({ pkg }: PackageCardProps) {
  const primaryDestination = DESTINATIONS.find((d) =>
    pkg.destinationIds.includes(d.id)
  );
  const fallbackSrc =
    primaryDestination?.heroImage ||
    `${import.meta.env.BASE_URL}images/destinations/001-bengaluru.webp`;
  const imageSrc = `${import.meta.env.BASE_URL}images/packages/${pkg.id}.png`;

  const shortDescription =
    pkg.dayWiseItinerary[0]?.highlights?.slice(0, 2).join(" • ") || pkg.route;

  return (
    <article className="group flex flex-col w-full">
      {/* Photographic Card */}
      <div className="relative h-[360px] sm:h-[400px] rounded-2xl overflow-hidden bg-[#3D302B] shadow-md">
        <img
          src={imageSrc}
          alt={pkg.title}
          loading="lazy"
          onError={(e) => {
            if (e.currentTarget.src !== fallbackSrc) {
              e.currentTarget.src = fallbackSrc;
            }
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Subtle Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#3D302B]/95 via-[#3D302B]/35 to-[#3D302B]/15" />

        {/* Top Category Badge */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider bg-[#3D302B]/80 backdrop-blur-sm text-[#F5E6CA] px-3 py-1 rounded-full border border-[#F5E6CA]/20">
            {pkg.category}
          </span>
          <span className="text-[10px] font-bold bg-[#D8A92E] text-[#3D302B] px-2.5 py-1 rounded-full">
            {pkg.pricingStatus === "approved"
              ? pkg.startingFareNote || "Approved Fare"
              : "Fare on Enquiry"}
          </span>
        </div>

        {/* Bottom Overlay Content */}
        <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col justify-end">
          <h3 className="text-lg sm:text-xl font-extrabold uppercase tracking-wide text-[#FFFDF7] leading-tight line-clamp-2 mb-1.5">
            {pkg.title}
          </h3>

          <p className="text-xs text-[#F5E6CA]/90 line-clamp-2 mb-4 leading-relaxed">
            {shortDescription}
          </p>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5">
            <Link
              to={`/booking?package=${encodeURIComponent(pkg.title)}`}
              className="flex-1 text-center bg-[#D8A92E] hover:bg-[#c49722] text-[#3D302B] text-[11px] font-extrabold uppercase tracking-wider py-2.5 px-3 rounded-xl transition-colors shadow-sm"
            >
              BOOK NOW
            </Link>
            <Link
              to={`/travel/packages/${pkg.slug}`}
              className="flex-1 text-center bg-[#FFFDF7]/15 hover:bg-[#FFFDF7]/25 backdrop-blur-sm border border-[#FFFDF7]/40 text-[#FFFDF7] text-[11px] font-bold uppercase tracking-wider py-2.5 px-3 rounded-xl transition-colors flex items-center justify-center gap-1"
            >
              <span>MORE INFO</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>

      {/* Metadata Below Image */}
      <div className="pt-3.5 px-1">
        <p className="text-xs font-bold text-[#3D302B] line-clamp-1">
          {pkg.route}
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs font-semibold text-[#6F4E37] uppercase tracking-wider">
          <span className="inline-flex items-center gap-1">
            <Clock size={12} />
            {pkg.duration}
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <Car size={12} />
            Innova, Urbania, TT
          </span>
        </div>
      </div>
    </article>
  );
}
