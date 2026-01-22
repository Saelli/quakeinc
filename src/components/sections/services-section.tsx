import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, LayoutTemplate } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const services = [
  {
    icon: <LayoutTemplate className="h-8 w-8 text-primary" />,
    title: 'Custom Website Design & Development',
    description:
      'We design and develop custom, responsive, and SEO-friendly websites from scratch, perfectly tailored to reflect your brand and engage your customers.',
    imageId: 'website-design-service',
  },
  {
    icon: <Briefcase className="h-8 w-8 text-primary" />,
    title: 'Business & Digital Consulting',
    description:
      'Our experts provide strategic guidance on website strategy, branding, and technology to help you navigate the digital landscape and accelerate your growth.',
    imageId: 'consulting-service',
  },
];

export function ServicesSection() {
  const getImage = (id: string) =>
    PlaceHolderImages.find((img) => img.id === id);

  return (
    <section className="bg-card">
      <div className="container mx-auto">
        <div className="text-center">
          <Badge>Our Services</Badge>
          <h2 className="mt-4 font-headline text-3xl font-bold md:text-4xl">
            What We Offer
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From initial concept to final launch, we provide the expertise to
            make your digital presence a success.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {services.map((service, index) => {
            const image = getImage(service.imageId);
            return (
              <Card
                key={index}
                className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                {image && (
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={600}
                      height={400}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardHeader className="flex flex-row items-start gap-4">
                  <div>{service.icon}</div>
                  <CardTitle className="font-headline text-2xl">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
