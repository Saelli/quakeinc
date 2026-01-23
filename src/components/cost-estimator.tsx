'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { getCostEstimate, type CostEstimatorOutput } from '@/app/actions';
import { DollarSign, Loader2, Clock, Calculator, Send } from 'lucide-react';
import Link from 'next/link';

const formSchema = z.object({
  initialSelection: z.enum(['website', 'app', 'both', 'mock-up']),
  addOns: z.array(z.string()).optional(),
});

type FormSchema = z.infer<typeof formSchema>;

const addOnsList = [
  { id: 'ecommerce', label: 'E-commerce Functionality' },
  { id: 'cms', label: 'Content Management System (CMS)' },
  { id: 'analytics', label: 'Advanced Analytics Integration' },
  { id: 'support', label: 'Priority Support Plan' },
  { id: 'ai-features', label: 'AI Features' },
  { id: 'payments', label: 'Payment Integration' },
  { id: 'admin-dashboard', label: 'Admin Dashboard' },
];

export function CostEstimator() {
  const [estimate, setEstimate] = useState<CostEstimatorOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formValues, setFormValues] = useState<FormSchema | null>(null);

  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      initialSelection: 'website',
      addOns: [],
    },
  });

  async function onSubmit(values: FormSchema) {
    setIsLoading(true);
    setEstimate(null);
    setFormValues(values);
    try {
      const result = await getCostEstimate(values);
      setEstimate(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  const formatQuoteForMessage = () => {
    if (!formValues || !estimate) return '';
    let message = 'I would like to request a quote with the following options:\n\n';
    message += `Project Type: ${formValues.initialSelection}\n`;
    if (formValues.addOns && formValues.addOns.length > 0) {
      message += 'Add-ons:\n';
      formValues.addOns.forEach(addOnId => {
        const addOn = addOnsList.find(a => a.id === addOnId);
        if (addOn) {
          message += `- ${addOn.label}\n`;
        }
      });
    }
    message += `\nEstimated Price: $${estimate.estimatedPrice.toLocaleString()}`;
    message += `\nEstimated Duration: ${estimate.estimatedDuration}`;
    return message;
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Project Options</CardTitle>
          <CardDescription>
            Select your project type and any add-ons to get a price estimate.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-8">
              <p className="text-center text-sm text-muted-foreground">
                Get a quick estimate in 30 seconds.
              </p>
              <FormField
                control={form.control}
                name="initialSelection"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-base font-semibold">
                      What are you looking to build?
                    </FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 has-[[data-state=checked]]:border-primary">
                          <FormControl>
                            <RadioGroupItem value="website" />
                          </FormControl>
                          <FormLabel className="font-normal">Website</FormLabel>
                        </FormItem>
                         <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 has-[[data-state=checked]]:border-primary">
                          <FormControl>
                            <RadioGroupItem value="app" />
                          </FormControl>
                          <FormLabel className="font-normal">Mobile App</FormLabel>
                        </FormItem>
                         <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 has-[[data-state=checked]]:border-primary">
                          <FormControl>
                            <RadioGroupItem value="both" />
                          </FormControl>
                          <FormLabel className="font-normal">Website & App</FormLabel>
                        </FormItem>
                         <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 has-[[data-state=checked]]:border-primary">
                          <FormControl>
                            <RadioGroupItem value="mock-up" />
                          </FormControl>
                          <FormLabel className="font-normal">Mock-up Version</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="addOns"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base font-semibold">
                        Optional Add-ons
                      </FormLabel>
                      <FormDescription>
                        Select any additional features you need.
                      </FormDescription>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {addOnsList.map((item) => (
                      <FormField
                        key={item.id}
                        control={form.control}
                        name="addOns"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item.id}
                              className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 has-[[data-state=checked]]:border-primary"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([
                                          ...(field.value || []),
                                          item.id,
                                        ])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item.id
                                          )
                                        );
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {item.label}
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))}
                    </div>
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Calculating...
                  </>
                ) : (
                  'Calculate Estimate'
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Calculator className="text-accent"/> Your Estimate
          </CardTitle>
          <CardDescription>
            Here is the price estimate based on your selections.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          {isLoading && (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="mt-4 font-semibold">Calculating your estimate...</p>
              <p className="text-sm text-muted-foreground">Please wait a moment.</p>
            </div>
          )}
          {!isLoading && !estimate && (
             <div className="flex h-full flex-col items-center justify-center rounded-lg border-2 border-dashed bg-card text-center">
                <p className="text-muted-foreground">Your estimate will appear here.</p>
            </div>
          )}
          {estimate && (
            <div className="space-y-6 animate-in fade-in-50 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="flex items-center gap-2 text-lg font-semibold"><DollarSign size={20} className="text-primary"/>Estimated Price</h3>
                        <p className="text-4xl font-bold text-primary">${estimate.estimatedPrice.toLocaleString()}</p>
                    </div>
                    <div>
                        <h3 className="flex items-center gap-2 text-lg font-semibold"><Clock size={20} className="text-primary"/>Estimated Duration</h3>
                        <p className="text-3xl font-bold text-primary">{estimate.estimatedDuration}</p>
                    </div>
                </div>
                 <Button asChild className="w-full bg-gradient-cta text-cta-foreground transition hover:brightness-110">
                    <Link href={`/contact?quote=${encodeURIComponent(formatQuoteForMessage())}`}>
                        <Send className="mr-2"/>
                        Request this Quote
                    </Link>
                </Button>
            </div>
          )}
        </CardContent>
        <CardFooter>
            <p className="text-xs text-muted-foreground">This is an estimate and not a final quote. Prices may vary based on project complexity.</p>
        </CardFooter>
      </Card>
    </div>
  );
}
