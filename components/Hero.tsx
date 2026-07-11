"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PHONE_TEL, WHATSAPP_URL } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./icons";

const slides = [
  {
    src: "/images/hero-station.jpg",
    alt: "Shah Petroleum Service station at dusk",
    position: "object-[70%_center]",
  },
  {
    src: "/images/station-night.jpg",
    alt: "Shah Petroleum Service station operating at night with tankers",
    position: "object-center",
  },
  {
    src: "/images/delivery-truck.jpg",
    alt: "Shah Petroleum Service delivery bowser",
    position: "object-[center_60%]",
  },
  {
    src: "/images/storage-tanks.jpg",
    alt: "SPS-branded bulk fuel storage tanks",
    position: "object-center",
  },
];

const SLIDE_MS = 5500;

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, SLIDE_MS);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  const rise = (delay: number) => ({
    initial: reduceMotion ? false : ({ opacity: 0, y: 28 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.21, 0.6, 0.35, 1] as const },
  });

  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
      <AnimatePresence initial={false}>
        <motion.div
          key={active}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1.2, ease: "easeInOut" }}
        >
          <div className="kenburns absolute inset-0">
            <Image
              src={slides[active].src}
              alt={slides[active].alt}
              fill
              priority={active === 0}
              sizes="100vw"
              className={`object-cover opacity-85 ${slides[active].position}`}
            />
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/65 via-ink/20 to-transparent" />

      <div className="relative mx-auto w-full max-w-site px-5 pb-28 pt-40 sm:px-8 sm:pb-24">
        <motion.h1
          {...rise(0.05)}
          className="max-w-4xl font-display text-[13vw] font-black uppercase leading-[0.94] tracking-tight text-white sm:text-7xl lg:text-8xl"
        >
          Reliable fuel supply across <span className="text-lime">Sindh.</span>
        </motion.h1>

        <motion.p {...rise(0.2)} className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
          Shah Petroleum Service supplies petrol and diesel to businesses, transporters, and
          industries across Sindh — reliably, and on schedule.
        </motion.p>

        <motion.div {...rise(0.35)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 rounded-full bg-lime px-7 py-4 text-base font-semibold text-ink transition-all duration-300 hover:scale-[1.04] hover:bg-lime-bright"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Quick Chat on WhatsApp
          </a>
          <a
            href={PHONE_TEL}
            className="flex items-center justify-center gap-2.5 rounded-full border border-white/40 px-7 py-4 text-base font-semibold text-white transition-colors hover:border-lime hover:text-lime"
          >
            <PhoneIcon className="h-5 w-5" />
            Call Us
          </a>
        </motion.div>

        <motion.div {...rise(0.5)} className="mt-10 flex items-center gap-2.5">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === active}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === active ? "w-8 bg-lime" : "w-4 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
