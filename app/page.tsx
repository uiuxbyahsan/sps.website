import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import VisionMission from "@/components/VisionMission";
import Principles from "@/components/Principles";
import TankerBand from "@/components/TankerBand";
import HowWeWork from "@/components/HowWeWork";
import WhoWeServe from "@/components/WhoWeServe";
import ProductsServices from "@/components/ProductsServices";
import FuelPrice from "@/components/FuelPrice";
import Contact from "@/components/Contact";
import ClosingCta from "@/components/ClosingCta";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <VisionMission />
      <Principles />
      <TankerBand />
      <HowWeWork />
      <WhoWeServe />
      <ProductsServices />
      <FuelPrice />
      <Contact />
      <ClosingCta />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
