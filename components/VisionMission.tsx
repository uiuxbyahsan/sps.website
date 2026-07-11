import FadeIn from "./FadeIn";

const blocks = [
  {
    label: "Vision",
    text: "To be the most reliable fuel supply partner for businesses across Sindh.",
  },
  {
    label: "Mission",
    text: "To deliver fuel with consistency, honesty, and speed — building long-term trust with every client we serve.",
  },
];

export default function VisionMission() {
  return (
    <section className="bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="grid gap-px overflow-hidden rounded-2xl bg-white/10 lg:grid-cols-2">
          {blocks.map((block, i) => (
            <FadeIn key={block.label} delay={i * 0.12} className="h-full bg-charcoal p-10 sm:p-14">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-lime">
                {block.label}
              </p>
              <p className="mt-5 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                {block.text}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
