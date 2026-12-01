'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  Bot,
  Compass,
  Globe,
  Info,
  LayoutDashboard,
  ShieldCheck,
  Target,
} from 'lucide-react';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Notification,
  buttonVariants,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../layout/customer-shell';

export type LegacyModuleFamily = 'agent' | 'discover' | 'plan' | 'build';

interface LegacyModuleConfig {
  title: string;
  badgeLabel: string;
  summary: string;
  deferredScope: string;
  deferredEndpoints: string[];
  preservedRoutes: string[];
  icon: React.ComponentType<{ className?: string }>;
  primaryLink: { label: string; href: string; description: string };
  secondaryLink: { label: string; href: string; description: string };
}

const LEGACY_FAMILY_CONFIG: Record<LegacyModuleFamily, LegacyModuleConfig> = {
  agent: {
    title: 'Legacy AI Agent Module',
    badgeLabel: 'Preserved • Integration Deferred',
    summary:
      'The earlier standalone /agent/* routes are preserved in the repository, while live agent execution, conversation persistence, and approval APIs remain disabled during frontend-only development.',
    deferredScope:
      'Backend-dependent agent sessions, approval mutations, and workspace AI configuration calls are intentionally prevented from running on this route.',
    deferredEndpoints: [
      'GET/POST /workspaces/:id/ai/conversations',
      'GET/POST /workspaces/:id/ai/approvals',
      'GET/PATCH /workspaces/:id/ai/config',
    ],
    preservedRoutes: [
      '/agent',
      '/agent/conversations',
      '/agent/conversations/[conversationId]',
      '/agent/runs',
      '/agent/runs/[runId]',
      '/agent/settings',
    ],
    icon: Bot,
    primaryLink: {
      label: 'Open Autonomous Agents Studio',
      href: '/studios/ai-agents',
      description: 'Explore the canonical frontend preview for autonomous agent operations.',
    },
    secondaryLink: {
      label: 'Open Workflows Builder',
      href: '/workflows',
      description: 'Design approval-gated automation blueprints with local preview validation.',
    },
  },
  discover: {
    title: 'Legacy Discover & Research Module',
    badgeLabel: 'Preserved • Integration Deferred',
    summary:
      'The earlier /discover/* research pages remain preserved intact, while live competitor crawling, AEO audits, and backend research persistence are deferred until backend integration resumes.',
    deferredScope:
      'Automatic mount requests, stale-token lookups, and legacy research form submissions are disabled so this route cannot issue backend network traffic.',
    deferredEndpoints: [
      'GET /workspaces/:id/discover/overview',
      'GET/POST /workspaces/:id/discover/research',
      'GET/POST /workspaces/:id/discover/competitors & audience',
    ],
    preservedRoutes: [
      '/discover',
      '/discover/aeo-research',
      '/discover/audience',
      '/discover/competitors',
      '/discover/market-trends',
      '/discover/opportunities',
      '/discover/reports',
      '/discover/research',
      '/discover/research/new',
      '/discover/research/[researchId]',
    ],
    icon: Compass,
    primaryLink: {
      label: 'Open SEO & AEO Intelligence Studio',
      href: '/studios/seo-aeo',
      description: 'Inspect buyer-question intelligence and structured AEO previews.',
    },
    secondaryLink: {
      label: 'Open AI Research Studio',
      href: '/studios/ai-research',
      description: 'Review dossier synthesis and structured market research templates.',
    },
  },
  plan: {
    title: 'Legacy Strategic Planning Module',
    badgeLabel: 'Preserved • Integration Deferred',
    summary:
      'The earlier /plan/* strategy, roadmap, and milestone pages are preserved in source control, while backend strategy generation and approval endpoints are deferred during frontend-only development.',
    deferredScope:
      'All legacy backend fetch hooks and form mutation handlers are prevented from mounting or executing on this route.',
    deferredEndpoints: [
      'GET /workspaces/:id/plan/overview',
      'GET/POST /workspaces/:id/plan/strategies',
      'GET/POST /workspaces/:id/plan/goals, milestones & reviews',
    ],
    preservedRoutes: [
      '/plan',
      '/plan/goals',
      '/plan/milestones',
      '/plan/priorities',
      '/plan/reports',
      '/plan/reviews',
      '/plan/roadmaps',
      '/plan/strategies',
      '/plan/strategies/new',
      '/plan/strategies/[planId]',
    ],
    icon: Target,
    primaryLink: {
      label: 'Open Projects Workspace',
      href: '/projects',
      description: 'Manage projects, milestones, and interactive task boards in local preview.',
    },
    secondaryLink: {
      label: 'Open Business OS Studio',
      href: '/studios/business-os',
      description: 'Explore operational planning, governance, and workspace workflows.',
    },
  },
  build: {
    title: 'Legacy Website Builder Module',
    badgeLabel: 'Preserved • Integration Deferred',
    summary:
      'The earlier /build/* website editor and publishing pages are preserved intact, while live site generation, domain publishing, and backend storage endpoints remain deferred during frontend-only development.',
    deferredScope:
      'Legacy website API reads, save mutations, and publishing handlers are prevented from mounting or firing backend requests.',
    deferredEndpoints: [
      'GET /workspaces/:id/build/overview',
      'GET/POST/PATCH /workspaces/:id/build/websites',
      'POST /workspaces/:id/build/websites/:websiteId/publish',
    ],
    preservedRoutes: [
      '/build',
      '/build/websites',
      '/build/websites/new',
      '/build/websites/[websiteId]',
      '/build/websites/[websiteId]/assets',
      '/build/websites/[websiteId]/design',
      '/build/websites/[websiteId]/editor',
      '/build/websites/[websiteId]/pages',
      '/build/websites/[websiteId]/preview',
      '/build/websites/[websiteId]/settings',
    ],
    icon: Globe,
    primaryLink: {
      label: 'Open AI Website Studio',
      href: '/studios/ai-website',
      description: 'Explore the canonical frontend preview for website generation and design.',
    },
    secondaryLink: {
      label: 'Open Projects Workspace',
      href: '/projects',
      description: 'Coordinate website launch tasks, briefs, and design assets locally.',
    },
  },
};

export interface DeferredLegacyModuleViewProps {
  family: LegacyModuleFamily;
}

export function DeferredLegacyModuleView({ family }: DeferredLegacyModuleViewProps) {
  const pathname = usePathname();
  const config = LEGACY_FAMILY_CONFIG[family];
  const Icon = config.icon;

  return (
    <CustomerShell
      breadcrumbs={[
        { label: 'Preserved Legacy Module' },
        { label: config.title },
      ]}
    >
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardContent className="p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-2xl bg-nexus-light-teal text-nexus-primary flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="warning" size="sm">
                      {config.badgeLabel}
                    </Badge>
                    <Badge variant="outline" size="sm">
                      Frontend-Only Mode
                    </Badge>
                  </div>
                  <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
                    {config.title}
                  </h1>
                  <p className="text-xs font-mono text-nexus-muted">
                    Requested legacy path: {pathname || `/${family}`}
                  </p>
                </div>
              </div>

              <Link
                href="/dashboard"
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                <LayoutDashboard className="w-4 h-4" /> Back to Dashboard
              </Link>
            </div>

            <p className="text-sm text-nexus-text-secondary leading-relaxed">{config.summary}</p>

            <Notification variant="info" title="No Backend Requests Active on This Route">
              {config.deferredScope} Stale browser tokens (
              <code className="font-mono text-xs">aeo_access_token</code>,{' '}
              <code className="font-mono text-xs">aeo_active_workspace_id</code>) do not activate
              legacy API calls here. Live backend integration will resume only after the frontend
              program is approved.
            </Notification>
          </CardContent>
        </Card>

        {/* Current Frontend-Only Equivalents */}
        <section aria-labelledby="legacy-equivalents-heading" className="space-y-3">
          <h2 id="legacy-equivalents-heading" className="text-base font-semibold text-nexus-text">
            Continue in Current Frontend-Only Workspaces
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[config.primaryLink, config.secondaryLink].map((item, idx) => (
              <Card key={item.href} className="flex flex-col justify-between">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{item.label}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-2">
                  <Link
                    href={item.href}
                    className={buttonVariants({
                      variant: idx === 0 ? 'primary' : 'outline',
                      size: 'sm',
                    })}
                  >
                    Open {item.href} <ArrowRight className="w-4 h-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Preserved Scope & Deferred Backend Dependencies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-nexus-primary" aria-hidden="true" />
                <CardTitle className="text-sm">Preserved Legacy Routes ({config.preservedRoutes.length})</CardTitle>
              </div>
              <CardDescription className="text-xs">
                Source files remain intact in the repository without executing backend hooks.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1 text-xs font-mono text-nexus-muted">
                {config.preservedRoutes.map((route) => (
                  <li key={route} className="truncate">
                    • {route}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-nexus-accent" aria-hidden="true" />
                <CardTitle className="text-sm">Deferred Backend Dependencies</CardTitle>
              </div>
              <CardDescription className="text-xs">
                Recorded for future API integration — not operational in Stage F3.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1.5 text-xs font-mono text-nexus-muted">
                {config.deferredEndpoints.map((ep) => (
                  <li key={ep}>• {ep}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </CustomerShell>
  );
}
