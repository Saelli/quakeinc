import { CtaSection } from '@/components/sections/cta-section';
import { FeaturesSection } from '@/components/sections/features-section';
import { HeroSection } from '@/components/sections/hero-section';
import { ServicesSection } from '@/components/sections/services-section';
import { CostEstimatorSection } from '@/components/sections/cost-estimator-section';
import { HowItWorksSection } from '@/components/sections/how-it-works-section';
import { PortfolioSection } from '@/components/sections/portfolio-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { FaqSection } from '@/components/sections/faq-section';
import { WhyChooseUsSection } from '@/components/sections/why-choose-us-section';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <WhyChooseUsSection />
      <FeaturesSection />
      <PortfolioSection />
      <CostEstimatorSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
