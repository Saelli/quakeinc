import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  MessageSquare,
  Calculator,
  FileText,
  Mail,
  Search,
  Smartphone,
} from 'lucide-react';

const features = [
  {
    icon: <MessageSquare className="h-6 w-6 text-primary-foreground" />,
    title: 'AI-Powered Chat Support',
    description:
      'Instant, intelligent answers for your users. Our AI chat handles common questions, freeing up your team for complex issues.',
  },
  {
    icon: <Calculator className="h-6 w-6 text-primary-foreground" />,
    title: 'Interactive Cost Estimator',
    description:
      'Get transparent, real-time price estimates. Our tool helps you budget effectively by selecting the features you need.',
  },
  {
    icon: <FileText className="h-6 w-6 text-primary-foreground" />,
    title: 'Easy Website Requests',
    description:
      'Start your project in minutes. Fill out our detailed form to tell us your goals, and we’ll get back to you with a plan.',
  },
  {
    icon: <Mail className="h-6 w-6 text-primary-foreground" />,
    title: 'Streamlined Contact',
    description:
      'Connect with us effortlessly. Request a free consultation, website audit, or a custom proposal through our simple contact form.',
  },
  {
    icon: <Smartphone className="h-6 w-6 text-primary-foreground" />,
    title: 'Fully Responsive Design',
    description:
      'Your website will look and work perfectly on any device, from desktops to smartphones, ensuring a great user experience for all visitors.',
  },
  {
    icon: <Search className="h-6 w-6 text-primary-foreground" />,
    title: 'SEO-Friendly Foundation',
    description:
      'We build websites with search engine optimization in mind, helping you rank higher and attract more organic traffic from day one.',
  },
];

export function FeaturesSection() {
  return (
    <section>
      <div className="container mx-auto">
        <div className="text-center">
          <Badge variant="secondary">Core Features</Badge>
          <h2 className="mt-4 font-headline text-3xl font-bold md:text-4xl">
            Everything You Need to Succeed Online
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Our toolset is designed to provide value, streamline communication,
            and deliver a final product that exceeds expectations.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="flex flex-col items-start p-6 text-left"
            >
              <div className="mb-4 rounded-full bg-primary p-3">
                {feature.icon}
              </div>
              <CardHeader className="p-0">
                <CardTitle className="font-headline text-xl">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 pt-2">
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
