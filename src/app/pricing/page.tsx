import { CostEstimator } from "@/components/cost-estimator";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

export default function PricingPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'pricing-hero');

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
            Interactive Cost Estimator
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
            Get a real-time, AI-powered price estimate for your project.
            Select your desired options below to get started.
          </p>
        </div>
      </section>
      <section>
        <div className="container mx-auto">
            <CostEstimator />
        </div>
      </section>
    </>
  );
}
