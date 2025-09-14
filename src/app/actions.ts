'use server';

import { personalizeAirdrops } from '@/ai/flows/personalize-airdrops';
import { AIRDROP_EVENTS } from '@/lib/data';
import type { AirdropEvent } from '@/lib/types';
import { z } from 'zod';

const FilterSchema = z.object({
  criteria: z.string().min(10, 'Please provide more detailed criteria.'),
});

interface FilterState {
  message?: string;
  events?: AirdropEvent[];
  error?: boolean;
}

export async function filterEventsAction(
  prevState: FilterState,
  formData: FormData
): Promise<FilterState> {
  const validatedFields = FilterSchema.safeParse({
    criteria: formData.get('criteria'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors.criteria?.[0],
      error: true,
    };
  }
  
  const userCriteria = validatedFields.data.criteria;

  try {
    const airdropsAsString = AIRDROP_EVENTS.map(
      (e) => `Title: ${e.title}, Description: ${e.description}, Category: ${e.category}`
    ).join('\n');

    const result = await personalizeAirdrops({
      airdrops: airdropsAsString,
      userCriteria: userCriteria,
    });
    
    const filteredAirdropsText = result.filteredAirdrops.toLowerCase();

    const filteredEvents = AIRDROP_EVENTS.filter(event => 
      filteredAirdropsText.includes(event.title.toLowerCase())
    );

    if (filteredEvents.length === 0 && userCriteria.length > 0) {
        return { message: 'No events match your criteria. Try being less specific.', events: [] };
    }

    return { message: 'Events filtered successfully.', events: filteredEvents };

  } catch (e) {
    console.error(e);
    return { message: 'An error occurred while filtering events.', error: true };
  }
}
