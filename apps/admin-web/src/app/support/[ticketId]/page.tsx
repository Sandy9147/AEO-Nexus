'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  Notification,
  Select,
  Textarea,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AdminShell } from '../../../components/layout/admin-shell';
import { useAdminPreview } from '../../../context/admin-preview-context';
import { SupportStatus } from '../../../fixtures/admin-fixtures';
import { LifeBuoyIcon } from '../../../components/common/admin-icons';

export default function AdminSupportDetailPage({
  params,
}: {
  params: { ticketId: string };
}) {
  const { toast } = useToast();
  const { tickets, customers, adminTeam, updateTicket, addTicketReplyPreview } = useAdminPreview();

  const ticket = tickets.find((t) => t.id === params.ticketId);
  const [replyBody, setReplyBody] = React.useState('');

  if (!ticket) {
    return (
      <AdminShell
        breadcrumbs={[
          { label: 'Support Tickets', href: '/support' },
          { label: 'Not Found' },
        ]}
      >
        <EmptyState
          icon={LifeBuoyIcon}
          title="Support ticket not found"
          description="Return to the Support Ticket Directory to view available fixture threads."
        />
        <div className="flex justify-center">
          <Link href="/support" className={buttonVariants({ variant: 'primary' })}>
            Back to Support Tickets
          </Link>
        </div>
      </AdminShell>
    );
  }

  const customer = customers.find((c) => c.id === ticket.customerId);

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyBody.trim()) return;
    addTicketReplyPreview(ticket.id, replyBody.trim());
    setReplyBody('');
    toast({
      variant: 'success',
      title: 'Reply appended in local preview',
      description: 'No email or live message was transmitted to the requester.',
    });
  };

  return (
    <AdminShell
      breadcrumbs={[
        { label: 'Support Tickets', href: '/support' },
        { label: ticket.id },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" size="sm">
                {ticket.id}
              </Badge>
              <Badge
                variant={
                  ticket.priority === 'URGENT' || ticket.priority === 'HIGH' ? 'danger' : 'warning'
                }
                size="sm"
              >
                {ticket.priority}
              </Badge>
              <Badge variant="primary" size="sm">
                {ticket.status.replace('_', ' ')}
              </Badge>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-nexus-text">
              {ticket.subject}
            </h1>
            <p className="text-xs text-nexus-muted">
              Requester: {ticket.requesterEmail} • Created {ticket.createdAt}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full lg:w-96 shrink-0">
            <Select
              label="Status"
              value={ticket.status}
              onChange={(e) => {
                updateTicket(ticket.id, { status: e.target.value as SupportStatus });
                toast({ variant: 'info', title: 'Ticket status updated locally' });
              }}
              options={[
                { value: 'OPEN', label: 'Open' },
                { value: 'IN_PROGRESS', label: 'In Progress' },
                { value: 'WAITING_CUSTOMER', label: 'Waiting Customer' },
                { value: 'RESOLVED', label: 'Resolved' },
              ]}
            />
            <Select
              label="Assignee"
              value={ticket.assigneeName}
              onChange={(e) => {
                updateTicket(ticket.id, { assigneeName: e.target.value });
                toast({ variant: 'info', title: 'Ticket assignee updated locally' });
              }}
              options={adminTeam.map((m) => ({ value: m.name, label: m.name }))}
            />
          </div>
        </div>

        <Notification variant="info" title="Fixture Conversation Preview — Not Live Messaging">
          Messages below are local sample fixtures. Submitting a reply updates local UI state only
          and does not notify any customer.
        </Notification>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Conversation Thread ({ticket.messages.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {ticket.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-xl border p-4 space-y-1.5 ${
                      msg.senderRole === 'Support Agent'
                        ? 'border-nexus-primary/30 bg-nexus-light-teal/40'
                        : 'border-nexus-border bg-nexus-bg'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-nexus-text">
                        {msg.senderName}{' '}
                        <span className="font-normal text-nexus-muted">({msg.senderRole})</span>
                      </span>
                      <span className="text-nexus-muted">{msg.timestamp}</span>
                    </div>
                    <p className="text-sm text-nexus-text-secondary leading-relaxed">{msg.body}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Add Local Preview Reply</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleReply} className="space-y-3">
                  <Textarea
                    label="Support Response (Preview Only)"
                    rows={3}
                    placeholder="Draft a sample response..."
                    value={replyBody}
                    onChange={(e) => setReplyBody(e.target.value)}
                    required
                  />
                  <Button type="submit" variant="primary" size="sm">
                    Append Local Reply
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <Card className="lg:col-span-4 h-fit">
            <CardHeader>
              <CardTitle className="text-base">Tenant Context</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div>
                <p className="text-nexus-muted">Category</p>
                <p className="font-semibold text-nexus-text mt-0.5">{ticket.category}</p>
              </div>
              {customer && (
                <div>
                  <p className="text-nexus-muted">Customer Organization</p>
                  <Link
                    href={`/customers/${customer.id}`}
                    className="font-semibold text-nexus-primary hover:underline block mt-0.5"
                  >
                    {customer.organization}
                  </Link>
                </div>
              )}
              <div>
                <p className="text-nexus-muted">Last Updated</p>
                <p className="font-medium text-nexus-text mt-0.5">{ticket.updatedAt}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminShell>
  );
}
