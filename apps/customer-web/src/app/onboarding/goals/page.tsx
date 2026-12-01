'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Button, Card, CardContent, Notification, buttonVariants } from '@aeo-nexus/ui';
import { OnboardingShell } from '../../../components/onboarding/onboarding-nav';
import { useCustomerPreview } from '../../../context/customer-preview-context';

const GOAL_OPTIONS = [
  {
    id: 'Improve AEO & search visibility',
    title: 'Improve AEO & search visibility',
    desc: 'Structure buyer answers, comparison guides, and FAQ assets across SEO & AEO Studio.',
  },
  {
    id: 'Consolidate AI content & research workflows',
    title: 'Consolidate AI content & research workflows',
    desc: 'Bring writing, research dossiers, design, and knowledge docs into one governed workspace.',
  },
  {
    id: 'Automate recurring briefs with manager approvals',
    title: 'Automate recurring briefs with manager approvals',
    desc: 'Design approval-gated workflows and agent pipelines without losing oversight.',
  },
  {
    id: 'Manage multi-client or multi-brand workspaces',
    title: 'Manage multi-client or multi-brand workspaces',
    desc: 'Keep brand voice, assets, and permissions cleanly separated per workspace.',
  },
];

export default function OnboardingGoalsPage() {
  const router = useRouter();
  const { onboarding, updateOnboarding } = useCustomerPreview();

  const [selectedGoals, setSelectedGoals] = React.useState<string[]>(onboarding.goals);
  const [error, setError] = React.useState<string | null>(null);

  const toggleGoal = (goalId: string) => {
    setError(null);
    setSelectedGoals((prev) =>
      prev.includes(goalId) ? prev.filter((g) => g !== goalId) : [...prev, goalId],
    );
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedGoals.length === 0) {
      setError('Select at least one workspace goal to personalize your preview.');
      return;
    }
    const nextSteps = Array.from(new Set([...onboarding.completedSteps, 'goals']));
    updateOnboarding({
      goals: selectedGoals,
      completedSteps: nextSteps,
    });
    router.push('/onboarding/brand');
  };

  return (
    <OnboardingShell
      currentStep="goals"
      title="What are your top priorities?"
      subtitle="Select one or more goals to highlight recommended studios and workflow blueprints."
    >
      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleContinue} className="space-y-4">
            {error && (
              <Notification variant="danger" title="Select at least one goal">
                {error}
              </Notification>
            )}

            <fieldset className="space-y-3">
              <legend className="text-sm font-medium text-nexus-text mb-2">
                Primary Workspace Objectives
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {GOAL_OPTIONS.map((goal) => {
                  const selected = selectedGoals.includes(goal.id);
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      role="checkbox"
                      aria-checked={selected}
                      onClick={() => toggleGoal(goal.id)}
                      className={`text-left rounded-xl border p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                        selected
                          ? 'border-nexus-primary bg-nexus-light-teal'
                          : 'border-nexus-border bg-nexus-surface hover:bg-nexus-surface-hover'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold text-nexus-text">{goal.title}</span>
                        <span
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                            selected
                              ? 'bg-nexus-primary border-nexus-primary text-white'
                              : 'border-nexus-border-strong bg-nexus-surface'
                          }`}
                          aria-hidden="true"
                        >
                          {selected && <Check className="w-3.5 h-3.5" />}
                        </span>
                      </div>
                      <p className="text-xs text-nexus-muted mt-1.5 leading-relaxed">{goal.desc}</p>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="flex items-center justify-between pt-4 border-t border-nexus-border">
              <Link
                href="/onboarding/business"
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </Link>
              <Button type="submit" variant="primary">
                Save &amp; Continue <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </OnboardingShell>
  );
}
