import { useEffect, useState } from "react";

import Hero from "./components/Hero";
import AboutBento from "./components/About";
import HowItWorksTimeline from "./components/Timeline";
import WhoCanApply from "./components/WhoCanApply";
import InvestorsSection from "./components/InvestorsSection";
import FeaturedStartups from "./components/FeaturesStartups";
import AboutKaroStartup from "./components/AboutKaroStartUp";
import FinalCTA from "./components/FinalCta";
import FAQ from "./components/faqs";
function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const scrolled = window.scrollY;
      setProgress((scrolled / total) * 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[3px] bg-transparent z-50">
      <div
        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-200"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

function Section({ children }) {
  return (
    <section className="opacity-0 animate-fadeIn">
      {children}
    </section>
  );
}

export default function App() {
  return (
    <div className="bg-[#050816] text-white overflow-x-hidden">

      {/* scroll indicator */}
      <ScrollProgress />

      <main>

        <Section>
          <Hero />
        </Section>
        <Section>
          <AboutBento></AboutBento>
        </Section>
        <Section>
          <HowItWorksTimeline />
        </Section>
        <Section>
          <WhoCanApply />
        </Section>
        <Section>
          <InvestorsSection />
        </Section>  
        <Section>
          <FeaturedStartups/>
        </Section>
        <Section>
          <AboutKaroStartup/>
        </Section>
        <Section>
          <FAQ></FAQ>
        </Section>
        <Section>
          <FinalCTA />        </Section>
      </main>

      {/* <Footer /> */}

    </div>
  );
}