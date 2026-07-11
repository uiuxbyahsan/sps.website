import Image from "next/image";
import FadeIn from "./FadeIn";

const products = ["Petrol (Wholesale/Bulk)", "Diesel (Wholesale/Bulk)"];
const services = ["Bulk Fuel Delivery", "Scheduled Supply Contracts", "Flexible Order Quantities"];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="mt-1 h-4 w-4 shrink-0 text-lime-deep"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 10.5l4 4 8-9" />
          </svg>
          <span className="text-ink">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProductsServices() {
  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-lime-deep">
            Products &amp; services
          </p>
          <h2 className="mt-4 font-display text-4xl font-black uppercase tracking-tight text-ink sm:text-5xl">
            What we supply.
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <FadeIn>
            <div className="overflow-hidden rounded-2xl">
              <Image
                src="/images/storage-tanks.jpg"
                alt="SPS-branded bulk fuel storage tanks"
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
            <h3 className="mt-7 font-display text-2xl font-bold text-ink">Products</h3>
            <CheckList items={products} />
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="overflow-hidden rounded-2xl">
              <Image
                src="/images/station-night.jpg"
                alt="Shah Petroleum Service station operating at night"
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
            <h3 className="mt-7 font-display text-2xl font-bold text-ink">Services</h3>
            <CheckList items={services} />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
