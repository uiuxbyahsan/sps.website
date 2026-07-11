"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const slides = [
  {
    src: "/images/delivery-truck.jpg",
    alt: "Shah Petroleum Service delivery bowser",
  },
  {
    src: "/images/tanker-panorama.jpg",
    alt: "Shah Petroleum Service 8,000-litre fuel tanker",
  },
  {
    src: "/images/storage-tanks.jpg",
    alt: "SPS-branded bulk fuel storage tanks",
  },
  {
    src: "/images/station-night.jpg",
    alt: "Shah Petroleum Service station operating at night",
  },
];

const SLIDE_MS = 4500;

export default function AboutSlider() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, SLIDE_MS);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-charcoal">
        <AnimatePresence initial={false}>
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.9, ease: "easeInOut" }}
          >
            <Image
              src={slides[active].src}
              alt={slides[active].alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2.5">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show image ${i + 1}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === active ? "w-8 bg-lime-deep" : "w-4 bg-ink/15 hover:bg-ink/35"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
