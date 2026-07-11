"use client";

import { useState } from "react";
import FadeIn from "./FadeIn";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL, whatsappWithText } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./icons";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  // v1 has no backend — submitting opens WhatsApp with the enquiry pre-filled,
  // which is the business's primary conversion path anyway.
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      "*Enquiry* — via shahpetroleum website",
      `Name: ${form.name}`,
      `Phone/WhatsApp: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      "",
      form.message,
    ].filter((line): line is string => line !== null);
    window.open(whatsappWithText(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "w-full rounded-xl border border-ink/15 bg-white px-4 py-3.5 text-ink placeholder:text-smoke/60 focus:border-lime-deep";

  return (
    <section id="contact" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-lime-deep">
            Contact us
          </p>
          <h2 className="mt-4 font-display text-4xl font-black uppercase tracking-tight text-ink sm:text-5xl">
            Get in touch.
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <FadeIn>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="sr-only">Name</span>
                  <input
                    required
                    type="text"
                    placeholder="Name"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                  />
                </label>
                <label className="block">
                  <span className="sr-only">Phone or WhatsApp number</span>
                  <input
                    required
                    type="tel"
                    placeholder="Phone / WhatsApp"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={inputClass}
                  />
                </label>
              </div>
              <label className="block">
                <span className="sr-only">Email (optional)</span>
                <input
                  type="email"
                  placeholder="Email (optional)"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className="sr-only">Message</span>
                <textarea
                  required
                  rows={5}
                  placeholder="How can we help?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={inputClass}
                />
              </label>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-lime px-7 py-4 font-semibold text-ink transition-colors hover:bg-lime-bright sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Send via WhatsApp
              </button>
              <p className="text-sm text-smoke">
                Your message opens in WhatsApp — send it there and we&rsquo;ll reply directly.
              </p>
            </form>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="rounded-2xl bg-ink p-8 sm:p-10">
              <h3 className="font-display text-xl font-bold text-white">Reach us directly</h3>

              <div className="mt-7 space-y-6">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-lime">
                    WhatsApp / Office
                  </p>
                  <a href={PHONE_TEL} className="mt-1.5 block text-lg font-semibold text-white hover:text-lime">
                    {PHONE_DISPLAY}
                  </a>
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-lime">
                    Address
                  </p>
                  <p className="mt-1.5 text-white/75">Mirpurkhas, Sindh, Pakistan</p>
                </div>
              </div>

              <div className="mt-9 flex flex-col gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 rounded-full bg-lime px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-lime-bright"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
                <a
                  href={PHONE_TEL}
                  className="flex items-center justify-center gap-2.5 rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition-colors hover:border-lime hover:text-lime"
                >
                  <PhoneIcon className="h-5 w-5" />
                  Call Us
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
