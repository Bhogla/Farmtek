import { Link } from "react-router";
import { MapPin, Phone, Mail } from "lucide-react";
import { company, nav } from "../data/company";
import { Wordmark } from "./ui/Wordmark";

const telHref = (p: string) => `tel:${p.replace(/[^+\d]/g, "")}`;

export function Footer() {
  return (
    <footer className="bg-ink text-peach">
      <div className="mx-auto max-w-[1200px] px-6 pb-28 pt-16 sm:py-20">
        {/* CTA row into the wordmark */}
        <div className="flex flex-col gap-10 border-b border-[var(--hairline-dark)] pb-12 lg:flex-row lg:items-end lg:justify-between">
          <Link to="/" aria-label="Farmtek Solar — home" className="block">
            <Wordmark
              regTone="red"
              className="text-[clamp(56px,11vw,132px)] leading-[0.85] text-peach"
            />
          </Link>
          <p className="max-w-[34ch] text-[0.95rem] leading-relaxed text-ink-muted">
            Solar hardware for commercial &amp; industrial plants — structures,
            distribution boards and lighting, manufactured in Dehradun.
          </p>
        </div>

        {/* Columns */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr]">
          <div>
            <h2 className="kicker kicker--dark mb-5">Explore</h2>
            <ul className="space-y-1">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    className="link-underline inline-flex min-h-[44px] items-center text-[1.05rem] text-peach/90 hover:text-peach"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="kicker kicker--dark mb-5">Contact</h2>
            <ul className="space-y-2 text-[1.05rem]">
              <li className="flex items-start gap-3 py-1">
                <MapPin size={19} className="mt-1 flex-none text-sun" aria-hidden />
                <span className="text-peach/90">
                  {company.address.line}
                  <br />
                  {company.address.state}
                </span>
              </li>
              {company.phones.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <Phone size={19} className="flex-none text-sun" aria-hidden />
                  <a href={telHref(p)} className="link-underline tnum inline-flex min-h-[44px] items-center text-peach/90 hover:text-peach">
                    {p}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-3">
                <Mail size={19} className="mt-1 flex-none text-sun" aria-hidden />
                <a
                  href={`mailto:${company.email}`}
                  className="link-underline text-peach/90 hover:text-peach max-sm:text-[0.95rem]"
                >
                  {company.email.split("@").map((part, i) => (
                    <span key={i}>
                      {i > 0 && <><wbr />@</>}
                      {part}
                    </span>
                  ))}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:justify-self-end">
            <h2 className="kicker kicker--dark mb-5">Get started</h2>
            <p className="mb-6 max-w-[30ch] text-[1.05rem] leading-relaxed text-peach/80">
              Tell us what you're building and we'll come back with hardware
              specified for it.
            </p>
            <Link to="/contact" className="btn btn-primary">
              Start a conversation
            </Link>
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-3 border-t border-[var(--hairline-dark)] pt-8 text-[0.85rem] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName}
          </p>
          <p className="tnum">CIN {company.cin}</p>
        </div>
      </div>
    </footer>
  );
}
