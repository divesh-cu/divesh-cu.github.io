import { Hero } from '@/components/Hero';
import { HighlightsSection } from '@/sections/HighlightsSection';
import { WhatIsTeleradiologySection } from '@/sections/WhatIsTeleradiologySection';
import { AboutSection } from '@/sections/AboutSection';
import { ServicesSection } from '@/sections/ServicesSection';
import { WhyChooseUsSection } from '@/sections/WhyChooseUsSection';
import { HowItWorksSection } from '@/sections/HowItWorksSection';
import { ImagingSection } from '@/sections/ImagingSection';
import { CoverageSection } from '@/sections/CoverageSection';
import { SubspecialtySection } from '@/sections/SubspecialtySection';
import { CTASection } from '@/sections/CTASection';
import { ContactSection } from '@/sections/ContactSection';

export function Home() {
  return (
    <main id="main">
      <Hero />
      <HighlightsSection />
      <WhatIsTeleradiologySection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <HowItWorksSection />
      <ImagingSection />
      <CoverageSection />
      <SubspecialtySection />
      <CTASection />
      <ContactSection />
    </main>
  );
}