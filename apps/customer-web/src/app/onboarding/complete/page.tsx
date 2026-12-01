'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, LayoutDashboard, Sparkles } from 'lucide-react';
import { Badge, Card, CardContent, buttonVariants } from '@aeo-nexus/ui';
import { OnboardingShell } from '../../../components/onboarding/onboarding-nav';
import { useCustomerPreview } from '../../../context/customer-preview-context';

export default function OnboardingCompletePage() {
  const { onboarding } = useCustomerPreview();

  return (
    <OnboardingShell
      currentStep="complete"
      title="Your preview workspace is ready"
      subtitle="Your onboarding preferences have been applied to the active local preview workspace."
    >
      <Card>
        <CardContent className="p-6 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-nexus-light-teal text-nexus-primary flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-nexus-text">
                {onboarding.businessName}
              </h2>
              <p className="text-xs text-nexus-muted">
                {onboarding.industry} • {onboarding.teamSize}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-nexus-border text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-nexus-muted mb-1.5">
                Selected Goals
              </p>
              <ul className="space-y-1 text-xs text-nexus-text-secondary">
                {onboarding.goals.map((g) => (
                  <li key={g}>• {g}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-nexus-muted">
                Brand Identity
              </p>
              <p className="text-xs text-nexus-text-secondary">{onboarding.brandVoice}</p>
              <div className="flex items-center gap-2">
                <span
                  className="w-4 h-4 rounded border border-black/10"
                  style={{ backgroundColor: onboarding.primaryColor }}
                  aria-hidden="true"
                />
                <Badge variant="outline" size="sm">
                  {onboarding.primaryColor}
                </Badge>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-nexus-border">
            <Link
              href="/dashboard"
              className={buttonVariants({ variant: 'primary', className: 'w-full sm:w-auto' })}
            >
              <LayoutDashboard className="w-4 h-4" /> Go to Dashboard
            </Link>
            <Link
              href="/studios"
              className={buttonVariants({ variant: 'outline', className: 'w-full sm:w-auto' })}
            >
              <Sparkles className="w-4 h-4" /> Explore 28 AI Studios <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </CardContent>
      </Card>
    </OnboardingShell>
  );
}
