import type { BrowserAdapter } from '../../adapters/types.ts';
import type { NotificationsApi } from '../../types/notifications.ts';
import { defineEventGetters } from '../helpers.ts';

export type NotificationEvents = Pick<
  NotificationsApi,
  | 'onButtonClicked'
  | 'onClicked'
  | 'onClosed'
  | 'onPermissionLevelChanged'
  | 'onShowSettings'
>;

export function createNotificationEvents(
  adapter: BrowserAdapter,
): NotificationEvents {
  return defineEventGetters<NotificationsApi, keyof NotificationEvents>(
    adapter,
    ['notifications'],
    [
      'onClicked',
      'onClosed',
      'onButtonClicked',
      'onPermissionLevelChanged',
      'onShowSettings',
    ],
  );
}
