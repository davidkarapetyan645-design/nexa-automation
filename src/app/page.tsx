import { CaseStudiesSection } from "@/components/sections/case-studies-section";
import { ContactSection } from "@/components/sections/contact-section";
import { CTASection } from "@/components/sections/cta-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { Footer } from "@/components/sections/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { IndustriesSection } from "@/components/sections/industries-section";
import { Navbar } from "@/components/sections/navbar";
import { ProcessSection } from "@/components/sections/process-section";
import { WhyNexaSection } from "@/components/sections/why-nexa-section";
import { AnimatedParticles } from "@/components/ui/animated-particles";
import { BackgroundGrid } from "@/components/ui/background-grid";
import { GradientOrb } from "@/components/ui/gradient-orb";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <BackgroundGrid />
      <AnimatedParticles />
      <GradientOrb className="-top-20 left-[-5rem] h-72 w-72 bg-brand-blue/25" />
      <GradientOrb className="top-[14rem] right-[-8rem] h-96 w-96 bg-brand-cyan/20" />
      <GradientOrb className="bottom-[18rem] left-[18%] h-80 w-80 bg-brand-violet/16" />

      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <ProcessSection />
        <FeaturesSection />
        <IndustriesSection />
        <CaseStudiesSection />
        <WhyNexaSection />
        <CTASection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
