/**
 * Payzo Landing Page
 * Redesigned for a professional, streamlined look.
 */
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { LogoCarousel } from "@/components/logo-carousel";
import { FeaturesSection } from "@/components/features-section";
import { FinalCTA } from "@/components/final-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased selection:bg-primary/10">
      {/* Navigation */}
      <Header />

      <main className="overflow-hidden">
        {/* Hero Section - Unchanged as requested */}
        <HeroSection />

        {/* Social Proof - Trust Indicators */}
        <LogoCarousel />

        {/* Core Features - Simplified & Modernized */}
        <FeaturesSection />

        {/* Final Call to Action */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
