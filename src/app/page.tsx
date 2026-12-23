import { HeroSection } from "@/components/HeroSection";
import { VenturesSection } from "@/components/VenturesSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProductsSection } from "@/components/ProductsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { TechStackSection } from "@/components/TechStackSection";
import { CtaFooter } from "@/components/CtaFooter";
import { FloatingNav } from "@/components/FloatingNav";
import { KeyboardEmailHandler } from "@/components/KeyboardEmailHandler";
import { Divider } from "@/components/Divider";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--bg-page)]">
      <KeyboardEmailHandler />

      <div className="mx-auto flex w-full max-w-[600px] flex-col gap-12 px-5 sm:px-6">
        <HeroSection />
        <Divider />
        <VenturesSection />
        <Divider />
        <ServicesSection />
        <Divider />
        <ProductsSection />
        <Divider />
        <TestimonialsSection />
        <Divider />
        <TechStackSection />
        <Divider />
        <CtaFooter />
      </div>

      <FloatingNav />
    </main>
  );
}
