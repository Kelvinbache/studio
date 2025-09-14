'use client';

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from './ui/separator';

interface UserProfileSheetProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function UserProfileSheet({
  isOpen,
  onOpenChange,
}: UserProfileSheetProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>User Profile</SheetTitle>
          <SheetDescription>
            Manage your notification preferences and settings.
          </SheetDescription>
        </SheetHeader>
        <div className="py-8 space-y-8">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src="https://picsum.photos/seed/user/100/100" data-ai-hint="person avatar" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">Crypto Enthusiast</p>
              <p className="text-sm text-muted-foreground">user@example.com</p>
            </div>
          </div>
          
          <Separator />

          <div className="space-y-4">
            <h3 className="font-medium">Notification Settings</h3>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="push-notifications" className="text-base">
                  Push Notifications
                </Label>
                <p className="text-sm text-muted-foreground">
                  Receive alerts directly on your device.
                </p>
              </div>
              <Switch id="push-notifications" />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="email-notifications" className="text-base">
                  Email Notifications
                </Label>
                <p className="text-sm text-muted-foreground">
                  Get a summary of events in your inbox.
                </p>
              </div>
              <Switch id="email-notifications" defaultChecked />
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
