import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider, ThemeScript } from '@aeo-nexus/ui';

export const metadata: Metadata = {
  title: 'Superadmin Control Center — AEO Nexus',
  description:
    'Root system observability, infrastructure management, and global operational control.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-nexus-bg text-nexus-text antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
