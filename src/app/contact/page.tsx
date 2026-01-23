import { ContactForm } from '@/components/contact-form';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import { Suspense } from 'react';

const contactDetails = [
  {
    icon: <Mail className="h-6 w-6 text-primary" />,
    title: 'Email',
    value: 'contact@quaketech.com',
    href: 'mailto:contact@quaketech.com',
  },
  {
    icon: <Phone className="h-6 w-6 text-primary" />,
    title: 'Phone',
    value: '(123) 456-7890',
    href: 'tel:123-456-7890',
  },
  {
    icon: <MapPin className="h-6 w-6 text-primary" />,
    title: 'Office',
    value: '123 Launch Ave, Orbit City, OS 12345',
  },
];

export default function ContactPage() {
    const heroImage = PlaceHolderImages.find((img) => img.id === 'contact-hero');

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
            Get in Touch
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
            Have a question or a project in mind? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="space-y-8 lg:col-span-1">
              {contactDetails.map((detail) => (
                <div key={detail.title} className="flex items-start gap-4">
                  <div className="flex-shrink-0 rounded-full bg-secondary p-3">
                    {detail.icon}
                  </div>
                  <div>
                    <h3 className="font-headline text-lg font-semibold">
                      {detail.title}
                    </h3>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="text-muted-foreground hover:text-primary"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="text-muted-foreground">{detail.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="lg:col-span-2">
              <Suspense>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
