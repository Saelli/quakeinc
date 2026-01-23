import { CtaSection } from '@/components/sections/cta-section';
import { PortfolioSection } from '@/components/sections/portfolio-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { WhyUsSection } from '@/components/sections/why-us-section';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function PortfolioPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'why-choose-us');

  return (
    <>
      <section className="relative overflow-hidden bg-card py-20 md:py-28">
        {heroImage && (
            <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-primary/80" />
        <div className="container relative z-10 mx-auto text-center text-primary-foreground">
          <h1 className="font-headline text-4xl font-bold md:text-5xl">
            Why Us?
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
            Discover why Quake Technology inc is the partner of choice for businesses looking to thrive.
          </p>
        </div>
      </section>

      <WhyUsSection />
      <PortfolioSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
