'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Button, Card, CardContent, RadioGroup, buttonVariants } from '@aeo-nexus/ui';
import { OnboardingShell } from '../../../components/onboarding/onboarding-nav';
import { useCustomerPreview } from '../../../context/customer-preview-context';

const VOICE_OPTIONS = [
  {
    value: 'Executive, clear, evidence-backed',
    label: 'Executive & Evidence-Backed',
    description: 'Concise, analytical, and structured for B2B decision makers.',
  },
  {
    value: 'Approachable, practical, product-led',
    label: 'Approachable & Product-Led',
    description: 'Warm, helpful, and focused on practical day-to-day guidance.',
  },
  {
    value: 'Technical, precise, specification-first',
    label: 'Technical & Specification-First',
    description: 'Exact terminology, architecture depth, and zero marketing fluff.',
  },
  {
    value: 'Editorial, narrative, insight-driven',
    label: 'Editorial & Insight-Driven',
    description: 'Thought-leadership tone designed for reports and long-form guides.',
  },
];

const BRAND_SWATCHES = [
  { hex: '#087F75', label: 'AEO Nexus Teal (Default)' },
  { hex: '#16865D', label: 'Emerald Growth' },
  { hex: '#3B82F6', label: 'Enterprise Blue' },
  { hex: '#17212B', label: 'Deep Charcoal' },
];

export default function OnboardingBrandPage() {
  const router = useRouter();
  const { onboarding, updateOnboarding, updateActiveWorkspace } = useCustomerPreview();

  const [brandVoice, setBrandVoice] = React.useState(onboarding.brandVoice);
  const [primaryColor, setPrimaryColor] = React.useState(onboarding.primaryColor || '#087F75');

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    const nextSteps = Array.from(new Set([...onboarding.completedSteps, 'brand', 'complete']));
    updateOnboarding({
      brandVoice,
      primaryColor,
      completedSteps: nextSteps,
    });
    updateActiveWorkspace({
      brandVoice,
      brandPrimaryHex: primaryColor,
    });
    router.push('/onboarding/complete');
  };

  return (
    <OnboardingShell
      currentStep="brand"
      title="Define your brand voice & identity"
      subtitle="Studios reference these defaults when drafting copy, documents, and presentations."
    >
      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleFinish} className="space-y-6">
            <RadioGroup
              name="brand-voice"
              label="Preferred Editorial Voice"
              variant="cards"
              value={brandVoice}
              onValueChange={setBrandVoice}
              options={VOICE_OPTIONS}
            />

            <fieldset className="space-y-2.5">
              <legend className="text-sm font-medium text-nexus-text">
                Brand Reference Color
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BRAND_SWATCHES.map((swatch) => {
                  const selected = primaryColor === swatch.hex;
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setPrimaryColor(swatch.hex)}
                      className={`flex items-center justify-between gap-3 rounded-xl border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                        selected
                          ? 'border-nexus-primary bg-nexus-light-teal'
                          : 'border-nexus-border bg-nexus-surface hover:bg-nexus-surface-hover'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="w-7 h-7 rounded-lg border border-black/10 shrink-0"
                          style={{ backgroundColor: swatch.hex }}
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-xs font-semibold text-nexus-text">{swatch.label}</p>
                          <p className="text-[11px] font-mono text-nexus-muted">{swatch.hex}</p>
                        </div>
                      </div>
                      {selected && (
                        <Check className="w-4 h-4 text-nexus-primary shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="flex items-center justify-between pt-4 border-t border-nexus-border">
              <Link
                href="/onboarding/goals"
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </Link>
              <Button type="submit" variant="primary">
                Complete Setup Preview <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </OnboardingShell>
  );
}
