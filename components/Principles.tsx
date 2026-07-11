"use client";

import { motion, useReducedMotion } from "framer-motion";
import FadeIn from "./FadeIn";

const principles = [
  {
    title: "Reliability",
    text: "We show up on time, every time. Consistency is the foundation of every client relationship we build.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-12 w-12">
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3.5 2" />
      </svg>
    ),
  },
  {
    title: "Integrity",
    text: "No shortcuts, no surprises. What we quote is what you get — transparent pricing, honest quantities.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-12 w-12">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3Z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.2 12.2l2 2 3.6-4" />
      </svg>
    ),
  },
  {
    title: "Partnership",
    text: "We're not a one-time vendor. We aim to grow alongside the businesses we supply.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-12 w-12">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 12.5l2.5 2.5c.8.8 2.2.8 3 0l4-4c.8-.8.8-2.2 0-3l-2.3-2.3c-.8-.8-2.2-.8-3 0L11 6.9M8 12.5L5.8 10.3c-.8-.8-.8-2.2 0-3L8 5.1c.8-.8 2.2-.8 3 0l.9.9M8 12.5l-2 2M16 16l2 2"
        />
      </svg>
    ),
  },
];

export default function Principles() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-lime-deep">
            Our principles
          </p>
          <h2 className="mt-4 font-display text-4xl font-black uppercase tracking-tight text-ink sm:text-5xl">
            What we run on.
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {principles.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.12}>
              <div className="group">
                <motion.div
                  animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.45,
                  }}
                  className="flex h-24 w-24 items-center justify-center rounded-2xl bg-lime/15 text-lime-deep transition-colors duration-300 group-hover:bg-lime group-hover:text-ink"
                >
                  {p.icon}
                </motion.div>
                <h3 className="mt-6 font-display text-xl font-bold text-ink">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-smoke">{p.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
