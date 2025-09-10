import React from 'react';
import Header from '@/components/layout/Header';
import HeroSection from '@/components/sections/HeroSection';
import CodeSection from '@/components/sections/CodeSection';
import TaglineSection from '@/components/sections/TaglineSection';
import PixelArtSection from '@/components/sections/PixelArtSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import WorkflowSection from '@/components/sections/WorkflowSection';
import PricingSection from '@/components/sections/PricingSection';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-900 via-purple-800 to-purple-900">
      <Header />
      <HeroSection />
      <CodeSection />
      <TaglineSection />
      <PixelArtSection />
      <FeaturesSection />
      <WorkflowSection />
      <PricingSection />
      <Footer />
    </main>
  );
}
