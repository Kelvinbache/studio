'use client';

import React, { useState, useActionState, useEffect, startTransition } from 'react';
import { useFormStatus } from 'react-dom';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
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
import { Bell, Bot, Home, LoaderCircle, User, AlertCircle } from 'lucide-react';
import type { AirdropEvent } from '@/lib/types';
import { EventCard } from '@/components/EventCard';
import { EventDetailsModal } from '@/components/EventDetailsModal';
import { Logo } from '@/components/Logo';
import { UserProfileSheet } from '@/components/UserProfileSheet';
import { filterEventsAction } from './actions';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function FilterButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <LoaderCircle className="animate-spin" />
      ) : (
        <Bot className="mr-2 h-4 w-4" />
      )}
      Personalize Feed
    </Button>
  );
}

export default function AirdropDashboard() {
  const [events, setEvents] = useState<AirdropEvent[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<AirdropEvent | null>(null);
  const [isProfileOpen, setProfileOpen] = useState(false);
  const { toast } = useToast();
  const [initialLoad, setInitialLoad] = useState(true);

  const [formState, formAction] = useActionState(filterEventsAction, { events: [] });

  useEffect(() => {
    if (initialLoad) {
      startTransition(() => {
        // Trigger initial fetch without criteria
        const formData = new FormData();
        formData.append('criteria', '');
        formAction(formData);
        setInitialLoad(false);
      });
    }
  }, [initialLoad, formAction]);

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

  const resetEvents = () => {
    startTransition(() => {
      const formData = new FormData();
      formData.append('criteria', '');
      formAction(formData);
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
            <h1 className="text-2xl font-bold">Events Dashboard</h1>
            <div className="md:hidden">
              <SidebarTrigger />
            </div>
          </header>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot />
                AI-Powered Filter
              </CardTitle>
              <CardDescription>
                Describe your crypto profile to find the most relevant events from Binance.
                Mention your held tokens, interests (DeFi, NFTs, Gaming), or
                trading volume.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form action={formAction} className="space-y-4">
                <Textarea
                  name="criteria"
                  placeholder="e.g., 'I hold ETH and BTC, mostly interested in DeFi and infrastructure airdrops. My trading volume is high.'"
                  className="min-h-[100px]"
                />
                 {formState?.error && formState.message && (
                  <Alert variant="destructive" className="mt-2">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{formState.message}</AlertDescription>
                  </Alert>
                )}
                <FilterButton />
              </form>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>

          {events.length === 0 && (
             <div className="text-center py-16 text-muted-foreground">
                <p className="font-semibold">No events found</p>
                <p className="text-sm">Try adjusting your filter criteria or reset to see all events.</p>
                <Button variant="outline" className="mt-4" onClick={resetEvents}>
                    Reset Filters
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
