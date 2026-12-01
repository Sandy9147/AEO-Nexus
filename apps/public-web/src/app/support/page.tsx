import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, Card, Notification, buttonVariants } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';
import { SUPPORT_CHANNELS } from '../../fixtures/public-content';

export const metadata: Metadata = {
  title: 'Help & Support',
  description:
    'Access AEO Nexus documentation, FAQs, security architecture resources, and team contact options.',
};

export default function SupportPage() {
  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-5">
          <Badge variant="primary" size="sm">
            Help & Support
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text">
            How can we help you navigate AEO Nexus?
          </h1>
          <p className="text-base sm:text-lg text-nexus-muted leading-relaxed max-w-3xl">
            Explore self-serve documentation, review common platform questions, or send an inquiry
            to our team.
          </p>
          <Notification variant="info" title="Support Channel Status">
            Live ticketing and real-time support chat are not active during this frontend-first
            stage. Use the self-serve guides below or preview the Contact form for structured
            inquiries.
          </Notification>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SUPPORT_CHANNELS.map((channel) => (
            <Card key={channel.title} interactive className="p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <h2 className="text-lg font-semibold text-nexus-text">{channel.title}</h2>
                <p className="text-sm text-nexus-muted leading-relaxed">{channel.description}</p>
              </div>
              <div>
                <Link
                  href={channel.href}
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  {channel.actionLabel}
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </PublicPageShell>
  );
}
