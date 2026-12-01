import type { Metadata } from 'next';
import './globals.css';
import { SkipToContentLink, ThemeProvider, ThemeScript, ToastProvider } from '@aeo-nexus/ui';
import { CustomerPreviewProvider } from '../context/customer-preview-context';

export const metadata: Metadata = {
  title: {
    default: 'Customer Workspace — AEO Nexus',
    template: '%s | AEO Nexus Workspace',
  },
  description:
    'AEO Nexus Customer Portal: manage workspaces, projects, 28 AI studios, assets, knowledge base, workflows, and team settings.',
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
            <CustomerPreviewProvider>
              <SkipToContentLink targetId="main-content" />
              {children}
            </CustomerPreviewProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
