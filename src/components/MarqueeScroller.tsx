import { marqueeLogos, type MarqueeLogo } from "../data/marqueeLogos";

const EDGE_MASK =
  "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)";

const SETS_PER_HALF = 3;

function buildTrack(logos: readonly MarqueeLogo[]) {
  const half = Array.from({ length: SETS_PER_HALF }, () => logos).flat();
  return [...half, ...half];
}

const SCALE = 0.85;

function LogoItem({
  logo,
  decorative,
}: {
  logo: MarqueeLogo;
  decorative: boolean;
}) {
  return (
    <div
      aria-hidden={decorative || undefined}
      className="group flex shrink-0 items-center"
    >
      <span
        className="mx-[48px] block h-[24px] w-px flex-none bg-[var(--hairline-strong)] max-sm:mx-[28px]"
        aria-hidden="true"
      />
      <img
        src={logo.src}
        alt={decorative ? "" : logo.name}
        width={logo.width}
        height={logo.height}
        loading="lazy"
        decoding="async"
        draggable={false}
        tabIndex={!decorative ? 0 : -1}
        className="pointer-events-none flex-none select-none object-contain opacity-80 saturate-[0.85] transition-all duration-[250ms] group-hover:opacity-100 group-hover:saturate-100 group-focus-within:opacity-100 group-focus-within:saturate-100"
        style={{
          width: logo.width * SCALE,
          height: logo.height * SCALE,
        }}
      />
    </div>
  );
}

export function MarqueeScroller() {
  if (marqueeLogos.length === 0) return null;

  const track = buildTrack(marqueeLogos);
  const perHalf = marqueeLogos.length * SETS_PER_HALF;

  return (
    <section className="border-y border-[var(--hairline-strong)] bg-peach">
      <div className="mx-auto flex max-w-[1200px] items-center px-6 h-[100px] max-sm:h-[72px]">
        <div
          className="marquee-band marquee-animated min-w-0 flex-1 overflow-hidden"
          style={{ maskImage: EDGE_MASK, WebkitMaskImage: EDGE_MASK }}
          aria-label="Brands across the Dev Bhoomi group"
          role="region"
        >
          <div className="marquee-track flex w-max items-center">
            {track.map((logo, i) => (
              <LogoItem
                key={`${logo.name}-${i}`}
                logo={logo}
                decorative={i >= perHalf}
              />
            ))}
          </div>
        </div>

        <div
          className="marquee-static min-w-0 flex-1 flex-wrap items-center justify-center gap-0"
          style={{ maskImage: EDGE_MASK, WebkitMaskImage: EDGE_MASK }}
          aria-label="Brands across the Dev Bhoomi group"
          role="region"
        >
          {marqueeLogos.map((logo, i) => (
            <div key={logo.name} className="flex shrink-0 items-center">
              {i > 0 && (
                <span
                  className="mx-[48px] block h-[24px] w-px flex-none bg-[var(--hairline-strong)] max-sm:mx-[28px]"
                  aria-hidden="true"
                />
              )}
              <img
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="flex-none object-contain opacity-80 saturate-[0.85]"
                style={{
                  width: logo.width * SCALE,
                  height: logo.height * SCALE,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
