import { useState } from "react";
import { Compass, Calendar, Sparkles, ArrowRight } from "lucide-react";
import { PACKAGES } from "../data/packages";

interface TripPlannerProps {
  onApplyFilters?: (filters: { duration: string; category: string }) => void;
}

export default function TripPlanner({ onApplyFilters }: TripPlannerProps) {
  const [selectedDuration, setSelectedDuration] = useState<string>("all");
  const [selectedInterest, setSelectedInterest] = useState<string>("all");

  const durations = [
    { label: "All Durations", value: "all" },
    { label: "1 Day Escape", value: "1 Day" },
    { label: "3 Days / 2 Nights", value: "3 Days" },
    { label: "4 Days Tour", value: "4 Days" },
    { label: "7 Days Grand", value: "7 Days" },
  ];

  const interests = [
    { label: "All Interests", value: "all" },
    { label: "Bengaluru nearby 1-day", value: "Bengaluru nearby 1-day" },
    { label: "Mysuru Heritage", value: "Mysuru" },
    { label: "Coorg Hill Station", value: "Coorg" },
    { label: "Chikkamagaluru Coffee", value: "Chikkamagaluru" },
    { label: "Coastal & Beach", value: "Coastal" },
    { label: "Hampi & Badami", value: "Hampi/Badami/Pattadakal" },
    { label: "Wildlife Safaris", value: "Wildlife" },
    { label: "Grand Karnataka", value: "Grand 5–7 day Karnataka" },
  ];

  const filteredPackages = PACKAGES.filter((pkg) => {
    const matchesDuration =
      selectedDuration === "all" ||
      pkg.duration.toLowerCase().includes(selectedDuration.toLowerCase());
    const matchesInterest =
      selectedInterest === "all" ||
      pkg.category.toLowerCase().includes(selectedInterest.toLowerCase());
    return matchesDuration && matchesInterest;
  });

  const handleViewMatching = () => {
    if (!onApplyFilters) return;
    const mappedDuration =
      selectedDuration === "all"
        ? "All"
        : selectedDuration === "7 Days"
        ? "5+"
        : selectedDuration;
    const mappedCategory =
      selectedInterest === "all" ? "All" : selectedInterest;
    onApplyFilters({ duration: mappedDuration, category: mappedCategory });
  };

  return (
    <section className="bg-[#F5E6CA] border border-[#DCC7AA] rounded-3xl p-6 md:p-8 shadow-sm relative overflow-hidden">
      <div className="relative z-10">
        <div className="flex items-center gap-2 text-[#6F4E37] text-xs font-extrabold uppercase tracking-widest mb-2.5">
          <Compass size={18} />
          <span>INSTANT TRIP MATCHMAKER</span>
        </div>

        <h2 className="text-2xl md:text-3xl font-extrabold text-[#4B3832] mb-2">
          Plan Your Ideal Karnataka Holiday
        </h2>
        <p className="text-[#6F4E37] text-sm max-w-2xl mb-6 leading-relaxed font-medium">
          Select your trip duration and travel interest to filter our curated Coffee Cabs packages with private chauffeur vehicles.
        </p>

        {/* Interactive Filters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#FFFDF7] p-5 rounded-2xl border border-[#DCC7AA] mb-6 shadow-xs">
          {/* Duration Filter */}
          <div>
            <label className="flex items-center gap-2 text-xs font-bold text-[#4B3832] mb-3">
              <Calendar size={14} className="text-[#6F4E37]" />
              TRIP DURATION
            </label>
            <div className="flex flex-wrap gap-2">
              {durations.map((d) => (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => setSelectedDuration(d.value)}
                  className={`text-xs font-bold px-3.5 py-2 rounded-xl border transition-all min-h-[40px] ${
                    selectedDuration === d.value
                      ? "bg-[#6F4E37] text-[#FFFDF7] border-[#6F4E37]"
                      : "bg-[#FFFDF7] text-[#4B3832] border-[#DCC7AA] hover:border-[#6F4E37]"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interest Category Filter */}
          <div>
            <label className="flex items-center gap-2 text-xs font-bold text-[#4B3832] mb-3">
              <Sparkles size={14} className="text-[#6F4E37]" />
              TRAVEL EXPERIENCE &amp; REGION
            </label>
            <div className="flex flex-wrap gap-2">
              {interests.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setSelectedInterest(cat.value)}
                  className={`text-xs font-bold px-3.5 py-2 rounded-xl border transition-all min-h-[40px] ${
                    selectedInterest === cat.value
                      ? "bg-[#6F4E37] text-[#FFFDF7] border-[#6F4E37]"
                      : "bg-[#FFFDF7] text-[#4B3832] border-[#DCC7AA] hover:border-[#6F4E37]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-xs font-semibold text-[#6F4E37]">
            {filteredPackages.length} matching{" "}
            {filteredPackages.length === 1 ? "package" : "packages"} available
          </span>

          <button
            type="button"
            onClick={handleViewMatching}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D8A92E] hover:bg-[#c49722] text-[#3D302B] text-xs font-extrabold uppercase tracking-wider rounded-xl transition-colors shadow-sm min-h-[46px]"
          >
            <span>View Matching Packages ({filteredPackages.length})</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
