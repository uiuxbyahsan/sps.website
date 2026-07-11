import type { Metadata } from "next";
import { Archivo, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Shah Petroleum Service — Reliable Fuel Supply Across Sindh",
  description:
    "Shah Petroleum Service supplies petrol and diesel to businesses, transporters, and industries across Sindh — reliably, and on schedule. Bulk fuel delivery, scheduled supply contracts, flexible order quantities.",
  openGraph: {
    title: "Shah Petroleum Service — Reliable Fuel Supply Across Sindh",
    description:
      "Wholesale petrol and diesel supply for businesses across Sindh. Order by call or WhatsApp: +92 340 2727725.",
    images: ["/images/hero-station.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${archivo.variable} ${inter.variable} ${plexMono.variable} bg-ink font-body text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
