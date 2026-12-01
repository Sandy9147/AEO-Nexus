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
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AdminShell } from '../../components/layout/admin-shell';
import { AdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useAdminPreview } from '../../context/admin-preview-context';
import { AdminNotificationCategory } from '../../fixtures/admin-fixtures';
import { BellIcon, CheckIcon } from '../../components/common/admin-icons';

type FilterType = 'all' | 'unread' | AdminNotificationCategory;

export default function AdminNotificationsPage() {
  const { toast } = useToast();
  const {
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    viewMode,
    setViewMode,
  } = useAdminPreview();

  const [filter, setFilter] = React.useState<FilterType>('all');

  const filtered = React.useMemo(
    () =>
      notifications.filter((n) => {
        if (filter === 'all') return true;
        if (filter === 'unread') return !n.read;
        return n.category === filter;
      }),
    [notifications, filter],
  );

  return (
    <AdminShell breadcrumbs={[{ label: 'Notifications' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Admin Notification Center
            </h1>
            <p className="text-sm text-nexus-muted">
              Review tenant verifications, urgent support alerts, editorial drafts, and system
              notices.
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

        <AdminPreviewStateBar label="Notifications" />

        <Notification variant="info" title="Local Notification Preview">
          No external email, SMS, or push notification delivery is connected during Stage F5.
        </Notification>

        {viewMode === 'loading' ? (
          <div className="space-y-3">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated notification feed error">
            Preview of the error state when admin alerts cannot be retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={BellIcon}
            title="No admin notifications"
            description="Verification requests, urgent tickets, and editorial reviews will appear here."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter notifications">
              {(
                [
                  { value: 'all', label: 'All' },
                  { value: 'unread', label: `Unread (${unreadCount})` },
                  { value: 'tenant', label: 'Tenants' },
                  { value: 'support', label: 'Support' },
                  { value: 'moderation', label: 'Content' },
                  { value: 'billing', label: 'Billing' },
                ] as Array<{ value: FilterType; label: string }>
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

            {filtered.length === 0 ? (
              <EmptyState
                icon={BellIcon}
                title="No matching notifications"
                description="Switch filters to inspect all sample notifications."
                actionLabel="Show All"
                onAction={() => setFilter('all')}
              />
            ) : (
              <div className="space-y-3">
                {filtered.map((item) => (
                  <Card
                    key={item.id}
                    className={
                      item.read
                        ? 'border-nexus-border'
                        : 'border-nexus-primary/40 ring-1 ring-nexus-primary/10'
                    }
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
          </>
        )}
      </div>
    </AdminShell>
  );
}
