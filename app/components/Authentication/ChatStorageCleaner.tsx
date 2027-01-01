'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { clearLocalChatStorage } from '@/lib/chat-storage';

export function ChatStorageCleaner() {
  const { status } = useSession();

  useEffect(() => {
    if (status === 'unauthenticated') {
      clearLocalChatStorage();
    }
  }, [status]);

  return null;
}
