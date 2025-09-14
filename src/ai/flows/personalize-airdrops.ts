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
import {getBinanceAnnouncements} from '@/lib/binance';

const getBinanceAirdropAnnouncementsTool = ai.defineTool(
  {
    name: 'getBinanceAirdropAnnouncements',
    description: 'Get the latest announcements from Binance, filtering for airdrops.',
    inputSchema: z.object({}),
    outputSchema: z.any(),
  },
  async () => {
    const articles = await getBinanceAnnouncements();
    // Return a JSON string of the titles
    return JSON.stringify(articles.map(a => a.title));
  }
);


const PersonalizeAirdropsInputSchema = z.object({
  userCriteria: z.string().describe('The user criteria for filtering airdrops (e.g., tokens held, trading volume, interests).'),
});
export type PersonalizeAirdropsInput = z.infer<typeof PersonalizeAirdropsInputSchema>;

const PersonalizeAirdropsOutputSchema = z.object({
  filteredAirdrops: z.string().describe('A pipe-separated list of airdrop titles that match the user criteria. If no announcements are found or match, return an empty string.'),
});
export type PersonalizeAirdropsOutput = z.infer<typeof PersonalizeAirdropsOutputSchema>;

export async function personalizeAirdrops(input: PersonalizeAirdropsInput): Promise<PersonalizeAirdropsOutput> {
  return personalizeAirdropsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeAirdropsPrompt',
  input: {schema: PersonalizeAirdropsInputSchema},
  output: {schema: PersonalizeAirdropsOutputSchema},
  tools: [getBinanceAirdropAnnouncementsTool],
  prompt: `You are an AI assistant specializing in filtering and prioritizing airdrops and Binance events based on user-defined criteria.

  You will use the getBinanceAirdropAnnouncements tool to get a JSON array of the latest airdrop announcement titles.
  The tool will return an empty array as a string '[]' if no announcements are found.
  
  Then, you will filter this list, only including airdrops and events that are relevant to the user based on their criteria.
  If the user criteria is empty, return all airdrop announcement titles you found.
  
  Return the filtered list as a string, with each announcement title separated by a pipe character (|). If the filtered list is empty, return an empty string.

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
