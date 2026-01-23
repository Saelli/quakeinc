import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function CtaSection() {
  return (
    <section className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
      <div className="container mx-auto text-center">
        <h2 className="font-headline text-3xl font-bold md:text-4xl">
          Ready to Start Your Project?
        </h2>
        <p className="mx-auto mt-4 max-w-xl">
          Let's build something amazing together. Reach out for a free,
          no-obligation consultation and let us show you how we can help your
          business thrive online.
        </p>
        <div className="mt-8">
          <Button
            size="lg"
            asChild
            className="bg-gradient-cta text-cta-foreground transition hover:brightness-110"
          >
            <Link href="/contact">Get Started Today</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
