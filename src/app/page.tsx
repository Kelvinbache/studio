'use client';

import React, { useState, useActionState, useEffect, startTransition } from 'react';
import { useFormStatus } from 'react-dom';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Bell, Home, LoaderCircle, User, AlertCircle } from 'lucide-react';
import type { AirdropEvent } from '@/lib/types';
import { EventCard } from '@/components/EventCard';
import { EventDetailsModal } from '@/components/EventDetailsModal';
import { Logo } from '@/components/Logo';
import { UserProfileSheet } from '@/components/UserProfileSheet';
import { filterEventsAction } from './actions';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function LoadButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <LoaderCircle className="animate-spin" />
      ) : (
        <>Refresh Events</>
      )}
    </Button>
  );
}

export default function AirdropDashboard() {
  const [events, setEvents] = useState<AirdropEvent[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<AirdropEvent | null>(null);
  const [isProfileOpen, setProfileOpen] = useState(false);
  const { toast } = useToast();
  
  const [formState, formAction] = useActionState(filterEventsAction, { events: [] });

  useEffect(() => {
    // Initial load
    startTransition(() => {
        formAction(new FormData());
    });
  }, [formAction]);

  useEffect(() => {
    if (formState?.events) {
      setEvents(formState.events);
    }
    if (formState?.message && formState.message !== 'Events filtered successfully.') {
      toast({
        title: formState.error ? 'Error' : 'Info',
        description: formState.message,
        variant: formState.error ? 'destructive' : 'default',
      });
    }
  }, [formState, toast]);

  const handleViewDetails = (event: AirdropEvent) => {
    setSelectedEvent(event);
  };
  
  const refreshEvents = () => {
    startTransition(() => {
        formAction(new FormData());
    });
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>
                <Home />
                Dashboard
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Bell />
                Notifications
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => setProfileOpen(true)}>
            <Avatar className="h-8 w-8">
              <AvatarImage src="https://picsum.photos/seed/user/100/100" data-ai-hint="person avatar" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <span className="text-sm">Profile</span>
          </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <main className="min-h-svh p-4 sm:p-6 lg:p-8">
          <header className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">Airdrop Announcements</h1>
            <div className="flex items-center gap-2">
                <Button variant="outline" onClick={refreshEvents}>Refresh</Button>
                <div className="md:hidden">
                    <SidebarTrigger />
                </div>
            </div>
          </header>
          
          {formState?.error && formState.message && (
            <Alert variant="destructive" className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{formState.message}</AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>

          {events.length === 0 && !formState.error && (
             <div className="text-center py-16 text-muted-foreground">
                <p className="font-semibold">No airdrop events found</p>
                <p className="text-sm">We couldn't find any recent airdrop announcements from Binance.</p>
                <Button variant="outline" className="mt-4" onClick={refreshEvents}>
                    Try Again
                </Button>
            </div>
          )}
        </main>
      </SidebarInset>

      <EventDetailsModal
        isOpen={!!selectedEvent}
        event={selectedEvent}
        onOpenChange={(isOpen) => !isOpen && setSelectedEvent(null)}
      />
      <UserProfileSheet isOpen={isProfileOpen} onOpenChange={setProfileOpen} />
    </SidebarProvider>
  );
}
