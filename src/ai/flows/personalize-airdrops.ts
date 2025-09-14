'use server';

/**
 * @fileOverview Personalized Airdrop and Binance Event Filtering AI agent.
 *
 * - personalizeAirdrops - A function that filters and prioritizes airdrops based on user criteria.
 * - PersonalizeAirdropsInput - The input type for the personalizeAirdrops function.
 * - PersonalizeAirdropsOutput - The return type for the personalizeAirdrops function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeAirdropsInputSchema = z.object({
  airdrops: z.string().describe('A list of airdrops and Binance events.'),
  userCriteria: z.string().describe('The user criteria for filtering airdrops (e.g., tokens held, trading volume, interests).'),
});
export type PersonalizeAirdropsInput = z.infer<typeof PersonalizeAirdropsInputSchema>;

const PersonalizeAirdropsOutputSchema = z.object({
  filteredAirdrops: z.string().describe('A list of airdrops and Binance events filtered based on the user criteria.'),
});
export type PersonalizeAirdropsOutput = z.infer<typeof PersonalizeAirdropsOutputSchema>;

export async function personalizeAirdrops(input: PersonalizeAirdropsInput): Promise<PersonalizeAirdropsOutput> {
  return personalizeAirdropsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeAirdropsPrompt',
  input: {schema: PersonalizeAirdropsInputSchema},
  output: {schema: PersonalizeAirdropsOutputSchema},
  prompt: `You are an AI assistant specializing in filtering and prioritizing airdrops and Binance events based on user-defined criteria.

  You will receive a list of airdrops and events, along with user criteria.
  Your goal is to filter the list, only including airdrops and events that are relevant to the user based on their criteria.
  Return the filtered list as a string.

Airdrops and Events:
{{airdrops}}

User Criteria:
{{userCriteria}}`,
});

const personalizeAirdropsFlow = ai.defineFlow(
  {
    name: 'personalizeAirdropsFlow',
    inputSchema: PersonalizeAirdropsInputSchema,
    outputSchema: PersonalizeAirdropsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
