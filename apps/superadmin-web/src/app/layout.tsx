import type { Metadata } from 'next';
import './globals.css';
import {
  SkipToContentLink,
  ThemeProvider,
  ThemeScript,
  ToastProvider,
} from '@aeo-nexus/ui';
import { SuperAdminPreviewProvider } from '../context/superadmin-preview-context';

export const metadata: Metadata = {
  title: 'Superadmin Control Center — AEO Nexus',
  description:
    'Highest-level platform governance, global tenant & agency oversight, 28-studio rollout, security visibility, and illustrative system operations for AEO Nexus.',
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
        <ThemeProvider>
          <ToastProvider>
            <SuperAdminPreviewProvider>
              <SkipToContentLink targetId="main-content" />
              {children}
            </SuperAdminPreviewProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
