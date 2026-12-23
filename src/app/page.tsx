import { HeroSection } from "@/components/HeroSection";
import { VenturesSection } from "@/components/VenturesSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProductsSection } from "@/components/ProductsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { TechStackSection } from "@/components/TechStackSection";
import { CtaFooter } from "@/components/CtaFooter";
import { FloatingNav } from "@/components/FloatingNav";
import { KeyboardEmailHandler } from "@/components/KeyboardEmailHandler";
import { OverlayScrollbar } from "@/components/OverlayScrollbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--bg-page)]">
      <OverlayScrollbar />
      <KeyboardEmailHandler />

      <div className="mx-auto flex w-full max-w-[660px] flex-col gap-[76px] px-3.5 sm:px-0 2xl:max-w-[820px] 2xl:gap-[96px] min-[1920px]:max-w-[880px]">
        <HeroSection />
        <VenturesSection />
        <ServicesSection />
        <ProductsSection />
        <TestimonialsSection />
        <TechStackSection />
        <CtaFooter />
      </div>

      <FloatingNav />
    </main>
  );
}
