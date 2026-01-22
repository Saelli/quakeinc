'use server';

/**
 * @fileOverview Provides an interactive cost estimator flow that suggests appropriate options based on initial selections and provides a real-time price estimate.
 *
 * - interactiveCostEstimator - A function that handles the cost estimation process.
 * - InteractiveCostEstimatorInput - The input type for the interactiveCostEstimator function.
 * - InteractiveCostEstimatorOutput - The return type for the interactiveCostEstimator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InteractiveCostEstimatorInputSchema = z.object({
  initialSelection: z
    .string()
    .describe("The user's initial selection (e.g., 'website', 'app', 'both', or 'mock-up version')."),
  addOns: z.array(z.string()).optional().describe('Optional add-ons selected by the user.'),
});

export type InteractiveCostEstimatorInput = z.infer<
  typeof InteractiveCostEstimatorInputSchema
>;

const InteractiveCostEstimatorOutputSchema = z.object({
  suggestedOptions: z
    .array(z.string())
    .describe('AI-suggested options based on the initial selection.'),
  estimatedPrice: z.number().describe('The estimated price based on the selections.'),
  estimatedDuration: z
    .string()
    .describe('The estimated time to build the project (e.g., "2-4 weeks").'),
  reasoning: z.string().describe('The AI reasoning behind the suggested options and price.'),
});

export type InteractiveCostEstimatorOutput = z.infer<
  typeof InteractiveCostEstimatorOutputSchema
>;

export async function interactiveCostEstimator(
  input: InteractiveCostEstimatorInput
): Promise<InteractiveCostEstimatorOutput> {
  return interactiveCostEstimatorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interactiveCostEstimatorPrompt',
  input: {schema: InteractiveCostEstimatorInputSchema},
  output: {schema: InteractiveCostEstimatorOutputSchema},
  prompt: `You are a cost estimator for website and app development. Based on the user's initial selection and optional add-ons, suggest appropriate options and provide a real-time price estimate and duration.

Initial Selection: {{{initialSelection}}}
Add-ons: {{#if addOns}}{{#each addOns}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{else}}None{{/if}}

Consider the following factors when suggesting options and estimating the price and duration:
- Complexity of the project
- Number of features
- Design requirements
- Technology stack

Output the suggested options, estimated price, estimated duration, and your reasoning.

Output format: JSON`,
});

const interactiveCostEstimatorFlow = ai.defineFlow(
  {
    name: 'interactiveCostEstimatorFlow',
    inputSchema: InteractiveCostEstimatorInputSchema,
    outputSchema: InteractiveCostEstimatorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
