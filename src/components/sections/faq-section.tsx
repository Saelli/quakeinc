import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqItems = [
    {
        question: "How much does a website cost?",
        answer: "The cost of a website varies greatly depending on its complexity, features, and design. Our projects typically start around $2,000 for a basic informational site and can go up from there. Use our Interactive Cost Estimator for a more specific price range!"
    },
    {
        question: "How long does it take to build a website?",
        answer: "A simple website can take as little as 2-4 weeks, while more complex projects like e-commerce or custom web applications can take 2-4 months or more. We'll provide a detailed timeline after our initial discovery call."
    },
    {
        question: "What do you need from me to get started?",
        answer: "To start, we'll need a clear understanding of your goals, target audience, and any specific features you want. It's also helpful if you have your branding (logo, colors) and content (text, images) ready, but we can help with that too."
    },
    {
        question: "Do you offer hosting and maintenance?",
        answer: "Yes! We offer a variety of ongoing support plans that include secure hosting, regular software updates, security scans, and content updates. We ensure your website remains fast, safe, and up-to-date."
    },
    {
        question: "Can you redesign my existing website?",
        answer: "Absolutely. We specialize in modernizing outdated websites. We can improve your site's design, performance, mobile-friendliness, and overall user experience to better meet your business goals."
    }
]

export function FaqSection() {
  return (
    <section>
      <div className="container mx-auto max-w-3xl">
        <div className="text-center">
          <Badge variant="secondary">FAQ</Badge>
          <h2 className="mt-4 font-headline text-3xl font-bold md:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Have questions? We've got answers. Here are some common things
            people ask.
          </p>
        </div>
        <div className="mt-12">
            <Accordion type="single" collapsible className="w-full">
                {faqItems.map((item, index) => (
                    <AccordionItem value={`item-${index}`} key={item.question}>
                        <AccordionTrigger className='text-left'>{item.question}</AccordionTrigger>
                        <AccordionContent className='text-muted-foreground'>
                            {item.answer}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
      </div>
    </section>
  );
}
