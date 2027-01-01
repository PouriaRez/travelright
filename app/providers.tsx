'use client';

import { SessionProvider } from 'next-auth/react';
import { ChatStorageCleaner } from '@/app/components/Authentication/ChatStorageCleaner';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ChatStorageCleaner />
      {children}
    </SessionProvider>
  );
}