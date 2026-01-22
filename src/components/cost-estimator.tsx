'use client';
import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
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
import { getCostEstimate } from '@/app/actions';
import { type InteractiveCostEstimatorOutput } from '@/ai/flows/interactive-cost-estimator';
import { DollarSign, Lightbulb, Loader2, Sparkles, Clock } from 'lucide-react';

const formSchema = z.object({
  initialSelection: z.enum(['website', 'app', 'both', 'mock-up']),
  addOns: z.array(z.string()).optional(),
});

const addOnsList = [
  { id: 'ecommerce', label: 'E-commerce Functionality' },
  { id: 'cms', label: 'Content Management System (CMS)' },
  { id: 'analytics', label: 'Advanced Analytics Integration' },
  { id: 'support', label: 'Priority Support Plan' },
];

export function CostEstimator() {
  const [estimate, setEstimate] = useState<InteractiveCostEstimatorOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      initialSelection: 'website',
      addOns: [],
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setEstimate(null);
    try {
      const result = await getCostEstimate(values);
      setEstimate(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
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
                  'Generate Estimate'
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Sparkles className="text-accent"/> Your AI-Powered Estimate
          </CardTitle>
          <CardDescription>
            Our AI analyzes your selections to provide a tailored estimate and suggestions.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          {isLoading && (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="mt-4 font-semibold">Generating your estimate...</p>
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
              <div>
                <h3 className="flex items-center gap-2 text-lg font-semibold"><Lightbulb size={20} className="text-primary"/>Suggested Options</h3>
                <ul className="mt-2 list-disc list-inside space-y-1 text-muted-foreground">
                    {estimate.suggestedOptions.map(opt => <li key={opt}>{opt}</li>)}
                </ul>
              </div>
               <div>
                <h3 className="flex items-center gap-2 text-lg font-semibold">Reasoning</h3>
                <p className="mt-2 text-sm text-muted-foreground italic">"{estimate.reasoning}"</p>
              </div>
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
