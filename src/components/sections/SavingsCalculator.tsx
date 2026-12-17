import { useMemo, useState } from "react";
import { Section } from "../ui/Section";
import { Kicker } from "../ui/Kicker";
import { Reveal } from "../ui/Reveal";
import { ButtonLink } from "../ui/Button";

/* ──────────────────────────────────────────────────────────────────────────
   EDITABLE ASSUMPTIONS — client can tune these. This is a Commercial &
   Industrial estimator; it deliberately does NOT apply the residential
   PM Surya Ghar subsidy (that scheme excludes commercial buyers).
   ────────────────────────────────────────────────────────────────────────── */
const TARIFF_PER_UNIT = 8; // ₹ per unit — PLACEHOLDER
const COST_PER_KW = 45000; // ₹ per kW installed — PLACEHOLDER
const UNITS_PER_KW_PER_YEAR = 1400; // generation factor — PLACEHOLDER
const CO2_PER_UNIT = 0.82; // kg CO₂ per unit — PLACEHOLDER

const BILL_MIN = 10_000;
const BILL_MAX = 1_000_000;

/** Optional sanctioned-load cap (kW). 0 = "not sure", no cap. */
const LOAD_OPTIONS = [
  { label: "Not sure", value: 0 },
  { label: "Up to 50 kW", value: 50 },
  { label: "50–100 kW", value: 100 },
  { label: "100–250 kW", value: 250 },
  { label: "250–500 kW", value: 500 },
  { label: "500 kW and above", value: 1000 },
];

const inr = (n: number) => Math.round(n).toLocaleString("en-IN");

/** NEW — Savings / ROI calculator. Fully client-side, no backend. */
export function SavingsCalculator() {
  const [monthlyBill, setMonthlyBill] = useState(150_000);
  const [loadCap, setLoadCap] = useState(0);

  const r = useMemo(() => {
    const bill = Math.min(Math.max(monthlyBill || 0, BILL_MIN), BILL_MAX);
    const annualUnits = (bill * 12) / TARIFF_PER_UNIT;
    let sizeKW = annualUnits / UNITS_PER_KW_PER_YEAR;
    if (loadCap > 0) sizeKW = Math.min(sizeKW, loadCap);
    sizeKW = Math.max(1, Math.round(sizeKW));

    const genUnits = sizeKW * UNITS_PER_KW_PER_YEAR;
    const annualSavings = genUnits * TARIFF_PER_UNIT;
    const systemCost = sizeKW * COST_PER_KW;
    const payback = annualSavings > 0 ? systemCost / annualSavings : 0;
    const net25 = annualSavings * 25 - systemCost;
    const co2 = (genUnits * CO2_PER_UNIT) / 1000; // tonnes / yr

    return { sizeKW, annualSavings, payback, net25, co2 };
  }, [monthlyBill, loadCap]);

  const results = [
    { label: "Recommended system size", value: `${r.sizeKW} kW` },
    { label: "Estimated annual savings", value: `₹ ${inr(r.annualSavings)}` },
    { label: "Payback period", value: `${r.payback.toFixed(1)} yrs` },
    { label: "25-year net savings", value: `₹ ${inr(r.net25)}` },
    { label: "CO₂ offset", value: `${r.co2.toFixed(1)} t/yr` },
  ];

  return (
    <Section tone="soft" id="savings">
      <Reveal className="mb-10 max-w-[46ch]">
        <Kicker className="mb-5">Estimate your savings</Kicker>
        <h2 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
          See what solar saves your plant.
        </h2>
      </Reveal>

      <Reveal>
        <div className="grid overflow-hidden rounded-2xl border border-[var(--hairline-strong)] bg-surface-raised lg:grid-cols-2">
          {/* Inputs */}
          <div className="p-7 sm:p-10">
            <div>
              <label
                htmlFor="bill"
                className="font-display text-[0.95rem] font-semibold text-ink"
              >
                Average monthly electricity bill
              </label>
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-[var(--hairline-strong)] bg-peach px-4 py-3">
                <span className="font-display text-lg font-semibold text-ink/60">₹</span>
                <input
                  id="bill"
                  type="number"
                  inputMode="numeric"
                  min={BILL_MIN}
                  max={BILL_MAX}
                  step={5000}
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="w-full bg-transparent font-display text-lg font-semibold text-ink outline-none"
                />
                <span className="whitespace-nowrap text-sm text-ink/50">/ month</span>
              </div>
              <input
                type="range"
                aria-label="Average monthly electricity bill"
                min={BILL_MIN}
                max={BILL_MAX}
                step={5000}
                value={Math.min(Math.max(monthlyBill || 0, BILL_MIN), BILL_MAX)}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="mt-4 w-full accent-farmtek-red"
              />
              <div className="mt-1 flex justify-between text-xs text-ink/45">
                <span>₹{inr(BILL_MIN)}</span>
                <span>₹{inr(BILL_MAX)}+</span>
              </div>
            </div>

            <div className="mt-8">
              <label
                htmlFor="load"
                className="font-display text-[0.95rem] font-semibold text-ink"
              >
                Sanctioned load{" "}
                <span className="font-sans font-normal text-ink/50">(optional)</span>
              </label>
              <select
                id="load"
                value={loadCap}
                onChange={(e) => setLoadCap(Number(e.target.value))}
                className="mt-3 w-full rounded-xl border border-[var(--hairline-strong)] bg-peach px-4 py-3 font-display text-[1rem] font-medium text-ink outline-none focus:border-farmtek-red"
              >
                {LOAD_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results — dark panel, sun-accented numbers */}
          <div className="flex flex-col justify-between bg-ink p-7 sm:p-10">
            <dl className="grid grid-cols-1 gap-x-6 gap-y-7 min-[400px]:grid-cols-2">
              {results.map((res, i) => (
                <div key={res.label} className={i === 0 ? "min-[400px]:col-span-2" : ""}>
                  <dt className="text-[0.82rem] font-medium leading-snug text-peach/60">
                    {res.label}
                  </dt>
                  <dd
                    className={
                      "tnum mt-1 whitespace-nowrap font-display font-extrabold tracking-[-0.02em] text-sun " +
                      (i === 0
                        ? "text-[clamp(30px,5vw,48px)] leading-none"
                        : "text-[clamp(20px,3vw,30px)] leading-none")
                    }
                  >
                    {res.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <p className="text-xs leading-relaxed text-peach/45">
                These are indicative estimates only, based on editable
                assumptions — actual figures depend on site, tariff and load.
              </p>
              <ButtonLink to="/contact" variant="primary" arrow className="mt-5">
                Get an exact quote
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
