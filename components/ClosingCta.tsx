import Image from "next/image";
import FadeIn from "./FadeIn";
import { WHATSAPP_URL } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export default function ClosingCta() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <Image
        src="/images/station-night.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink/80" />

      <div className="relative mx-auto max-w-site px-5 py-24 text-center sm:px-8 sm:py-32">
        <FadeIn>
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-black uppercase leading-[1.02] tracking-tight text-white sm:text-6xl">
            Ready to secure your <span className="text-lime">fuel supply?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/75">
            Join the businesses across Sindh that rely on Shah Petroleum Service for consistent,
            on-time fuel delivery.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-lime px-8 py-4 text-base font-semibold text-ink transition-all duration-300 hover:scale-[1.04] hover:bg-lime-bright"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Quick Chat on WhatsApp
            <span aria-hidden="true">→</span>
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
