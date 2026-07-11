import FadeIn from "./FadeIn";
import fuelPrice from "@/data/fuelPrice.json";

const rows = [
  { label: "Petrol", price: fuelPrice.petrol },
  { label: "High-Speed Diesel", price: fuelPrice.diesel },
];

export default function FuelPrice() {
  return (
    <section id="fuel-price" className="bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
            Today&rsquo;s fuel price in Pakistan
          </h2>
          <p className="mt-4 text-white/70">
            Updated as per the latest OGRA/Petroleum Division notification.
          </p>
        </FadeIn>

        {/* Price board — styled after the LED rate sign at an SPS station */}
        <FadeIn delay={0.15} className="mx-auto mt-12 max-w-3xl">
          <div className="led-panel overflow-hidden rounded-2xl border border-lime/25 shadow-[0_0_60px_-20px_rgba(164,198,57,0.35)]">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 sm:px-8">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                Rate board
              </span>
              <span className="rounded-full border border-lime/40 px-3 py-1 font-mono text-xs font-semibold text-lime">
                Effective from {fuelPrice.effectiveDate}
              </span>
            </div>

            <div className="grid divide-y divide-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {rows.map((row) => (
                <div key={row.label} className="px-6 py-8 sm:px-8 sm:py-10">
                  <p className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
                    {row.label}
                  </p>
                  <p className="led-digits mt-3 font-mono text-5xl font-bold tabular-nums text-lime sm:text-6xl">
                    {row.price}
                  </p>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                    Rs. per litre
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-sm leading-relaxed text-white/50">
            Prices are revised by the Government of Pakistan on the 1st and 16th of every month.
            Rates shown here are for reference — final invoiced pricing may vary slightly.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
