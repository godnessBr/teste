import HeroSection from "@/components/HeroSection";
import Header from "@/components/Header";
import { Suspense, lazy } from "react";

// Lazy load non-critical sections
const AboutSection = lazy(() => import("@/components/AboutSection"));
const DecoratorSection = lazy(() => import("@/components/DecoratorSection"));
const PortfolioSection = lazy(() => import("@/components/PortfolioSection"));
const DifferentialsSection = lazy(() => import("@/components/DifferentialsSection"));
const ValuesSection = lazy(() => import("@/components/ValuesSection"));
const ContactSection = lazy(() => import("@/components/ContactSection"));
const Footer = lazy(() => import("@/components/Footer"));

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center">Carregando...</div>}>
          <AboutSection />
          <DecoratorSection />
          <PortfolioSection />
          <DifferentialsSection />
          <ValuesSection />
          <ContactSection />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;
