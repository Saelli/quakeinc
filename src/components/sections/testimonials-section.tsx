import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah L.',
    business: 'Owner, Saporito Pizza',
    rating: 5,
    comment:
      'Quake Technology delivered a website that exceeded our wildest expectations. Our online orders have doubled, and customers love the new design!',
  },
  {
    name: 'Mike R.',
    business: 'Founder, The Craft Corner',
    comment:
      'Working with them was a breeze. They understood our vision and built an e-commerce site that was both beautiful and easy to manage. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Jessica P.',
    business: 'Manager, Glamour Salon',
    comment:
      'The new booking system is a game-changer. Our stylists are happier, and our appointment schedule has never been fuller. Thank you!',
    rating: 5,
  },
];

const RatingStars = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
        }`}
      />
    ))}
  </div>
);

export function TestimonialsSection() {
  return (
    <section className="bg-card">
      <div className="container mx-auto">
        <div className="text-center">
          <Badge>Testimonials</Badge>
          <h2 className="mt-4 font-headline text-3xl font-bold md:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We're proud to have partnered with so many amazing businesses.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name}>
              <CardHeader>
                <RatingStars rating={testimonial.rating} />
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground italic">
                  "{testimonial.comment}"
                </p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.business}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
