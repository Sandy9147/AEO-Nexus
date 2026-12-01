import type { Metadata } from 'next';
import './globals.css';
import { SkipToContentLink, ThemeProvider, ThemeScript, ToastProvider } from '@aeo-nexus/ui';
import { AgencyPreviewProvider } from '../context/agency-preview-context';

export const metadata: Metadata = {
  title: 'Agency Portal — AEO Nexus',
  description:
    'Multi-client partner workspace for marketing, growth, AEO, and AI automation agencies.',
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
            <AgencyPreviewProvider>{children}</AgencyPreviewProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
