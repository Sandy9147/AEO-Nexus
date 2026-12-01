'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  Button,
  Card,
  Input,
  Notification,
  Select,
  Textarea,
  buttonVariants,
} from '@aeo-nexus/ui';
import { PublicPageShell } from '../../components/marketing/page-shell';

interface ContactErrors {
  name?: string;
  email?: string;
  message?: string;
}

const TOPIC_OPTIONS = [
  { value: 'platform-demo', label: 'Platform Architecture & Early Access' },
  { value: 'agency-partner', label: 'Agency Partner Program' },
  { value: 'enterprise-scope', label: 'Enterprise & Custom Workspaces' },
  { value: 'security-review', label: 'Security & Architecture Inquiry' },
  { value: 'general-support', label: 'General Question or Feedback' },
];

export default function ContactPage() {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [company, setCompany] = React.useState('');
  const [topic, setTopic] = React.useState('platform-demo');
  const [message, setMessage] = React.useState('');
  const [errors, setErrors] = React.useState<ContactErrors>({});
  const [submittedRecord, setSubmittedRecord] = React.useState<{
    name: string;
    email: string;
    topicLabel: string;
  } | null>(null);

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid work email address.';
    }
    if (message.trim().length < 12) {
      next.message = 'Please include a brief description of your inquiry (at least 12 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const topicLabel =
      TOPIC_OPTIONS.find((opt) => opt.value === topic)?.label ?? 'General Inquiry';
    setSubmittedRecord({
      name: name.trim(),
      email: email.trim(),
      topicLabel,
    });
  };

  const resetForm = () => {
    setSubmittedRecord(null);
    setName('');
    setEmail('');
    setCompany('');
    setTopic('platform-demo');
    setMessage('');
    setErrors({});
  };

  return (
    <PublicPageShell>
      <section className="border-b border-nexus-border bg-nexus-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-4">
          <Badge variant="primary" size="sm">
            Contact AEO Nexus
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nexus-text">
            Get in touch with our team
          </h1>
          <p className="text-base text-nexus-muted leading-relaxed max-w-2xl">
            Ask about platform architecture, upcoming agency workspaces, custom enterprise
            deployments, or security documentation.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-8 space-y-4">
            <Notification variant="info" title="Frontend Preview Notice">
              This form validates and confirms your inquiry locally in your browser. A dedicated
              backend inquiry endpoint (<code className="font-mono text-xs">POST /public/contact</code>)
              is tracked in our post-frontend backend integration checklist.
            </Notification>

            <Card className="p-6 sm:p-8">
              {submittedRecord ? (
                <div role="status" className="py-6 space-y-4 text-center max-w-md mx-auto">
                  <Badge variant="success" dot>
                    Local Preview Confirmation
                  </Badge>
                  <h2 className="text-xl font-bold text-nexus-text">
                    Inquiry validated locally
                  </h2>
                  <p className="text-sm text-nexus-muted leading-relaxed">
                    Thank you, <span className="font-semibold text-nexus-text">{submittedRecord.name}</span>.
                    Your <span className="font-semibold text-nexus-text">{submittedRecord.topicLabel}</span>{' '}
                    message for <span className="font-semibold text-nexus-text">{submittedRecord.email}</span>{' '}
                    passed client-side validation. No external email or CRM record was transmitted
                    during this frontend-only stage.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <Button type="button" variant="outline" size="sm" onClick={resetForm}>
                      Submit Another Inquiry
                    </Button>
                    <Link
                      href="/studios"
                      className={buttonVariants({ variant: 'primary', size: 'sm' })}
                    >
                      Explore 28 Studios
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Full Name"
                      required
                      autoComplete="name"
                      placeholder="Alex Morgan"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      error={errors.name}
                    />
                    <Input
                      label="Work Email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="alex@company.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      error={errors.email}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Company or Organization"
                      autoComplete="organization"
                      placeholder="Optional"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                    <Select
                      label="Inquiry Topic"
                      options={TOPIC_OPTIONS}
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                    />
                  </div>

                  <Textarea
                    label="How can we help?"
                    required
                    rows={5}
                    maxLength={1000}
                    showCount
                    placeholder="Share your goals, team size, or specific questions about AEO Nexus..."
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    error={errors.message}
                  />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                    <p className="text-xs text-nexus-muted">
                      Review our draft{' '}
                      <Link href="/legal/privacy" className="text-nexus-primary hover:underline">
                        Privacy Policy
                      </Link>{' '}
                      and{' '}
                      <Link href="/security" className="text-nexus-primary hover:underline">
                        Security Overview
                      </Link>
                      .
                    </p>
                    <Button type="submit" variant="primary" size="md">
                      Validate & Preview Submission
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          </div>

          {/* Self-Serve Resources Sidebar */}
          <div className="lg:col-span-4 space-y-4">
            <Card className="p-5 space-y-3">
              <h2 className="text-base font-semibold text-nexus-text">Self-Serve Resources</h2>
              <p className="text-xs sm:text-sm text-nexus-muted leading-relaxed">
                Many platform, pricing, and architecture questions are documented directly on the
                site.
              </p>
              <div className="space-y-2 pt-1">
                <Link
                  href="/docs"
                  className={buttonVariants({ variant: 'outline', size: 'sm', className: 'w-full justify-start' })}
                >
                  Documentation & Getting Started
                </Link>
                <Link
                  href="/faq"
                  className={buttonVariants({ variant: 'outline', size: 'sm', className: 'w-full justify-start' })}
                >
                  Frequently Asked Questions
                </Link>
                <Link
                  href="/security"
                  className={buttonVariants({ variant: 'outline', size: 'sm', className: 'w-full justify-start' })}
                >
                  Security Architecture Overview
                </Link>
                <Link
                  href="/support"
                  className={buttonVariants({ variant: 'outline', size: 'sm', className: 'w-full justify-start' })}
                >
                  Help & Support Hub
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
