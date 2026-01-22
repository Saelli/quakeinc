'use server';
import {
  interactiveCostEstimator,
  type InteractiveCostEstimatorInput,
  type InteractiveCostEstimatorOutput,
} from '@/ai/flows/interactive-cost-estimator';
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
export async function getCostEstimate(
  input: InteractiveCostEstimatorInput
): Promise<InteractiveCostEstimatorOutput> {
  try {
    const result = await interactiveCostEstimator(input);
    return result;
  } catch (error) {
    console.error('Cost Estimator Error:', error);
    throw new Error('Failed to get cost estimate. Please try again.');
  }
}
