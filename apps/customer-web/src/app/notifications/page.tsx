'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowUpRight,
  Bell,
  Check,
  CheckCheck,
  CreditCard,
  FolderKanban,
  ShieldCheck,
  Sparkles,
  Workflow as WorkflowIcon,
} from 'lucide-react';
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
import { CustomerShell } from '../../components/layout/customer-shell';
import { PreviewStateBar } from '../../components/common/preview-state-bar';
import { useCustomerPreview } from '../../context/customer-preview-context';
import { NotificationCategory } from '../../fixtures/customer-fixtures';

const CATEGORY_META: Record<
  NotificationCategory,
  {
    label: string;
    variant: 'primary' | 'accent' | 'warning' | 'success' | 'outline';
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  studio: { label: 'Studios', variant: 'primary', icon: Sparkles },
  project: { label: 'Projects', variant: 'accent', icon: FolderKanban },
  workflow: { label: 'Workflows', variant: 'warning', icon: WorkflowIcon },
  governance: { label: 'Governance', variant: 'success', icon: ShieldCheck },
  billing: { label: 'Billing', variant: 'outline', icon: CreditCard },
};

type CategoryFilter = 'all' | 'unread' | NotificationCategory;

export default function NotificationsPage() {
  const { toast } = useToast();
  const {
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    activityFeed,
    viewMode,
    setViewMode,
  } = useCustomerPreview();

  const [activeTab, setActiveTab] = React.useState('notifications');
  const [filter, setFilter] = React.useState<CategoryFilter>('all');

  const filteredNotifications = React.useMemo(() => {
    return notifications.filter((item) => {
      if (filter === 'all') return true;
      if (filter === 'unread') return !item.read;
      return item.category === filter;
    });
  }, [notifications, filter]);

  const filteredActivity = React.useMemo(() => {
    if (filter === 'all' || filter === 'unread') return activityFeed;
    return activityFeed.filter((entry) => entry.category === filter);
  }, [activityFeed, filter]);

  const handleMarkAll = () => {
    markAllNotificationsRead();
    toast({
      variant: 'success',
      title: 'All notifications marked read',
      description: 'Updated in local preview state.',
    });
  };

  const filterBar = (
    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter notifications by category">
      {(
        [
          { value: 'all', label: 'All' },
          { value: 'unread', label: `Unread (${unreadCount})` },
          { value: 'studio', label: 'Studios' },
          { value: 'project', label: 'Projects' },
          { value: 'workflow', label: 'Workflows' },
          { value: 'governance', label: 'Governance' },
          { value: 'billing', label: 'Billing' },
        ] as Array<{ value: CategoryFilter; label: string }>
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

  const notificationsContent = (
    <div className="space-y-4">
      {filterBar}

      {filteredNotifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title={filter === 'unread' ? 'You are all caught up' : 'No matching notifications'}
          description="Try switching category filters or explore workspace studios to see preview activity."
          actionLabel="Show All Notifications"
          onAction={() => setFilter('all')}
        />
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((item) => {
            const meta = CATEGORY_META[item.category];
            const Icon = meta.icon;
            return (
              <Card
                key={item.id}
                className={
                  item.read
                    ? 'border-nexus-border bg-nexus-surface'
                    : 'border-nexus-primary/40 bg-nexus-surface ring-1 ring-nexus-primary/10'
                }
              >
                <CardContent className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        item.read
                          ? 'bg-nexus-bg text-nexus-muted'
                          : 'bg-nexus-light-teal text-nexus-primary'
                      }`}
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {!item.read && (
                          <span
                            className="w-2 h-2 rounded-full bg-nexus-primary shrink-0"
                            aria-label="Unread"
                          />
                        )}
                        <h2 className="text-sm font-semibold text-nexus-text">{item.title}</h2>
                        <Badge variant={meta.variant} size="sm">
                          {meta.label}
                        </Badge>
                      </div>
                      <p className="text-sm text-nexus-muted leading-relaxed">
                        {item.description}
                      </p>
                      <p className="text-xs text-nexus-muted">{item.timestamp}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => markNotificationRead(item.id, !item.read)}
                    >
                      <Check className="w-3.5 h-3.5" />
                      {item.read ? 'Mark Unread' : 'Mark Read'}
                    </Button>
                    <Link
                      href={item.href}
                      className={buttonVariants({ variant: 'outline', size: 'sm' })}
                    >
                      Open <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );

  const activityContent = (
    <div className="space-y-4">
      {filterBar}

      {filteredActivity.length === 0 ? (
        <EmptyState
          icon={Activity}
          title="No activity items for this category"
          description="Clear your category filter to view the complete sample workspace timeline."
          actionLabel="Show All Activity"
          onAction={() => setFilter('all')}
        />
      ) : (
        <Card>
          <CardContent className="p-0 divide-y divide-nexus-border">
            {filteredActivity.map((entry) => {
              const meta = CATEGORY_META[entry.category];
              const Icon = meta.icon;
              return (
                <div
                  key={entry.id}
                  className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className="w-9 h-9 rounded-lg bg-nexus-bg border border-nexus-border flex items-center justify-center text-nexus-primary shrink-0"
                      aria-hidden="true"
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm text-nexus-text">
                        <span className="font-semibold">{entry.actor}</span>{' '}
                        <span className="text-nexus-muted">{entry.action}</span>{' '}
                        <span className="font-medium text-nexus-text">{entry.target}</span>
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={meta.variant} size="sm">
                          {meta.label}
                        </Badge>
                        <span className="text-xs text-nexus-muted">{entry.timestamp}</span>
                      </div>
                    </div>
                  </div>
                  <Link
                    href={entry.href}
                    className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                  >
                    View <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}
    </div>
  );

  return (
    <CustomerShell breadcrumbs={[{ label: 'Notifications & Activity' }]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Notifications &amp; Activity
            </h1>
            <p className="text-sm text-nexus-muted">
              Review approval checkpoints, studio updates, governance events, and workspace timeline
              history.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={unreadCount === 0 || viewMode !== 'populated'}
              onClick={handleMarkAll}
            >
              <CheckCheck className="w-4 h-4" /> Mark All Read
            </Button>
            <Link href="/settings" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
              Notification Preferences
            </Link>
          </div>
        </div>

        <PreviewStateBar label="Notifications view" />

        <Notification variant="info" title="Sample Notification & Activity Feed">
          Items shown below are local preview fixtures. Real-time workspace notifications will
          connect to <code className="font-mono text-xs">GET /notifications</code> and{' '}
          <code className="font-mono text-xs">PATCH /notifications/:id/read</code> after backend
          integration.
        </Notification>

        {viewMode === 'loading' ? (
          <div className="space-y-3">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated notification feed error">
            Preview of the recoverable error state displayed when workspace notifications cannot be
            retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={Bell}
            title="No notifications or activity yet"
            description="Workflow approvals, team mentions, and studio milestones will appear here once activity starts."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <Tabs
            ariaLabel="Notifications and activity views"
            value={activeTab}
            onValueChange={setActiveTab}
            items={[
              {
                value: 'notifications',
                label: 'Notifications',
                badge: unreadCount > 0 ? unreadCount : undefined,
                content: notificationsContent,
              },
              {
                value: 'activity',
                label: 'Activity Feed',
                badge: activityFeed.length,
                content: activityContent,
              },
            ]}
          />
        )}
      </div>
    </CustomerShell>
  );
}
