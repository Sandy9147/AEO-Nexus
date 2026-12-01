'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button, Card, CardContent, Input, Notification, Select, buttonVariants } from '@aeo-nexus/ui';
import { OnboardingShell } from '../../../components/onboarding/onboarding-nav';
import { useCustomerPreview } from '../../../context/customer-preview-context';

const INDUSTRIES = [
  { value: 'B2B SaaS', label: 'B2B SaaS & Software' },
  { value: 'Digital Agency', label: 'Digital Marketing / SEO Agency' },
  { value: 'E-Commerce', label: 'E-Commerce & Retail' },
  { value: 'Financial & Professional Services', label: 'Financial & Professional Services' },
  { value: 'Education & Research', label: 'Education & Research' },
  { value: 'Other', label: 'Other' },
];

const TEAM_SIZES = [
  { value: 'Solo Founder', label: 'Solo Founder / Consultant' },
  { value: '2–10 team members', label: '2–10 team members' },
  { value: '11–50 team members', label: '11–50 team members' },
  { value: '51–200 team members', label: '51–200 team members' },
  { value: '200+ Enterprise', label: '200+ Enterprise' },
];

export default function OnboardingBusinessPage() {
  const router = useRouter();
  const { onboarding, updateOnboarding, updateActiveWorkspace } = useCustomerPreview();

  const [businessName, setBusinessName] = React.useState(onboarding.businessName);
  const [industry, setIndustry] = React.useState(onboarding.industry);
  const [teamSize, setTeamSize] = React.useState(onboarding.teamSize);
  const [error, setError] = React.useState<string | null>(null);

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim()) {
      setError('Please enter your business or workspace name.');
      return;
    }
    setError(null);
    const nextSteps = Array.from(new Set([...onboarding.completedSteps, 'business']));
    updateOnboarding({
      businessName: businessName.trim(),
      industry,
      teamSize,
      completedSteps: nextSteps,
    });
    updateActiveWorkspace({
      name: businessName.trim(),
      industry,
    });
    router.push('/onboarding/goals');
  };

  return (
    <OnboardingShell
      currentStep="business"
      title="Tell us about your organization"
      subtitle="This context helps tailor studio defaults, project templates, and governance roles."
    >
      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleContinue} className="space-y-4" noValidate>
            {error && (
              <Notification variant="danger" title="Validation error">
                {error}
              </Notification>
            )}

            <Input
              label="Workspace / Business Name"
              value={businessName}
              onChange={(e) => {
                setBusinessName(e.target.value);
                if (error) setError(null);
              }}
              placeholder="e.g., Acme Growth Studio"
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Primary Industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                options={INDUSTRIES}
              />
              <Select
                label="Team Size"
                value={teamSize}
                onChange={(e) => setTeamSize(e.target.value)}
                options={TEAM_SIZES}
              />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-nexus-border">
              <Link
                href="/onboarding"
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
