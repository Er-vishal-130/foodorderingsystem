'use server';

/**
 * @fileOverview A menu item recommendation AI agent.
 *
 * - recommendMenuItems - A function that recommends menu items.
 * - RecommendMenuItemsInput - The input type for the recommendMenuItems function.
 * - RecommendMenuItemsOutput - The return type for the recommendMenuItems function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendMenuItemsInputSchema = z.object({
  pastOrderData: z.string().describe('Past order data for the customer.'),
  customerPreferences: z.string().describe('Customer preferences regarding food.'),
  currentMenu: z.string().describe('The current menu items available.'),
});
export type RecommendMenuItemsInput = z.infer<typeof RecommendMenuItemsInputSchema>;

const RecommendMenuItemsOutputSchema = z.object({
  recommendedItems: z.array(z.string()).describe('Recommended menu items for the customer.'),
  reasoning: z.string().describe('The reasoning behind the recommendations.'),
});
export type RecommendMenuItemsOutput = z.infer<typeof RecommendMenuItemsOutputSchema>;

export async function recommendMenuItems(input: RecommendMenuItemsInput): Promise<RecommendMenuItemsOutput> {
  return recommendMenuItemsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendMenuItemsPrompt',
  input: {schema: RecommendMenuItemsInputSchema},
  output: {schema: RecommendMenuItemsOutputSchema},
  prompt: `You are a recommendation engine for a restaurant.

  Based on the past order data, customer preferences, and the current menu, recommend menu items to the customer.

  Past Order Data: {{{pastOrderData}}}
  Customer Preferences: {{{customerPreferences}}}
  Current Menu: {{{currentMenu}}}

  Provide a list of recommended items and the reasoning behind the recommendations.
  `,
});

const recommendMenuItemsFlow = ai.defineFlow(
  {
    name: 'recommendMenuItemsFlow',
    inputSchema: RecommendMenuItemsInputSchema,
    outputSchema: RecommendMenuItemsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
