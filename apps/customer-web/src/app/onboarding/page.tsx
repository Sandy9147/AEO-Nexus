'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, Building2, Palette, Sparkles, Target } from 'lucide-react';
import { Card, CardContent, buttonVariants } from '@aeo-nexus/ui';
import { OnboardingShell } from '../../components/onboarding/onboarding-nav';

export default function OnboardingWelcomePage() {
  return (
    <OnboardingShell
      currentStep="welcome"
      title="Welcome to your AEO Nexus workspace"
      subtitle="Configure your business context, strategic goals, and brand voice in three quick steps so every AI studio starts aligned with your team."
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            icon: Building2,
            title: '1. Business Profile',
            desc: 'Set workspace name, industry vertical, and team size.',
          },
          {
            icon: Target,
            title: '2. Workspace Goals',
            desc: 'Prioritize AEO visibility, content production, or workflow automation.',
          },
          {
            icon: Palette,
            title: '3. Brand Identity',
            desc: 'Select editorial tone and primary accent color for studios.',
          },
        ].map((step) => {
          const Icon = step.icon;
          return (
            <Card key={step.title}>
              <CardContent className="p-5 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-nexus-light-teal text-nexus-primary flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-sm font-semibold text-nexus-text">{step.title}</h2>
                <p className="text-xs text-nexus-muted leading-relaxed">{step.desc}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-nexus-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-nexus-text">Ready to personalize?</p>
              <p className="text-xs text-nexus-muted mt-0.5">
                Takes under two minutes in preview mode and updates your workspace settings locally.
              </p>
            </div>
          </div>
          <Link
            href="/onboarding/business"
            className={buttonVariants({ variant: 'primary' })}
          >
            Start Setup <ArrowRight className="w-4 h-4" />
          </Link>
        </CardContent>
      </Card>
    </OnboardingShell>
  );
}
