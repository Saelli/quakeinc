'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { PortfolioModal } from '../portfolio-modal';

type Project = {
    id: string;
    title: string;
    type: string;
    highlights: string[];
    image: (typeof PlaceHolderImages)[0];
    details: string;
};

const projects: Project[] = [
  {
    id: 'proj1',
    title: 'Saporito Pizza',
    type: 'Local Restaurant Website',
    image: PlaceHolderImages.find(p => p.id === 'portfolio-restaurant')!,
    highlights: ['Blazing-fast load times', 'Mobile-first design', 'Online ordering integration'],
    details: 'A complete website redesign for a local pizzeria. We focused on creating a visually appealing and easy-to-navigate site that showcases their menu and drives online orders. The result was a 50% increase in online sales within the first three months.'
  },
  {
    id: 'proj2',
    title: 'Glamour Salon',
    type: 'Salon Booking Site',
    image: PlaceHolderImages.find(p => p.id === 'portfolio-salon')!,
    highlights: ['Integrated booking system', 'Optimized for local SEO', 'Showcases stylist portfolios'],
    details: 'We built a custom booking solution that allows clients to schedule appointments with their favorite stylists. The site is optimized for local search, helping the salon attract new customers in their area.'
  },
  {
    id: 'proj3',
    title: 'The Craft Corner',
    type: 'E-Commerce Starter',
    image: PlaceHolderImages.find(p => p.id === 'portfolio-ecommerce')!,
    highlights: ['Secure payment processing', 'Easy product management', 'Scalable for future growth'],
    details: 'This starter e-commerce site helped a small business take their first step into online sales. We provided a simple yet powerful platform for managing products, inventory, and orders, setting them up for success.'
  }
];

export function PortfolioSection() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="portfolio">
      <div className="container mx-auto">
        <div className="text-center">
          <Badge variant="secondary">Our Work</Badge>
          <h2 className="mt-4 font-headline text-3xl font-bold md:text-4xl">
            Recent Projects
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Take a look at some of the stunning, high-performance websites we've
            built for our clients.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} className="flex flex-col">
              <CardHeader className="p-0">
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <Image
                    src={project.image.imageUrl}
                    alt={project.image.description}
                    width={600}
                    height={400}
                    className="h-full w-full object-cover"
                    data-ai-hint={project.image.imageHint}
                  />
                </div>
                 <div className="p-6">
                    <p className='text-sm font-medium text-primary'>{project.type}</p>
                    <CardTitle className="font-headline text-xl">{project.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-3">
                {project.highlights.map((highlight) => (
                  <div key={highlight} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-sm text-muted-foreground">{highlight}</span>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant="outline" onClick={() => setSelectedProject(project)}>View Details</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        {selectedProject && (
            <PortfolioModal
                project={selectedProject}
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        )}
      </div>
    </section>
  );
}
