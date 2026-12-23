import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WorkSection } from "@/components/WorkSection";
import { KineticDivider } from "@/components/KineticDivider";
import { SystemsSection } from "@/components/SystemsSection";
import { JourneySection } from "@/components/JourneySection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top" className="flex-1">
        <Hero />
        <WorkSection />
        <KineticDivider
          topText="ARCHITECTURE • SYSTEMS • PERFORMANCE • PRECISION • "
          bottomText="FULL-STACK • AI PIPELINES • NATIVE MOBILE • SCALABLE BACKENDS • "
        />
        <SystemsSection />
        <JourneySection />
        <KineticDivider
          topText="SHIP • SCALE • OUTLAST • ENGINEER • "
          bottomText="AVAILABLE 2027 • MUMBAI • HITEN BHURANI • "
        />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
