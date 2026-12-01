import type { Metadata } from 'next';
import './globals.css';
import { SkipToContentLink, ThemeProvider, ThemeScript, ToastProvider } from '@aeo-nexus/ui';
import { AdminPreviewProvider } from '../context/admin-preview-context';

export const metadata: Metadata = {
  title: 'Admin Portal — AEO Nexus',
  description:
    'Platform administration console for managing customers, agencies, studios, subscriptions, support, and governance.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-nexus-bg text-nexus-text antialiased">
        <SkipToContentLink />
        <ThemeProvider>
          <ToastProvider>
            <AdminPreviewProvider>{children}</AdminPreviewProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
