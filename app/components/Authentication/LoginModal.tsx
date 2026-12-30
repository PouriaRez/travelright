'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { LogIn } from 'lucide-react';
import { signIn } from 'next-auth/react';

type LoginModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
};

export function LoginModal({
  open,
  onOpenChange,
  title = 'Sign in to keep planning',
  description = "You've used your free preview. Sign in with Google to send more messages, start new chats, and save your trip ideas.",
}: LoginModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          Your current chat stays here after you sign in.
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="ghost"
            className="rounded-3xl"
            onClick={() => onOpenChange(false)}
          >
            Not now
          </Button>
          <Button
            type="button"
            className="gap-2 rounded-3xl"
            onClick={() => signIn('google')}
          >
            <LogIn className="size-4" aria-hidden />
            Sign in with Google
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}