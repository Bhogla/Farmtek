import { type Leader, leaders } from "../../data/leadership";
import { Section } from "../ui/Section";
import { Kicker } from "../ui/Kicker";
import { Reveal } from "../ui/Reveal";

function LeaderCard({
  leader,
  reverse = false,
}: {
  leader: Leader;
  reverse?: boolean;
}) {
  return (
    <Reveal>
      <div className="grid overflow-hidden rounded-2xl bg-surface-raised lg:grid-cols-[0.8fr_1fr]">
        {/* Portrait stage */}
        <div
          className={`relative flex items-end justify-center bg-ink-2 px-6 pt-12 lg:aspect-[4/5] lg:px-0 lg:pt-12 ${
            reverse ? "lg:order-2" : ""
          }`}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(65% 55% at 50% 65%, rgba(228,33,27,0.10), transparent 70%)",
            }}
          />
          <img
            src={leader.image.src}
            srcSet={`${leader.image.srcSmall} 480w, ${leader.image.src} 800w`}
            sizes="(min-width:1024px) 420px, 80vw"
            width={800}
            height={920}
            alt={leader.image.alt}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="relative z-10 h-[280px] w-auto max-w-full object-contain object-bottom sm:h-[320px] lg:h-full"
          />
        </div>

        {/* Text column */}
        <div
          className={`flex flex-col justify-center gap-5 px-7 py-8 lg:px-10 lg:py-10 ${
            reverse ? "lg:order-1" : ""
          }`}
        >
          <div>
            <p className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-farmtek-red">
              {leader.role} · {leader.company}
            </p>
            <h3 className="mt-2 font-display text-[32px] font-bold leading-[1.05] tracking-[-0.02em] text-ink md:text-[40px]">
              {leader.honorific} {leader.name}
            </h3>
          </div>

          <div className="flex max-w-[60ch] flex-col gap-3">
            {leader.bio.map((paragraph, i) => (
              <p
                key={i}
                className="text-[17px] leading-relaxed text-ink/80"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="flex flex-col">
            <div className="flex gap-4 border-t border-[var(--hairline-strong)] py-4">
              <dt className="w-[100px] flex-none text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                Remit
              </dt>
              <dd className="text-[0.875rem] leading-relaxed text-ink">
                {leader.remit}
              </dd>
            </div>
            <div className="flex gap-4 border-t border-[var(--hairline-strong)] py-4">
              <dt className="w-[100px] flex-none pt-0.5 text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                Drives
              </dt>
              <dd className="flex flex-wrap gap-2">
                {leader.drives.map((d) => (
                  <span
                    key={d}
                    className="rounded-full border border-[var(--hairline-strong)] px-3 py-1 text-[0.75rem] font-medium text-ink"
                  >
                    {d}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </Reveal>
  );
}

export function LeadershipSection() {
  return (
    <Section tone="dark" id="leadership">
      <Kicker tone="dark" className="mb-6">
        Leadership
      </Kicker>
      <h2 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] text-peach">
        The people behind Farmtek.
      </h2>
      <p className="mb-12 mt-4 max-w-[55ch] text-[1rem] leading-relaxed text-peach/70 md:mb-16">
        Two directors, one shared mission — building solar hardware that holds
        up long after the ribbon is cut.
      </p>
      <div className="flex flex-col gap-12 md:gap-16">
        {leaders.map((leader, i) => (
          <LeaderCard key={leader.id} leader={leader} reverse={i % 2 !== 0} />
        ))}
      </div>
    </Section>
  );
}
