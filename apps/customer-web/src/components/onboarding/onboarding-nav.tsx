'use client';

import * as React from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { Badge, BrandLogo, Notification, ThemeToggle, buttonVariants } from '@aeo-nexus/ui';

export type OnboardingStepKey = 'welcome' | 'business' | 'goals' | 'brand' | 'complete';

const STEPS: Array<{ key: OnboardingStepKey; label: string; href: string }> = [
  { key: 'welcome', label: 'Overview', href: '/onboarding' },
  { key: 'business', label: 'Business Profile', href: '/onboarding/business' },
  { key: 'goals', label: 'Workspace Goals', href: '/onboarding/goals' },
  { key: 'brand', label: 'Brand Identity', href: '/onboarding/brand' },
  { key: 'complete', label: 'Ready', href: '/onboarding/complete' },
];

export interface OnboardingShellProps {
  currentStep: OnboardingStepKey;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function OnboardingShell({
  currentStep,
  title,
  subtitle,
  children,
}: OnboardingShellProps) {
  const activeIdx = STEPS.findIndex((s) => s.key === currentStep);

  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-text">
      <header className="h-16 border-b border-nexus-border bg-nexus-surface/95">
        <div className="max-w-4xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-3">
          <Link
            href="/dashboard"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary"
          >
            <BrandLogo subtitle="Workspace Onboarding" size="sm" />
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/dashboard" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Skip to Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6 outline-none"
      >
        {/* Stepper */}
        <nav aria-label="Onboarding steps">
          <ol className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {STEPS.map((step, idx) => {
              const isCompleted = idx < activeIdx;
              const isCurrent = idx === activeIdx;
              return (
                <li key={step.key}>
                  <Link
                    href={step.href}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                      isCurrent
                        ? 'border-nexus-primary bg-nexus-light-teal text-nexus-primary'
                        : isCompleted
                          ? 'border-nexus-border bg-nexus-surface text-nexus-text hover:bg-nexus-surface-hover'
                          : 'border-nexus-border bg-nexus-bg text-nexus-muted hover:bg-nexus-surface'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0 ${
                        isCurrent
                          ? 'bg-nexus-primary text-white'
                          : isCompleted
                            ? 'bg-nexus-success text-white'
                            : 'bg-nexus-border text-nexus-muted'
                      }`}
                    >
                      {isCompleted ? <Check className="w-3 h-3" aria-hidden="true" /> : idx + 1}
                    </span>
                    <span className="truncate">{step.label}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="space-y-2">
          <Badge variant="primary" size="sm">
            Step {activeIdx + 1} of {STEPS.length} • Frontend Preview
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-nexus-text">{title}</h1>
          <p className="text-sm text-nexus-muted leading-relaxed">{subtitle}</p>
        </div>

        <Notification variant="info" title="Local Onboarding Preview">
          Selections update your local preview workspace state immediately. Production persistence
          will connect to <code className="font-mono text-xs">PATCH /workspaces/:id/onboarding</code>.
        </Notification>

        {children}
      </main>
    </div>
  );
}
