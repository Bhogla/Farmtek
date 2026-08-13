import { Phone, MessageCircle } from "lucide-react";
import { company } from "../data/company";

const primary = company.phones[0];
const telHref = `tel:${primary.replace(/[^+\d]/g, "")}`;
const waHref = `https://wa.me/${primary.replace(/[^\d]/g, "")}`;

/** Fixed call + WhatsApp affordances, matching the parent site convention. */
export function FloatingActions() {
  return (
    <div
      className="fixed bottom-5 right-5 flex flex-col gap-3 sm:bottom-7 sm:right-7"
      style={{ zIndex: "var(--z-float)" }}
    >
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Farmtek on WhatsApp"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-ink text-peach transition-transform duration-300 hover:-translate-y-0.5 hover:bg-ink-2"
        style={{ transitionTimingFunction: "var(--ease-out-quint)" }}
      >
        <MessageCircle size={22} aria-hidden />
      </a>
      <a
        href={telHref}
        aria-label={`Call Farmtek at ${primary}`}
        className="flex h-13 w-13 items-center justify-center rounded-full bg-farmtek-red text-white transition-transform duration-300 hover:-translate-y-0.5 hover:bg-farmtek-red-deep"
        style={{ transitionTimingFunction: "var(--ease-out-quint)" }}
      >
        <Phone size={21} aria-hidden />
      </a>
    </div>
  );
}
