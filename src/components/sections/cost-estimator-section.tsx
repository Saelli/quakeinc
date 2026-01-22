import { CostEstimator } from '@/components/cost-estimator';
import { Badge } from '@/components/ui/badge';

export function CostEstimatorSection() {
  return (
    <section>
      <div className="container mx-auto">
        <div className="text-center">
          <Badge>Pricing</Badge>
          <h2 className="mt-4 font-headline text-3xl font-bold md:text-4xl">
            Interactive Cost Estimator
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Get a real-time, AI-powered price estimate for your project. Select
            your desired options below to get started.
          </p>
        </div>
        <div className="mt-12">
          <CostEstimator />
        </div>
      </div>
    </section>
  );
}
