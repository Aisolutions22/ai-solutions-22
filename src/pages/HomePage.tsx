import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ClientStrip } from "@/components/ClientStrip";
import { Proof } from "@/components/Proof";
import { SectorSolutions } from "@/components/SectorSolutions";
import { Services } from "@/components/Services";
import { AiStack } from "@/components/AiStack";
import { Process } from "@/components/Process";
import { CaseStudies } from "@/components/CaseStudies";
import { Contact } from "@/components/Contact";
import { LovableSection } from "@/components/LovableSection";
import { AmbientBackground } from "@/components/AmbientBackground";
import { Reveal } from "@/components/Reveal";

export function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip text-foreground">
      <AmbientBackground />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        {/* Not inside Reveal: it sits on the first screen, so it shows at once. */}
        <ClientStrip />
        <Reveal><Proof /></Reveal>
        <Reveal><SectorSolutions /></Reveal>
        <Reveal><Services /></Reveal>
        <Reveal><AiStack /></Reveal>
        <Reveal><Process /></Reveal>
        <Reveal><CaseStudies /></Reveal>
        <Reveal><LovableSection /></Reveal>
        <Reveal><Contact /></Reveal>
      </main>
      <Footer />
    </div>
  );
}
