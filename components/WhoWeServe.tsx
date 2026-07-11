"use client";

import { motion, useReducedMotion } from "framer-motion";
import FadeIn from "./FadeIn";

const clients = [
  {
    name: "Petrol Stations",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-12 w-12">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14M15 9h2.5a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 1 0 3 0V9.4a2 2 0 0 0-.6-1.4L19 5.5M8 7h4" />
      </svg>
    ),
  },
  {
    name: "Transport & Logistics",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-12 w-12">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 16V7a1 1 0 0 1 1-1h11v10M14 9h4l3 3.5V16h-2M2 16h2m5 0h5.5" />
        <circle cx="6.5" cy="17.5" r="1.8" />
        <circle cx="17" cy="17.5" r="1.8" />
      </svg>
    ),
  },
  {
    name: "Industrial Units",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-12 w-12">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 21V9l6 4V9l6 4V4h6v17H3ZM17 17h1M12 17h1M7 17h1" />
      </svg>
    ),
  },
  {
    name: "Construction Sites",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-12 w-12">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 21h16M6 21V10h6v11M12 13l7-7 2 2-6.5 6.5M15 6l3 3M9 10V7l-3 3" />
      </svg>
    ),
  },
  {
    name: "Poultry Farms",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-12 w-12">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.2 4.8c.3-1 1.2-1.8 2.3-1.8.9 0 1.7.5 2.1 1.2" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.8 7.6a2.7 2.7 0 1 1 5.4 0v1l2.3.9-2.3 1" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.9 8.9C6.6 9.4 4 12.2 4 15.5 4 18.5 6.5 21 9.5 21h5c3 0 5.5-2.5 5.5-5.5 0-1.7-.8-3.3-2-4.3"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 14.5c1.6 1.4 3.9 1.4 5.5 0" />
      </svg>
    ),
  },
];

export default function WhoWeServe() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-lime-deep">
            Who we serve
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-black uppercase tracking-tight text-ink sm:text-5xl">
            Built for the businesses that keep Sindh moving.
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {clients.map((client, i) => (
            <FadeIn
              key={client.name}
              delay={i * 0.08}
              className={i === clients.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}
            >
              <motion.div
                whileHover={reduceMotion ? undefined : { y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group rounded-2xl border border-ink/10 bg-white p-8 text-center transition-shadow duration-300 hover:border-lime hover:shadow-[0_20px_50px_-20px_rgba(164,198,57,0.5)]"
              >
                <motion.div
                  animate={
                    reduceMotion
                      ? undefined
                      : { y: [0, -10, 0] }
                  }
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.45,
                  }}
                  className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl bg-lime/15 text-lime-deep transition-colors duration-300 group-hover:bg-lime group-hover:text-ink"
                >
                  {client.icon}
                </motion.div>
                <p className="mt-6 font-display text-lg font-bold text-ink">{client.name}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
