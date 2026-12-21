import { SiteHeader } from "@/components/SiteHeader";
import { ConceptBar } from "@/components/ConceptBar";
import { Hero } from "@/components/Hero";
import { WorksWith } from "@/components/WorksWith";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { Pricing } from "@/components/Pricing";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { SiteFooter } from "@/components/SiteFooter";
import { RevealObserver } from "@/components/RevealObserver";

export default function Home() {
  return (
    <>
      <div className="grid-floor" aria-hidden="true" />
      <div className="fx-scan pointer-events-none fixed inset-0 z-0 hidden md:block" aria-hidden="true" />
      <div className="fx-noise pointer-events-none fixed inset-0 z-0 hidden md:block" aria-hidden="true" />
      <RevealObserver />
      <div className="relative z-10 flex min-h-screen flex-col">
        <ConceptBar />
        <SiteHeader />
        <main id="main" className="flex-1">
          <Hero />
          <WorksWith />
          <Features />
          <HowItWorks />
          <Pricing />
          <Faq />
          <FinalCta />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
