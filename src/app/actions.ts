'use server';

import type { AirdropEvent } from '@/lib/types';
import { getBinanceAnnouncements } from '@/lib/binance';

interface FilterState {
  message?: string;
  events?: AirdropEvent[];
  error?: boolean;
}

export async function filterEventsAction(
  prevState: FilterState,
  formData: FormData
): Promise<FilterState> {
  try {
    const allAnnouncements = await getBinanceAnnouncements();

    if (!Array.isArray(allAnnouncements)) {
        console.error("Binance announcements did not return an array:", allAnnouncements);
        return { message: 'Could not retrieve events from Binance.', error: true };
    }
    
    const airdropEvents: AirdropEvent[] = allAnnouncements.map((ann) => ({
        id: ann.id,
        title: ann.title,
        description: 'Latest airdrop announcement from Binance.',
        longDescription: `Details for Binance announcement: ${ann.title}`,
        type: 'Binance Event',
        date: new Date().toISOString(),
        token: 'BNB',
        tokenImage: 'https://picsum.photos/seed/106/100/100',
        category: 'Launchpad'
    }));

    return { message: 'Events retrieved successfully.', events: airdropEvents };

  } catch (e) {
    console.error('Error in filterEventsAction:', e);
    return { message: 'An unexpected error occurred while fetching events.', error: true };
  }
}
