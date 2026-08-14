import { Section } from "../ui/Section";
import { Kicker } from "../ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { PlaceholderImg } from "../ui/PlaceholderImg";
import { projects } from "../../data/homeSections";

/** NEW — C&I Projects / Portfolio. Grid of project cards. All text PLACEHOLDER. */
export function Portfolio() {
  return (
    <Section tone="light" id="projects">
      <Reveal className="mb-12 max-w-[46ch]">
        <Kicker className="mb-5">C&amp;I Projects</Kicker>
        <h2 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
          Hardware behind real plants.
        </h2>
      </Reveal>

      <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <RevealItem key={p.name}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--hairline-strong)] bg-surface-raised transition-colors duration-300 hover:border-farmtek-red">
              {/* PLACEHOLDER: client to replace — {p.alt} */}
              <div className="aspect-[16/10] overflow-hidden bg-peach-soft">
                <PlaceholderImg
                  photoId={p.photoId}
                  alt={p.alt}
                  width={900}
                  className="transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[1.2rem] font-bold leading-tight tracking-[-0.01em] text-ink">
                    {p.name}
                  </h3>
                  <span className="tnum flex-none font-display text-sm font-semibold text-farmtek-red">
                    {p.capacity}
                  </span>
                </div>
                <p className="mt-1 text-[0.95rem] text-ink/60">{p.location}</p>
                <p className="mt-4 border-t border-[var(--hairline-strong)] pt-4 text-[0.92rem] leading-relaxed text-ink/70">
                  <span className="font-semibold text-ink/80">Supplied:</span>{" "}
                  {p.supplied}
                </p>
                <span className="mt-3 text-[0.82rem] font-medium uppercase tracking-[0.06em] text-ink/45">
                  {p.year}
                </span>
              </div>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
