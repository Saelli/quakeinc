import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export function WhyUsSection() {
  const image = PlaceHolderImages.find((img) => img.id === 'why-choose-us');

  return (
    <section>
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
          <div className="order-2 md:order-1">
            <h2 className="font-headline text-4xl font-bold md:text-5xl">
              Why Us?
            </h2>
            <p className="mt-6 text-xl font-semibold text-primary">
              100+ Years of Combined Experience
            </p>
            <p className="mt-4 text-muted-foreground">
              When choosing a training center or service provider, Quake
              Technology inc stands out as a premier option due to its
              unparalleled expertise and extensive experience. With over 100
              years of combined professional experience, Quake Technology inc
              has established itself as a trusted industry leader. Their team of
              highly skilled and knowledgeable professionals brings a wealth of
              expertise to the table, ensuring top-notch training and services
              for their customers.
            </p>
            <p className="mt-4 text-muted-foreground">
              By partnering with Quake Technology inc, customers can benefit
              from a rich history of successful projects, innovative solutions,
              and a deep understanding of the industry’s evolving needs. Their
              seasoned professionals possess a comprehensive understanding of
              the latest technologies, trends, and best practices, enabling
              them to deliver tailored solutions that meet and exceed customer
              expectations. Quake Technology inc’s commitment to excellence and
              their track record of delivering exceptional results make them
              the ideal choice for any organization seeking a reliable and
              experienced training center or service provider.
            </p>
          </div>
          <div className="order-1 md:order-2">
            {image && (
              <div className="aspect-square overflow-hidden rounded-lg shadow-lg">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  width={600}
                  height={600}
                  className="h-full w-full object-cover"
                  data-ai-hint={image.imageHint}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
