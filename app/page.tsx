import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { TrustBanner } from "@/components/trust-banner";
import { HonestSection } from "@/components/honest-section";
import { Industries } from "@/components/industries";
import { Services } from "@/components/services";
import { Pricing } from "@/components/pricing";
import { Process } from "@/components/process";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <TrustBanner />
      <HonestSection />
      <Industries />
      <Services />
      <Pricing />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}
