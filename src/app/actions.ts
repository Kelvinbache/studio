'use server';

import { personalizeAirdrops } from '@/ai/flows/personalize-airdrops';
import type { AirdropEvent } from '@/lib/types';
import { z } from 'zod';
import { getBinanceAnnouncements } from '@/lib/binance';

const FilterSchema = z.object({
  criteria: z.string(),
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
      message: 'Invalid criteria',
      error: true,
    };
  }
  
  const userCriteria = validatedFields.data.criteria;

  try {
    // 1. Get all announcements from Binance first.
    const binanceAnnouncementsJson = await getBinanceAnnouncements();
    const allAnnouncements = JSON.parse(binanceAnnouncementsJson) as { id: string; title: string }[];

    if (!Array.isArray(allAnnouncements)) {
        console.error("Binance announcements is not an array:", allAnnouncements);
        return { message: 'Could not retrieve events from Binance.', error: true };
    }
    
    // 2. Get the filtered list of titles from the AI.
    const result = await personalizeAirdrops({
      userCriteria: userCriteria,
    });

    const filteredAirdropTitles = result.filteredAirdrops 
        ? new Set(result.filteredAirdrops.split('|').map(t => t.trim().toLowerCase()))
        : new Set();

    // 3. Filter the full list based on AI results.
    const filteredEvents: AirdropEvent[] = allAnnouncements
      .filter((ann) => {
        if (userCriteria.length === 0) return true; // Show all if no criteria
        return filteredAirdropTitles.has(ann.title.toLowerCase());
      })
      .map((ann) => ({
          id: ann.id,
          title: ann.title,
          description: 'Latest announcement from Binance.',
          longDescription: 'Latest announcement from Binance.',
          type: 'Binance Event',
          date: new Date().toISOString(),
          token: 'BNB',
          tokenImage: 'https://picsum.photos/seed/106/100/100',
          category: 'Launchpad'
      }));

    if (filteredEvents.length === 0 && userCriteria.length > 0) {
        return { message: 'No events match your criteria. Try being less specific.', events: [] };
    }

    return { message: 'Events filtered successfully.', events: filteredEvents };

  } catch (e) {
    console.error(e);
    return { message: 'An error occurred while filtering events.', error: true };
  }
}
