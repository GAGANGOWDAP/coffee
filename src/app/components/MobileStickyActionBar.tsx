import { CalendarCheck, Phone, MessageCircle } from "lucide-react";
import { Link, useLocation } from "react-router";
import { trackPhoneCallClick, trackWhatsAppClick } from "../utils/analytics";

export default function MobileStickyActionBar() {
  const location = useLocation();
  const isBooking = location.pathname.startsWith("/booking");

  const itemBase =
    "flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-full transition-all duration-200 min-h-[48px] focus-visible:outline-2 focus-visible:outline-[#3D302B]";
  const activeClass = "bg-[#3D302B] text-[#FFFDF7] shadow-sm";
  const inactiveClass = "text-[#4B3832] hover:text-[#3D302B] active:scale-95";

  return (
    <div
      className="sm:hidden fixed bottom-0 inset-x-0 z-40 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] pointer-events-none"
      aria-label="Quick mobile action bar"
    >
      <nav
        className="pointer-events-auto max-w-md mx-auto bg-[#FFFDF7] border border-[#DCC7AA]/80 rounded-full p-1.5 shadow-[0_10px_30px_rgba(61,48,43,0.14),inset_0_1px_0_rgba(255,255,255,0.9)]"
        aria-label="Primary mobile quick actions"
      >
        <div className="grid grid-cols-3 gap-1 items-center">
          <Link
            to="/booking"
            className={`${itemBase} ${isBooking ? activeClass : inactiveClass}`}
            aria-current={isBooking ? "page" : undefined}
            aria-label="Request a vehicle booking or quote"
          >
            <CalendarCheck size={18} strokeWidth={2.2} className="shrink-0" />
            <span className="text-[11px] font-bold leading-none">Book</span>
          </Link>

          <a
            href="tel:+917676726209"
            onClick={() => trackPhoneCallClick("mobile_sticky_bar")}
            className={`${itemBase} ${inactiveClass}`}
            aria-label="Call Coffee Cabs at +91 76767 26209"
          >
            <Phone size={18} strokeWidth={2.2} className="shrink-0" />
            <span className="text-[11px] font-bold leading-none">Call</span>
          </a>

          <a
            href="https://wa.me/917676726209"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("mobile_sticky_bar")}
            className={`${itemBase} ${inactiveClass}`}
            aria-label="Contact Coffee Cabs on WhatsApp"
          >
            <MessageCircle size={18} strokeWidth={2.2} className="shrink-0" />
            <span className="text-[11px] font-bold leading-none">WhatsApp</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
