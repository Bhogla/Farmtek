import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Section } from "../components/ui/Section";
import { Kicker } from "../components/ui/Kicker";
import { Reveal } from "../components/ui/Reveal";
import { EnquiryForm } from "../components/EnquiryForm";
import { company } from "../data/company";
import { contactPage } from "../data/pages";

const telHref = (p: string) => `tel:${p.replace(/[^+\d]/g, "")}`;

function EmailDisplay({ email }: { email: string }) {
  const [local, domain] = email.split("@");
  return (
    <>
      {local}
      <wbr />@{domain}
    </>
  );
}

export function Contact() {
  return (
    <>
      <PageHeader {...contactPage.header} />

      <Section tone="light" className="pt-8 sm:pt-10">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Details */}
          <Reveal>
            <Kicker className="mb-8">Reach us</Kicker>
            <ul className="flex flex-col">
              <li className="flex items-start gap-4 border-b border-[var(--hairline-strong)] py-5">
                <MapPin size={22} className="mt-0.5 flex-none text-farmtek-red" aria-hidden />
                <div>
                  <p className="font-display text-sm font-semibold text-ink-muted">Address</p>
                  <p className="mt-1 text-[1.1rem] text-ink">
                    {company.address.line}
                    <br />
                    {company.address.state}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4 border-b border-[var(--hairline-strong)] py-5">
                <Phone size={22} className="mt-0.5 flex-none text-farmtek-red" aria-hidden />
                <div>
                  <p className="font-display text-sm font-semibold text-ink-muted">Phone</p>
                  <div className="mt-1 flex flex-col gap-2">
                    {company.phones.map((p) => (
                      <a
                        key={p}
                        href={telHref(p)}
                        className="link-underline tnum inline-flex min-h-[44px] w-fit items-center text-[1.1rem] text-ink hover:text-farmtek-red"
                      >
                        {p}
                      </a>
                    ))}
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-4 border-b border-[var(--hairline-strong)] py-5">
                <Mail size={22} className="mt-0.5 flex-none text-farmtek-red" aria-hidden />
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-ink-muted">Email</p>
                  <a
                    href={`mailto:${company.email}`}
                    className="link-underline mt-1 inline-flex min-h-[44px] items-center text-[1.1rem] text-ink hover:text-farmtek-red max-sm:text-[1rem]"
                  >
                    <EmailDisplay email={company.email} />
                  </a>
                </div>
              </li>

              {import.meta.env.DEV && (
                <li className="flex items-start gap-4 py-5">
                  <Clock size={22} className="mt-0.5 flex-none text-ink-muted" aria-hidden />
                  <div>
                    <p className="font-display text-sm font-semibold text-ink-muted">Hours</p>
                    <p className="mt-1 text-[0.95rem] italic text-ink-muted">
                      {contactPage.hoursPlaceholder}
                    </p>
                  </div>
                </li>
              )}
            </ul>

            {import.meta.env.DEV && (
              <p className="mt-6 text-[0.9rem] italic text-ink-muted">
                {contactPage.mapPlaceholder}
              </p>
            )}
          </Reveal>

          {/* Form */}
          <Reveal delay={0.08}>
            <EnquiryForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
