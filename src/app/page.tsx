import { ApiSection } from "@/components/landing/api-section";
import { Closing } from "@/components/landing/closing";
import { Features } from "@/components/landing/features";
import { Footer } from "@/components/landing/footer";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Process } from "@/components/landing/process";
import { Roles } from "@/components/landing/roles";
import { Shell } from "@/components/landing/shell";
import { TrustLogos } from "@/components/landing/trust-logos";

export default function HomePage() {
  return (
    <Shell>
      <Header />
      <main>
        <Hero />
        <TrustLogos />
        <Features />
        <Process />
        <ApiSection />
        <Roles />
        <Closing />
      </main>
      <Footer />
    </Shell>
  );
}
