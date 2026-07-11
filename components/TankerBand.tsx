import Image from "next/image";

// Full-bleed divider using the SPS tanker panorama
export default function TankerBand() {
  return (
    <div className="relative bg-ink">
      <Image
        src="/images/tanker-panorama.jpg"
        alt="Shah Petroleum Service 8,000-litre fuel tanker"
        width={2000}
        height={667}
        sizes="100vw"
        className="w-full object-cover"
      />
    </div>
  );
}
