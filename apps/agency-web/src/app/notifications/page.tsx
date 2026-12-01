'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  Button,
  Card,
  CardContent,
  EmptyState,
  Notification,
  SkeletonCard,
  Tabs,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../components/layout/agency-shell';
import { AgencyPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAgencyPreview } from '../../context/agency-preview-context';
import { AgencyNotificationCategory } from '../../fixtures/agency-fixtures';
import { BellIcon, CheckIcon } from '../../components/common/agency-icons';

type FilterKind = 'all' | 'unread' | AgencyNotificationCategory;

export default function AgencyNotificationsPage() {
  const { toast } = useToast();
  const {
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    activityFeed,
    viewMode,
    setViewMode,
  } = useAgencyPreview();

  const [tab, setTab] = React.useState('notifications');
  const [filter, setFilter] = React.useState<FilterKind>('all');

  const filteredNotifs = React.useMemo(
    () =>
      notifications.filter((n) => {
        if (filter === 'all') return true;
        if (filter === 'unread') return !n.read;
        return n.category === filter;
      }),
    [notifications, filter],
  );

  const filterBar = (
    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter agency notifications">
      {(
        [
          { value: 'all', label: 'All' },
          { value: 'unread', label: `Unread (${unreadCount})` },
          { value: 'client', label: 'Clients' },
          { value: 'onboarding', label: 'Onboarding' },
          { value: 'delivery', label: 'Delivery' },
          { value: 'proposal', label: 'Proposals' },
          { value: 'billing', label: 'Billing' },
        ] as Array<{ value: FilterKind; label: string }>
      ).map((pill) => {
        const active = filter === pill.value;
        return (
          <button
            key={pill.value}
            type="button"
            onClick={() => setFilter(pill.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
              active
                ? 'bg-nexus-primary text-white border-nexus-primary'
                : 'bg-nexus-surface text-nexus-text-secondary border-nexus-border hover:bg-nexus-surface-hover'
            }`}
          >
            {pill.label}
          </button>
        );
      })}
    </div>
  );

  const notifsContent = (
    <div className="space-y-4">
      {filterBar}
      {filteredNotifs.length === 0 ? (
        <EmptyState
          icon={BellIcon}
          title="All caught up"
          description="No agency notifications match your active filter."
          actionLabel="Show All"
          onAction={() => setFilter('all')}
        />
      ) : (
        <div className="space-y-3">
          {filteredNotifs.map((item) => (
            <Card
              key={item.id}
              className={item.read ? 'border-nexus-border' : 'border-nexus-primary/40 ring-1 ring-nexus-primary/10'}
            >
              <CardContent className="p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {!item.read && <span className="w-2 h-2 rounded-full bg-nexus-primary" />}
                    <h2 className="text-sm font-semibold text-nexus-text">{item.title}</h2>
                    <Badge variant="outline" size="sm">
                      {item.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-nexus-muted">{item.description}</p>
                  <p className="text-xs text-nexus-muted">{item.timestamp}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => markNotificationRead(item.id, !item.read)}
                  >
                    <CheckIcon className="w-3.5 h-3.5" />
                    {item.read ? 'Mark Unread' : 'Mark Read'}
                  </Button>
                  <Link
                    href={item.href}
                    className={buttonVariants({ variant: 'outline', size: 'sm' })}
                  >
                    Open
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  const activityContent = (
    <Card>
      <CardContent className="p-0 divide-y divide-nexus-border">
        {activityFeed.map((entry) => (
          <div
            key={entry.id}
            className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
          >
            <div>
              <p className="text-sm text-nexus-text">
                <span className="font-semibold">{entry.actor}</span>{' '}
                <span className="text-nexus-muted">{entry.action}</span>{' '}
                <span className="font-medium">{entry.target}</span>
              </p>
              <p className="text-xs text-nexus-muted mt-0.5">
                {entry.clientName} • {entry.timestamp}
              </p>
            </div>
            <Link href={entry.href} className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
              Inspect
            </Link>
          </div>
        ))}
      </CardContent>
    </Card>
  );

  return (
    <AgencyShell breadcrumbs={[{ label: 'Notifications & Activity' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Notifications &amp; Activity History
            </h1>
            <p className="text-sm text-nexus-muted">
              Track client onboarding updates, proposal sign-offs, health alerts, and delivery
              milestones.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            disabled={unreadCount === 0 || viewMode !== 'populated'}
            onClick={() => {
              markAllNotificationsRead();
              toast({ variant: 'success', title: 'All notifications marked read locally' });
            }}
          >
            Mark All Read
          </Button>
        </div>

        <AgencyPreviewStateBar label="Notifications" />

        {viewMode === 'loading' ? (
          <div className="space-y-3">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated activity stream error">
            Preview of the error banner displayed when agency activity cannot be retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={BellIcon}
            title="No agency notifications yet"
            description="Client onboarding milestones, proposal updates, and SLA alerts will appear here."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <Tabs
            ariaLabel="Agency notifications and activity"
            value={tab}
            onValueChange={setTab}
            items={[
              {
                value: 'notifications',
                label: 'Notifications',
                badge: unreadCount > 0 ? unreadCount : undefined,
                content: notifsContent,
              },
              {
                value: 'activity',
                label: 'Activity History',
                badge: activityFeed.length,
                content: activityContent,
              },
            ]}
          />
        )}
      </div>
    </AgencyShell>
  );
}
