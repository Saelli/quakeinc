'use server';
import { z } from 'zod';

// Contact Form Action
const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Invalid email address.'),
  reason: z.enum([
    'free-consultation',
    'website-audit',
    'custom-proposal',
  ]),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

export async function submitContactForm(data: z.infer<typeof contactFormSchema>) {
  const validatedFields = contactFormSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed.',
      success: false,
    };
  }
  
  console.log('New Contact Form Submission:', validatedFields.data);

  // Here you would typically send an email or save to a database.
  // For this example, we just return a success message.
  
  return {
    success: true,
    message: 'Thank you for your message! We will get back to you shortly.',
  };
}


// Website Request Form Action
const websiteRequestSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters.'),
    email: z.string().email('Invalid email address.'),
    company: z.string().optional(),
    projectGoals: z.string().min(20, 'Please describe your project goals in at least 20 characters.'),
    features: z.string().min(20, 'Please list desired features with at least 20 characters.'),
    budget: z.string().optional(),
});


export async function submitWebsiteRequest(data: z.infer<typeof websiteRequestSchema>) {
  const validatedFields = websiteRequestSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed.',
      success: false,
    };
  }

  console.log('New Website Request:', validatedFields.data);
  
  // Here you would save the request to your project management system.
  
  return {
    success: true,
    message: 'Your website request has been submitted! Our team will review it and contact you soon.',
  };
}


// Cost Estimator Action
const costEstimatorInputSchema = z.object({
  initialSelection: z.enum(['website', 'app', 'landing-page', 'mock-up']),
  addOns: z.array(z.string()).optional(),
});

export type CostEstimatorInput = z.infer<typeof costEstimatorInputSchema>;

export type CostEstimatorOutput = {
  estimatedPrice: number;
  estimatedDuration: string;
};


export async function getCostEstimate(
  input: CostEstimatorInput
): Promise<CostEstimatorOutput> {
  
  let price = 0;
  let duration = '';

  switch (input.initialSelection) {
    case 'website':
      price = 5000;
      duration = '2-4 weeks';
      break;
    case 'app':
      price = 10000;
      duration = '4-6 weeks';
      break;
    case 'landing-page':
      price = 2500;
      duration = '1-2 weeks';
      break;
    case 'mock-up':
      price = 3000;
      duration = '3 weeks';
      break;
  }

  if (input.addOns) {
    if (input.addOns.includes('ecommerce')) price += 1500;
    if (input.addOns.includes('cms')) price += 1000;
    if (input.addOns.includes('analytics')) price += 750;
    if (input.addOns.includes('support')) price += 500;
    if (input.addOns.includes('ai-features')) price += 2500;
    if (input.addOns.includes('payments')) price += 1200;
    if (input.addOns.includes('admin-dashboard')) price += 2000;
  }

  // Simulate network latency for a better user experience
  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    estimatedPrice: price,
    estimatedDuration: duration,
  };
}
