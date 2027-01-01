'use client';

import { SessionProvider } from 'next-auth/react';
import { ThemeProvider } from 'next-themes';
import { ChatStorageCleaner } from '@/app/components/Authentication/ChatStorageCleaner';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <ChatStorageCleaner />
        {children}
      </ThemeProvider>
    </SessionProvider>
  );
}
