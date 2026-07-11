import Image from "next/image";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

const quickLinks = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto max-w-site px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-white">
                <Image
                  src="/images/logo.jpg"
                  alt="Shah Petroleum Service logo"
                  width={44}
                  height={44}
                  className="h-10 w-10 object-contain"
                />
              </span>
              <span className="font-display text-base font-extrabold uppercase text-white">
                Shah Petroleum Service
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Reliable fuel supply across Sindh.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-lime">
              Quick links
            </p>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/70 hover:text-lime">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-lime">
              Contact
            </p>
            <a href={PHONE_TEL} className="mt-4 block text-sm text-white/70 hover:text-lime">
              {PHONE_DISPLAY}
            </a>
            <p className="mt-2 text-sm text-white/70">Mirpurkhas, Sindh, Pakistan</p>
          </div>
        </div>

        <p className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          © 2026 Shah Petroleum Service. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
