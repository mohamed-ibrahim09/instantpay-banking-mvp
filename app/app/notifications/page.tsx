'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useNotifications } from '@/lib/context/notification-context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  AlertCircle,
  Bell,
  Zap,
  TrendingUp,
  Trash2,
} from 'lucide-react';

export default function NotificationsPage() {
  const { notifications, fetchNotifications, markAsRead, markAllAsRead } =
    useNotifications();

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;

    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'transaction':
        return <Zap className="h-5 w-5 text-accent" />;
      case 'security':
        return <AlertCircle className="h-5 w-5 text-destructive" />;
      case 'promotion':
        return <TrendingUp className="h-5 w-5 text-yellow-500" />;
      default:
        return <Bell className="h-5 w-5 text-primary" />;
    }
  };

  return (
    <div className="space-y-6 p-4 md:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
          <p className="mt-1 text-muted-foreground">
            Stay updated with your account activity
          </p>
        </div>
        {notifications.some(n => !n.read) && (
          <Button
            onClick={() => markAllAsRead()}
            variant="outline"
            className="border-border"
          >
            Mark all as read
          </Button>
        )}
      </div>

      {/* Notifications List */}
      {notifications.length > 0 ? (
        <div className="space-y-2">
          {notifications.map(notification => (
            <Card
              key={notification.id}
              className={`border-border bg-card p-4 cursor-pointer transition-all hover:shadow-md ${
                !notification.read ? 'border-accent/30 bg-accent/5' : ''
              }`}
              onClick={() => {
                if (!notification.read) {
                  markAsRead(notification.id);
                }
                if (notification.actionUrl) {
                  // In production, navigate to action URL
                  console.log('Navigate to:', notification.actionUrl);
                }
              }}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="mt-1 flex-shrink-0">
                  {getTypeIcon(notification.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {notification.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {notification.message}
                      </p>
                    </div>

                    {/* Unread Indicator */}
                    {!notification.read && (
                      <div className="mt-1 h-3 w-3 rounded-full bg-accent flex-shrink-0"></div>
                    )}
                  </div>

                  {/* Timestamp and Action */}
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {formatDate(notification.timestamp)}
                    </span>
                    {notification.actionUrl && (
                      <Link
                        href={notification.actionUrl}
                        onClick={e => e.stopPropagation()}
                        className="text-xs text-accent hover:text-accent/80 font-medium transition-colors"
                      >
                        Take action →
                      </Link>
                    )}
                  </div>
                </div>

                {/* Delete Button */}
                <button
                  className="mt-1 text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                  onClick={e => {
                    e.stopPropagation();
                    // In production, delete notification
                    console.log('Delete notification:', notification.id);
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-border bg-card p-12 text-center">
          <Bell className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <h3 className="mt-4 text-lg font-semibold text-foreground">
            All caught up!
          </h3>
          <p className="mt-1 text-muted-foreground">
            You have no notifications at this time
          </p>
        </Card>
      )}
    </div>
  );
}
