import { CtaSection } from "@/components/sections/cta-section";
import { ServicesSection } from "@/components/sections/services-section";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const detailedServices = [
  {
    title: "Phase 1: Discovery & Strategy",
    description: "We start by understanding your business, goals, and target audience. This phase includes market research, competitor analysis, and creating a comprehensive website strategy and sitemap.",
    points: ["Stakeholder Interviews", "Brand Analysis", "Technology Recommendations", "Content Strategy"]
  },
  {
    title: "Phase 2: UI/UX Design",
    description: "Our design team creates visually stunning and intuitive interfaces. We focus on user experience (UX) to ensure your visitors can easily navigate and find what they need, leading to higher conversion rates.",
    points: ["Wireframing & Prototyping", "Custom UI Design", "Mobile-First Approach", "Accessibility Standards (WCAG)"]
  },
  {
    title: "Phase 3: Development & Launch",
    description: "Our developers bring the designs to life using modern, scalable technologies. We write clean, efficient code and conduct rigorous testing to ensure a bug-free launch.",
    points: ["Responsive Development", "Content Management System (CMS) Integration", "SEO Implementation", "Performance Optimization"]
  },
  {
    title: "Phase 4: Support & Growth",
    description: "Our partnership doesn't end at launch. We offer ongoing support, maintenance, and consulting to help you adapt to market changes and continue growing your online presence.",
    points: ["Website Maintenance Plans", "Performance Monitoring", "Feature Enhancements", "Digital Marketing Consulting"]
  }
]

export default function ServicesPage() {
  return (
    <>
      <section className="bg-card">
        <div className="container mx-auto text-center">
            <h1 className="font-headline text-4xl font-bold md:text-5xl">Our Services</h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                We provide end-to-end solutions to build and grow your digital presence.
            </p>
        </div>
      </section>

      <ServicesSection />

      <section>
        <div className="container mx-auto">
           <div className="text-center">
              <Badge variant="secondary">Our Process</Badge>
              <h2 className="mt-4 font-headline text-3xl font-bold md:text-4xl">
                A Partnership for Growth
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                We follow a structured four-phase process to ensure your project is a success from start to finish.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              {detailedServices.map(service => (
                <div key={service.title} className="rounded-lg border bg-card p-6">
                  <h3 className="font-headline text-xl font-semibold">{service.title}</h3>
                  <p className="mt-2 text-muted-foreground">{service.description}</p>
                  <ul className="mt-4 space-y-2">
                    {service.points.map(point => (
                      <li key={point} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
