import { marqueeLogos } from "../data/marqueeLogos";
import { cx } from "../lib/cx";

const EDGE_MASK =
  "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)";

export function MarqueeScroller() {
  if (marqueeLogos.length === 0) return null;

  const track = [...marqueeLogos, ...marqueeLogos];

  return (
    <section className="bg-peach px-6 pb-6 pt-10">
      <div className="mx-auto w-full max-w-[1200px]">
        <p className="kicker mb-4">Clients &amp; EPC partners</p>

        <div className="border-y border-[var(--hairline-strong)] py-6">
          <div
            className="marquee-viewport w-full overflow-hidden"
            style={{ maskImage: EDGE_MASK, WebkitMaskImage: EDGE_MASK }}
            aria-label="Clients and EPC partners"
            role="region"
          >
            <div className="marquee-track flex w-max items-center">
              {track.map((logo, i) => (
                <div
                  key={`${logo.name}-${i}`}
                  aria-hidden={i >= marqueeLogos.length}
                  className={cx(
                    "group mr-4 flex h-16 w-44 shrink-0 items-center justify-center overflow-hidden",
                  )}
                >
                  <img
                    src={logo.src}
                    alt={i < marqueeLogos.length ? logo.name : ""}
                    width={logo.width}
                    height={logo.height}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="object-contain opacity-60 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                    style={{ width: logo.width, height: logo.height }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
