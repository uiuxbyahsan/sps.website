import FadeIn from "./FadeIn";

const steps = [
  {
    title: "Place your order",
    text: "Call or WhatsApp with your fuel requirement.",
  },
  {
    title: "Confirm & schedule",
    text: "We lock in quantity, pricing, and delivery timeline.",
  },
  {
    title: "Delivery",
    text: "Fuel delivered directly to your site or station.",
  },
  {
    title: "Ongoing supply",
    text: "We stay on call for repeat orders and long-term contracts.",
  },
];

export default function HowWeWork() {
  return (
    <section className="bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-lime">
            How we work
          </p>
          <h2 className="mt-4 font-display text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
            From order to delivery.
          </h2>
        </FadeIn>

        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="group">
              <FadeIn
                delay={i * 0.1}
                className="border-t-2 border-lime/60 pt-5 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-lime"
              >
                <span className="font-mono text-sm font-semibold text-lime">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{step.text}</p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
