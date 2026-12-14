import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown, ArrowRight, MessageCircle } from "lucide-react";
import { Link, useLocation } from "react-router";
import { trackWhatsAppClick } from "../utils/analytics";

const PRIMARY_LINKS = [
  { label: "Home", to: "/" },
  { label: "Travel", to: "/travel" },
  { label: "Fleet", to: "/fleet" },
  { label: "Packages", to: "/travel/packages" },
  { label: "Routes", to: "/routes" },
];

const MORE_LINKS = [
  { label: "Pricing", to: "/pricing" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 16;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  // Close More dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Escape key handling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (moreOpen) setMoreOpen(false);
        if (menuOpen) {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen, moreOpen]);

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    if (path === "/travel") {
      return (
        location.pathname === "/travel" ||
        location.pathname.startsWith("/travel/destinations")
      );
    }
    return (
      location.pathname === path || location.pathname.startsWith(`${path}/`)
    );
  };

  const isMoreActive = MORE_LINKS.some((item) => isActive(item.to));

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <nav
        aria-label="Main Navigation"
        className="pointer-events-auto max-w-6xl mx-auto bg-[#FFFDF7] text-[#3D302B] border border-[#DCC7AA]/80 rounded-full px-3 sm:px-5 h-[60px] sm:h-[68px] flex items-center justify-between gap-4 shadow-[0_10px_30px_rgba(61,48,43,0.12),inset_0_1px_0_rgba(255,255,255,0.9)]"
      >
        {/* Left: Direct Logo */}
        <Link
          to="/"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4E37] rounded-lg py-1 pl-1"
          aria-label="Coffee Cabs Home"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/logo.png`}
            alt="Coffee Cabs"
            decoding="sync"
            style={{ imageRendering: "-webkit-optimize-contrast" }}
            className="h-11 sm:h-14 lg:h-16 w-auto object-contain"
          />
        </Link>

        {/* Center: Desktop Navigation Links */}
        <div className="hidden lg:flex items-center justify-center gap-6 xl:gap-7">
          {PRIMARY_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-semibold transition-colors py-1.5 relative whitespace-nowrap ${
                isActive(link.to)
                  ? "text-[#6F4E37] font-bold"
                  : "text-[#3D302B] hover:text-[#6F4E37]"
              }`}
            >
              {link.label}
              {isActive(link.to) && (
                <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#6F4E37] rounded-full" />
              )}
            </Link>
          ))}
          <Link
            to="/contact"
            className={`text-sm font-semibold transition-colors py-1.5 relative whitespace-nowrap ${
              isActive("/contact")
                ? "text-[#6F4E37] font-bold"
                : "text-[#3D302B] hover:text-[#6F4E37]"
            }`}
          >
            Contact
            {isActive("/contact") && (
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#6F4E37] rounded-full" />
            )}
          </Link>
        </div>

        {/* Right: Book Now Pill CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            to="/booking"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#3D302B] hover:bg-[#4B3832] text-[#FFFDF7] text-sm font-bold tracking-wide shadow-sm transition-all whitespace-nowrap"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile / Tablet Hamburger */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="lg:hidden w-11 h-11 rounded-xl border border-[#DCC7AA] text-[#3D302B] flex items-center justify-center hover:bg-[#F5E6CA] transition-colors"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile / Tablet Slide-Down Drawer */}
      {menuOpen && (
        <div className="lg:hidden pointer-events-auto max-w-6xl mx-auto mt-2 bg-[#FFFDF7] border border-[#DCC7AA] rounded-3xl px-4 py-4 space-y-1 shadow-lg max-h-[calc(100svh-96px)] overflow-y-auto">
          {[...PRIMARY_LINKS, ...MORE_LINKS].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold min-h-[44px] transition-colors ${
                isActive(link.to)
                  ? "bg-[#F5E6CA] text-[#6F4E37] font-bold"
                  : "text-[#3D302B] hover:bg-[#F5EBDD]"
              }`}
            >
              <span>{link.label}</span>
            </Link>
          ))}

          <div className="pt-3 mt-2 border-t border-[#DCC7AA] flex flex-col gap-2.5">
            <Link
              to="/booking"
              onClick={() => setMenuOpen(false)}
              className="w-full py-3 px-5 bg-[#6F4E37] hover:bg-[#4B3832] text-[#FFFDF7] text-xs font-extrabold uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 min-h-[44px]"
            >
              <span>Request Booking</span>
              <ArrowRight size={14} />
            </Link>

            <a
              href="https://wa.me/917676726209?text=Hi%20Coffee%20Cabs!%20I%20would%20like%20to%20inquire%20about%20a%20cab%20booking."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWhatsAppClick("navbar_mobile");
                setMenuOpen(false);
              }}
              className="w-full py-3 px-5 bg-[#F5E6CA] text-[#3D302B] border border-[#DCC7AA] text-xs font-bold uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 min-h-[44px]"
            >
              <MessageCircle size={15} className="text-[#6F4E37]" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
