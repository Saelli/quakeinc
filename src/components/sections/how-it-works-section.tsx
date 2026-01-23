import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Paintbrush, Rocket } from 'lucide-react';
import Link from 'next/link';

const processSteps = [
  {
    icon: <Phone className="h-8 w-8 text-primary" />,
    title: 'Step 1: Discovery Call',
    description:
      'We start with a free consultation to understand your business, goals, and project scope. This helps us create a tailored strategy just for you.',
  },
  {
    icon: <Paintbrush className="h-8 w-8 text-primary" />,
    title: 'Step 2: Design & Build',
    description:
      'Our team gets to work, creating a beautiful design prototype. Once approved, we move into development, building a fast and reliable website.',
  },
  {
    icon: <Rocket className="h-8 w-8 text-primary" />,
    title: 'Step 3: Launch & Support',
    description:
      'After rigorous testing, we deploy your new website. We also offer ongoing maintenance plans to ensure it stays secure and up-to-date.',
  },
];

export function HowItWorksSection() {
  return (
    <section className="bg-card">
      <div className="container mx-auto">
        <div className="text-center">
          <Badge>Our Process</Badge>
          <h2 className="mt-4 font-headline text-3xl font-bold md:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Our streamlined 3-step process ensures a smooth and successful
            project from start to finish.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {processSteps.map((step) => (
            <Card key={step.title} className="text-center">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                  {step.icon}
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="font-headline text-xl">
                  {step.title}
                </CardTitle>
                <p className="mt-2 text-muted-foreground">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg" className="bg-gradient-cta text-cta-foreground transition hover:brightness-110">
            <Link href="/contact">Get a Free Consultation</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
