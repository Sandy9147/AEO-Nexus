'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, MailCheck, RefreshCw } from 'lucide-react';
import { Button, Card, CardContent, Input, Notification, buttonVariants, useToast } from '@aeo-nexus/ui';
import { AuthPreviewShell } from '../../components/auth/auth-preview-shell';

export default function VerifyEmailPage() {
  const { toast } = useToast();
  const [code, setCode] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [verifiedPreview, setVerifiedPreview] = React.useState(false);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(code.trim())) {
      setError('Enter any 6-digit sample code (for example, 123456) to preview verification.');
      return;
    }
    setError(null);
    setVerifiedPreview(true);
  };

  return (
    <AuthPreviewShell
      title="Verify your work email"
      subtitle="Preview the 6-digit verification checkpoint shown between registration and workspace onboarding."
      endpointNote="POST /auth/verify-email"
    >
      <Card>
        <CardContent className="p-6 space-y-5">
          {verifiedPreview ? (
            <div className="space-y-4">
              <Notification
                variant="success"
                title="Verification UI preview complete (No email token checked)"
              >
                Production email verification will validate signed tokens via{' '}
                <code className="font-mono text-xs">POST /auth/verify-email</code>.
              </Notification>
              <Link
                href="/onboarding"
                className={buttonVariants({ variant: 'primary', className: 'w-full' })}
              >
                Continue to Onboarding Preview <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 rounded-xl border border-nexus-border bg-nexus-bg p-4">
                <div
                  className="w-10 h-10 rounded-xl bg-nexus-light-teal text-nexus-primary flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <MailCheck className="w-5 h-5" />
                </div>
                <p className="text-xs text-nexus-muted leading-relaxed">
                  In production, a 6-digit confirmation code is emailed to your work address. Enter
                  any 6 digits below to preview the success state.
                </p>
              </div>

              <form onSubmit={handleVerify} className="space-y-4" noValidate>
                {error && (
                  <Notification variant="danger" title="Validation error">
                    {error}
                  </Notification>
                )}
                <Input
                  label="6-Digit Verification Code (Preview)"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="123456"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (error) setError(null);
                  }}
                  required
                />
                <Button type="submit" variant="primary" className="w-full">
                  Verify Code Preview
                </Button>
              </form>

              <div className="flex items-center justify-between pt-3 border-t border-nexus-border text-xs">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    toast({
                      variant: 'info',
                      title: 'Resend email preview noted',
                      description: 'No real email was dispatched in frontend preview mode.',
                    })
                  }
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Resend Code Preview
                </Button>
                <Link href="/login" className="text-nexus-primary hover:underline font-medium">
                  Back to Sign-In
                </Link>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </AuthPreviewShell>
  );
}
