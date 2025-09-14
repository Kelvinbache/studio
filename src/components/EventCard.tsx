'use client';

import Image from 'next/image';
import { Building2, Calendar, Gift, Tag } from 'lucide-react';
import type { AirdropEvent } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface EventCardProps {
  event: AirdropEvent;
  onViewDetails: (event: AirdropEvent) => void;
}

export function EventCard({ event, onViewDetails }: EventCardProps) {
  const isPast = new Date(event.date) < new Date();

  const EventIcon = event.type === 'Airdrop' ? Gift : Building2;

  return (
    <Card
      className={cn(
        'flex flex-col transition-all hover:shadow-lg',
        isPast && 'opacity-60'
      )}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <EventIcon className="h-5 w-5 text-primary" />
              {event.title}
            </CardTitle>
            <CardDescription className="mt-1">{event.description}</CardDescription>
          </div>
          <Image
            src={event.tokenImage}
            alt={`${event.token} logo`}
            width={48}
            height={48}
            className="rounded-full border"
            data-ai-hint="crypto token"
          />
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            <span>{format(new Date(event.date), 'PPP')}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Tag className="h-4 w-4" />
            <Badge variant="secondary">{event.category}</Badge>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={() => onViewDetails(event)} className="w-full">
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}
