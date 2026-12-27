import { useEffect } from "react";
import { Hero } from "../components/sections/Hero";
import { IndustrySolutions } from "../components/sections/IndustrySolutions";
import { WhyMediPresence } from "../components/sections/WhyMediPresence";
import { HowItWorks } from "../components/sections/HowItWorks";
import { FinalCTA } from "../components/sections/FinalCTA";

export default function Home() {
  useEffect(() => {
    document.title = "MediPresence | Professional Healthcare Websites";
  }, []);

  return (
    <>
      <Hero />
      <IndustrySolutions />
      <WhyMediPresence />
      <HowItWorks />
      <FinalCTA />
    </>
  );
}
