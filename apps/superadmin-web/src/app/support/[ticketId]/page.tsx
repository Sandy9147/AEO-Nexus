'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Notification,
  Select,
  Textarea,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../../components/layout/superadmin-shell';
import { useSuperAdminPreview } from '../../../context/superadmin-preview-context';
import { SupportTicketStatus } from '../../../fixtures/superadmin-fixtures';
import { LifeBuoyIcon } from '../../../components/common/superadmin-icons';

export default function SuperAdminSupportDetailPage({
  params,
}: {
  params: { ticketId: string };
}) {
  const { tickets, updateTicket, addTicketReply } = useSuperAdminPreview();
  const { toast } = useToast();
  const [reply, setReply] = React.useState('');

  const ticket = tickets.find((t) => t.id === params.ticketId);

  if (!ticket) {
    return (
      <SuperAdminShell
        breadcrumbs={[
          { label: 'Support & Escalations', href: '/support' },
          { label: 'Not Found' },
        ]}
      >
        <EmptyState
          icon={LifeBuoyIcon}
          title="Support ticket not found"
          description="This ticket identifier does not exist in the local Superadmin support fixtures."
        />
        <div className="flex justify-center">
          <Link href="/support" className={buttonVariants({ variant: 'primary' })}>
            Back to Support &amp; Escalations
          </Link>
        </div>
      </SuperAdminShell>
    );
  }

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    addTicketReply(ticket.id, reply);
    setReply('');
    toast({
      variant: 'success',
      title: 'Escalation note added in local preview (no email delivered)',
    });
  };

  return (
    <SuperAdminShell
      breadcrumbs={[
        { label: 'Support & Escalations', href: '/support' },
        { label: ticket.id },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-nexus-text">
                {ticket.subject}
              </h1>
              <Badge variant={ticket.escalated ? 'danger' : 'outline'} size="sm">
                {ticket.escalated ? 'Tier-0 Escalated' : ticket.category}
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              {ticket.id} • Tenant:{' '}
              <Link
                href={`/tenants/${ticket.tenantId}`}
                className="text-nexus-primary hover:underline"
              >
                {ticket.tenantName}
              </Link>{' '}
              • Requester: {ticket.requesterName} ({ticket.requesterEmail})
            </p>
          </div>
          <Link href="/support" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            Back to Queue
          </Link>
        </div>

        <Notification variant="info" title="Fixture Conversation Thread — Zero External Delivery">
          Messages below are local preview fixtures. Submitting a response updates local React state
          only and sends zero emails or webhooks.
        </Notification>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Conversation History (Fixture)</CardTitle>
                <CardDescription>Last updated: {ticket.updatedAt}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {ticket.messages.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-xl border border-nexus-border bg-nexus-bg p-3.5 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-nexus-text">{m.author}</span>
                        <Badge variant="outline" size="sm">
                          {m.role}
                        </Badge>
                      </div>
                      <span className="text-nexus-muted">{m.timestamp}</span>
                    </div>
                    <p className="text-sm text-nexus-text-secondary leading-relaxed">{m.body}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Add Superadmin Response (Local Preview)</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleReplySubmit} className="space-y-3">
                  <Textarea
                    label="Escalation Reply or Internal Resolution Note"
                    rows={4}
                    placeholder="Write a preview response (stored in local memory only; no email is sent)..."
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    required
                  />
                  <Button type="submit" variant="primary">
                    Post Local Preview Reply
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <Card className="lg:col-span-4 h-fit">
            <CardHeader>
              <CardTitle className="text-base">Escalation Routing (Preview)</CardTitle>
              <CardDescription>Assign Tier-0 operators and update ticket status.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select
                label="Status"
                value={ticket.status}
                onChange={(e) => {
                  const next = e.target.value as SupportTicketStatus;
                  updateTicket(ticket.id, { status: next, escalated: next === 'ESCALATED' });
                  toast({ variant: 'info', title: `Ticket marked ${next.replace('_', ' ')}` });
                }}
                options={[
                  { value: 'OPEN', label: 'Open' },
                  { value: 'IN_PROGRESS', label: 'In Progress' },
                  { value: 'ESCALATED', label: 'Tier-0 Escalated' },
                  { value: 'RESOLVED', label: 'Resolved' },
                ]}
              />

              <Select
                label="Assigned Superadmin"
                value={ticket.assigneeName}
                onChange={(e) => {
                  updateTicket(ticket.id, { assigneeName: e.target.value });
                  toast({ variant: 'info', title: `Assigned to ${e.target.value} (Preview)` });
                }}
                options={[
                  { value: 'Unassigned', label: 'Unassigned' },
                  { value: 'Sora Chen', label: 'Sora Chen (Root Superadmin)' },
                  { value: 'Rohan Kulkarni', label: 'Rohan Kulkarni (Security Lead)' },
                  { value: 'Amira Haddad', label: 'Amira Haddad (Infrastructure)' },
                ]}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </SuperAdminShell>
  );
}
