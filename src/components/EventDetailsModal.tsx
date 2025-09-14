'use client';

import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { AirdropEvent } from '@/lib/types';
import { Badge } from './ui/badge';
import { Calendar, Tag } from 'lucide-react';
import { format } from 'date-fns';

interface EventDetailsModalProps {
  event: AirdropEvent | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function EventDetailsModal({
  event,
  isOpen,
  onOpenChange,
}: EventDetailsModalProps) {
  if (!event) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="flex items-center gap-4 mb-4">
            <Image
              src={event.tokenImage}
              alt={`${event.token} logo`}
              width={56}
              height={56}
              className="rounded-full border-2"
              data-ai-hint="crypto token"
            />
            <div>
              <DialogTitle className="text-2xl">{event.title}</DialogTitle>
              <DialogDescription>
                {event.type} for {event.token}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <p className="text-sm text-foreground">{event.longDescription}</p>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              <span>{format(new Date(event.date), 'PPPp')}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Tag className="h-4 w-4" />
              <Badge variant="outline">{event.category}</Badge>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
