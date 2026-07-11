import Image from "next/image";
import AboutSlider from "./AboutSlider";
import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="about" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto grid max-w-site items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-lime-deep">
            About us
          </p>
          <h2 className="mt-4 max-w-xl font-display text-4xl font-black uppercase leading-[1.02] tracking-tight text-ink sm:text-5xl">
            We show up when we say we will.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-smoke">
            In pursuit of dependable fuel supply across Sindh, we&rsquo;ve built our business around
            one thing: showing up when we say we will. From bulk wholesale orders to scheduled
            deliveries, Shah Petroleum Service is focused on becoming a trusted, on-road partner
            for the businesses that keep this region moving.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <Image
              src="/images/owner-noman-shah.jpg"
              alt="Noman Shah, founder of Shah Petroleum Service"
              width={64}
              height={64}
              className="h-16 w-16 rounded-full object-cover"
            />
            <div>
              <p className="font-display text-base font-bold text-ink">Noman Shah</p>
              <p className="text-sm text-smoke">Founder, Shah Petroleum Service</p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <AboutSlider />
        </FadeIn>
      </div>
    </section>
  );
}
