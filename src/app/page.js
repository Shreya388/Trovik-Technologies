import HeroSection from "@/components/Header";
import CoreServicesBento from "@/components/Services";
import FeaturedCaseStudies from "@/components/CaseStudies";
import WhyTrovikSection from "@/components/WhyTrovik";
import HowWeWorkProcess from "@/components/HowWeWork";
import IndustriesWeServe from "@/components/Industries";
import TechStackStrip from "@/components/TechStacks";
// import ClosingCtaBanner from "@/components/ClosingCtaBanner";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CoreServicesBento />
      <FeaturedCaseStudies />
      <WhyTrovikSection />
      <HowWeWorkProcess />
      <IndustriesWeServe />
      <TechStackStrip />
    </>
  );
}