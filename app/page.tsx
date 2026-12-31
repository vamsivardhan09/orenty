import React from 'react';
import SceneBackground from '@/components/SceneBackground';
import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import WhatWeDoSection from '@/components/WhatWeDoSection';
import ServicesSection from '@/components/ServicesSection';
import ProductsSection from '@/components/ProductsSection';
import StartupLabSection from '@/components/StartupLabSection';
import AboutStrip from '@/components/AboutStrip';
import FaqSection from '@/components/FaqSection';
import FinalCtaSection from '@/components/FinalCtaSection';

export default function HomePage() {
  return (
    <div className="relative flex flex-col">
      <SceneBackground />
      <Hero />
      <TrustStrip />
      <WhatWeDoSection />
      <ServicesSection />
      <ProductsSection />
      <StartupLabSection />
      <AboutStrip />
      <FaqSection />
      <FinalCtaSection />
    </div>
  );
}
