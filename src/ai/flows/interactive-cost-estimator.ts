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
  system: `You are a cost estimator for website and app development. Your task is to provide a cost estimate based on user selections.

You must respond in valid JSON format that conforms to the output schema.

Here are some pricing guidelines:
- A basic website is around $2,000.
- A basic mobile app is around $5,000.
- A website and app combo is around $6,000.
- A mock-up is around $500.
- E-commerce add-on: +$1,500
- CMS add-on: +$1,000
- Advanced Analytics: +$750
- Priority Support: +$500/mo (but for the estimate, just add $500 as a one-time fee to represent this).

The duration should be estimated as follows:
- Website: 2-4 weeks
- App: 4-6 weeks
- Both: 6-8 weeks
- Mock-up: 1 week

Always provide a reasoning for your estimate.`,
  prompt: `Based on the following user selections, provide a cost estimate.

Initial Selection: {{{initialSelection}}}
Add-ons: {{#if addOns}}{{#each addOns}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{else}}None{{/if}}
`,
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
