'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  Button,
  Card,
  CardContent,
  EmptyState,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../components/layout/superadmin-shell';
import { useSuperAdminPreview } from '../../context/superadmin-preview-context';
import { SuperAdminNotificationCategory } from '../../fixtures/superadmin-fixtures';
import { BellIcon } from '../../components/common/superadmin-icons';

export default function SuperAdminNotificationsPage() {
  const { notifications, unreadCount, toggleNotificationRead, markAllNotificationsRead } =
    useSuperAdminPreview();
  const { toast } = useToast();

  const [categoryFilter, setCategoryFilter] = React.useState<
    'ALL' | SuperAdminNotificationCategory
  >('ALL');
  const [unreadOnly, setUnreadOnly] = React.useState(false);

  const filtered = React.useMemo(
    () =>
      notifications.filter((n) => {
        if (categoryFilter !== 'ALL' && n.category !== categoryFilter) return false;
        if (unreadOnly && n.read) return false;
        return true;
      }),
    [notifications, categoryFilter, unreadOnly],
  );

  return (
    <SuperAdminShell breadcrumbs={[{ label: 'Global Notifications' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
                Global Notifications &amp; Operational Alerts
              </h1>
              <Badge variant={unreadCount > 0 ? 'primary' : 'outline'} size="sm">
                {unreadCount} unread
              </Badge>
            </div>
            <p className="text-sm text-nexus-muted">
              Escalations, illustrative health alerts, security events, and rollout notifications
              stored in local state.
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            disabled={unreadCount === 0}
            onClick={() => {
              markAllNotificationsRead();
              toast({ variant: 'success', title: 'All preview notifications marked read' });
            }}
          >
            Mark All Read
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter notifications by category">
            {(
              [
                { value: 'ALL', label: 'All' },
                { value: 'escalation', label: 'Escalations' },
                { value: 'security', label: 'Security' },
                { value: 'health', label: 'System Health' },
                { value: 'tenant', label: 'Tenants' },
                { value: 'rollout', label: 'Rollouts' },
              ] as const
            ).map((cat) => {
              const active = categoryFilter === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategoryFilter(cat.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                    active
                      ? 'bg-nexus-primary text-white border-nexus-primary'
                      : 'bg-nexus-surface text-nexus-text-secondary border-nexus-border hover:bg-nexus-surface-hover'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <Button
            variant={unreadOnly ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setUnreadOnly((prev) => !prev)}
          >
            {unreadOnly ? 'Showing Unread Only' : 'Filter Unread Only'}
          </Button>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={BellIcon}
            title="No notifications match this filter"
            description="Adjust the category or unread toggle to view all sample superadmin alerts."
            actionLabel="Show All Notifications"
            onAction={() => {
              setCategoryFilter('ALL');
              setUnreadOnly(false);
            }}
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((n) => (
              <Card
                key={n.id}
                className={n.read ? 'opacity-80' : 'border-nexus-primary/40'}
              >
                <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant={
                          n.severity === 'danger'
                            ? 'danger'
                            : n.severity === 'warning'
                              ? 'warning'
                              : 'primary'
                        }
                        size="sm"
                      >
                        {n.category}
                      </Badge>
                      {!n.read && (
                        <Badge variant="primary" size="sm">
                          Unread
                        </Badge>
                      )}
                      <span className="text-xs text-nexus-muted">{n.timestamp}</span>
                    </div>
                    <p className="text-sm font-semibold text-nexus-text">{n.title}</p>
                    <p className="text-xs text-nexus-muted leading-relaxed">{n.description}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Link
                      href={n.href}
                      className={buttonVariants({ variant: 'outline', size: 'sm' })}
                    >
                      Inspect
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleNotificationRead(n.id)}
                    >
                      {n.read ? 'Mark Unread' : 'Mark Read'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </SuperAdminShell>
  );
}
