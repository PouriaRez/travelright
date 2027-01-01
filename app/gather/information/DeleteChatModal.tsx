'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Trash2 } from 'lucide-react';

type DeleteChatModalProps = {
  open: boolean;
  chatName: string;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
};

export function DeleteChatModal({
  open,
  chatName,
  onOpenChange,
  onConfirm,
}: DeleteChatModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Delete this chat?</DialogTitle>
          <DialogDescription>
            {chatName
              ? `"${chatName}" and its chat history will forever be gone.`
              : 'This chat history will forever be gone.'}
          </DialogDescription>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          You cannot undo this action.
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="ghost"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            className="gap-2"
            onClick={onConfirm}
          >
            <Trash2 className="size-4" aria-hidden />
            Delete chat
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
