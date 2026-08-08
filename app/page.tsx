import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import TrustedBy from "@/components/sections/TrustedBy";
import Features from "@/components/sections/Features";
import HowItWorks from "@/components/sections/HowItWorks";
import TechGrid from "@/components/sections/TechGrid";
import ExampleProject from "@/components/sections/ExampleProject";
import Philosophy from "@/components/sections/Philosophy";
import OpenSource from "@/components/sections/OpenSource";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden">
        <Hero />
        <TrustedBy />
        <Features />
        <HowItWorks />
        <TechGrid />
        <ExampleProject />
        <Philosophy />
        <OpenSource />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
