import { Phone, MessageCircle } from "lucide-react";
import { company } from "../data/company";
import { useMobileMenuOpen } from "./TopBar";

const primary = company.phones[0];
const telHref = `tel:${primary.replace(/[^+\d]/g, "")}`;
const waHref = `https://wa.me/${primary.replace(/[^\d]/g, "")}`;

export function FloatingActions() {
  const menuOpen = useMobileMenuOpen();

  return (
    <div
      className={`fixed bottom-4 right-4 flex flex-col gap-3 transition-opacity duration-200 max-md:pb-[env(safe-area-inset-bottom)] sm:bottom-7 sm:right-7 ${
        menuOpen ? "pointer-events-none opacity-0" : ""
      }`}
      style={{ zIndex: "var(--z-float)" }}
    >
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Farmtek on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-peach bg-ink text-peach ring-2 ring-peach/30 transition-transform duration-300 hover:-translate-y-0.5 hover:bg-ink-2 sm:h-13 sm:w-13 sm:border-0 sm:ring-0"
        style={{ transitionTimingFunction: "var(--ease-out-quint)" }}
      >
        <MessageCircle size={22} aria-hidden />
      </a>
      <a
        href={telHref}
        aria-label={`Call Farmtek at ${primary}`}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-farmtek-red text-white transition-transform duration-300 hover:-translate-y-0.5 hover:bg-farmtek-red-deep sm:h-13 sm:w-13"
        style={{ transitionTimingFunction: "var(--ease-out-quint)" }}
      >
        <Phone size={21} aria-hidden />
      </a>
    </div>
  );
}
