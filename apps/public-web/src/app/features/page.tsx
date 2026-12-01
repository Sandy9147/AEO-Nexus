import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, Card, buttonVariants } from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';
import { CtaBand } from '../../components/marketing/cta-band';

export const metadata: Metadata = {
  title: 'Features',
  description:
    'Explore AEO Nexus features across AI studios, business workflows, autonomous agents, projects, knowledge bases, and productivity tools.',
};

const FEATURE_GROUPS = [
  {
    badge: '28 Studios',
    title: 'Purpose-Built AI Studios',
    description:
      'Dedicated interfaces across Creation, Intelligence & Research, Operations & Business OS, Agents & Automation, and Developer & Integration.',
    points: [
      'Canonical 28-studio catalog built on eight reusable workspace templates',
      'Explicit MVP Preview vs Roadmap wave transparency on every studio',
      'Shared command palette and pillar-based discovery',
    ],
    href: '/studios',
    cta: 'Browse 28 Studios',
  },
  {
    badge: 'Operations',
    title: 'Projects, Tasks & Knowledge Base',
    description:
      'Connect strategic deliverables to concrete execution boards, asset folders, and versioned internal documentation.',
    points: [
      'Workspace-scoped projects, task columns, and threaded comments',
      'Structured asset folders and metadata tracking',
      'Versioned knowledge documents informing workspace workflows',
    ],
    href: '/solutions/business-automation',
    cta: 'Explore Business Automation',
  },
  {
    badge: 'Governance',
    title: 'Scoped AI Agents & Approvals',
    description:
      'Keep humans in control with structured agent conversations, execution traces, and explicit approval review queues.',
    points: [
      'Workspace-level AI directives and configurable usage budgets',
      'Visible tool-call execution steps and trace logs',
      'Manager-level approval review for sensitive workspace actions',
    ],
    href: '/solutions/ai-agents',
    cta: 'Explore AI Agents',
  },
  {
    badge: 'Automation',
    title: 'Structured AI Workflows',
    description:
      'Design repeatable multi-step trigger, AI processing, branching, and notification sequences.',
    points: [
      'Clear node-graph architecture for triggers, prompts, and routing',
      'Queue-backed asynchronous worker architecture (planned backend rollout)',
      'Integration & API studio blueprint for scoped keys and webhooks',
    ],
    href: '/solutions/ai-workflows',
    cta: 'Explore AI Workflows',
  },
  {
    badge: 'Discovery',
    title: 'Research, SEO & AEO Intelligence',
    description:
      'Move from fragmented search spreadsheets to structured research dossiers and Answer Engine Optimization workflows.',
    points: [
      'Organized findings, competitor profiles, audience ICPs, and source citations',
      'Dedicated AEO question mapping for conversational discovery readiness',
      'Direct path from research dossiers to strategic plans and content',
    ],
    href: '/solutions/seo-and-aeo',
    cta: 'Explore SEO & AEO',
  },
  {
    badge: 'Marketing',
    title: 'Content, Campaigns & Website Builder',
    description:
      'Produce brand-consistent writing, multi-channel campaign drafts, and modular web pages from one brand kit.',
    points: [
      'Shared workspace brand colors, voice settings, and messaging profiles',
      'Modular multi-section website workspace with responsive viewport previews',
      'Planned creative visual, audio, video, and social calendar studios',
    ],
    href: '/solutions/content-and-marketing',
    cta: 'Explore Content & Marketing',
  },
];

export default function FeaturesPage() {
  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-5">
          <Badge variant="primary" size="sm">
            Platform Capabilities
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text max-w-4xl">
            Everything structured around your workspace context.
          </h1>
          <p className="text-base sm:text-lg text-nexus-muted leading-relaxed max-w-3xl">
            Review the core features designed into AEO Nexus—covering AI studios, workflows, agents,
            projects, knowledge management, and marketing capabilities.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURE_GROUPS.map((group) => (
            <Card key={group.title} interactive className="p-6 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <Badge variant="secondary" size="sm">
                  {group.badge}
                </Badge>
                <h2 className="text-xl font-semibold text-nexus-text">{group.title}</h2>
                <p className="text-sm text-nexus-muted leading-relaxed">{group.description}</p>
                <ul className="space-y-2 pt-2 text-xs sm:text-sm text-nexus-text">
                  {group.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="text-nexus-success font-bold" aria-hidden="true">
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Link
                  href={group.href}
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  {group.cta}
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <CtaBand
        badge="Compare"
        title="See why teams consolidate onto one workspace OS"
        description="Compare fragmented single-purpose AI tools against the unified AEO Nexus architecture."
        primaryLabel="Why AEO Nexus"
        primaryHref="/why-aeo-nexus"
        secondaryLabel="View Pricing Status"
        secondaryHref="/pricing"
      />
    </PublicPageShell>
  );
}
