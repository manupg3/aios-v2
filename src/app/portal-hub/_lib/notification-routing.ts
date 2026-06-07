import type { Notification, NotificationKind } from '../../admin-hub/_lib/types';

type NotificationTarget = {
  kind?: NotificationKind;
  entityId?: string;
  serviceUnit?: string;
  href?: string;
};

export function notificationHref(target: NotificationTarget) {
  if (target.href) return target.href;

  switch (target.kind) {
    case 'request_response':
      return target.entityId
        ? `/requests?request=${encodeURIComponent(target.entityId)}&view=response`
        : '/requests';
    case 'project_update':
      return '/services';
    case 'subscription_active':
      return '/subscriptions';
    case 'billing_invoice':
    case 'billing_overdue':
    case 'billing_payment_failed':
      return target.entityId
        ? `/billing?invoice=${encodeURIComponent(target.entityId)}`
        : '/billing';
    case 'payment_methods':
      return '/billing?tab=payment-methods';
    case 'catalog_new_service':
      return target.serviceUnit
        ? `/catalog?service=${encodeURIComponent(target.serviceUnit)}`
        : '/catalog';
    default:
      return null;
  }
}

export function resolveNotificationHref(notification: Notification) {
  return notificationHref(notification);
}
