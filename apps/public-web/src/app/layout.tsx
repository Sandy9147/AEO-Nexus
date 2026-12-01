import type { Metadata } from 'next';
import './globals.css';
import { SkipToContentLink, ThemeProvider, ThemeScript, ToastProvider } from '@aeo-nexus/ui';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'AEO Nexus — Unified AI Business Operating System',
    template: '%s | AEO Nexus',
  },
  description:
    'Explore AEO Nexus: a unified AI platform architecture combining 28 purpose-built AI studios, business workflows, autonomous agents, knowledge workspaces, and Answer Engine Optimization.',
  openGraph: {
    type: 'website',
    siteName: 'AEO Nexus',
    title: 'AEO Nexus — Unified AI Business Operating System',
    description:
      'Unify 28 AI studios, business workflows, autonomous agents, projects, knowledge, and Answer Engine Optimization in one operating system.',
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AEO Nexus — Unified AI Business Operating System',
    description:
      'Unified AI studios, business workflows, autonomous agents, projects, knowledge, and AEO intelligence.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-nexus-bg text-nexus-text antialiased">
        <ThemeProvider>
          <ToastProvider>
            <SkipToContentLink targetId="main-content" />
            {children}
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
