import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  NotificationOptions,
  NotificationsApi,
  PermissionLevel,
} from '../../types/notifications.ts';
import { callAsync } from '../helpers.ts';

export type NotificationMethods = Pick<
  NotificationsApi,
  | 'clear'
  | 'create'
  | 'getAll'
  | 'getPermissionLevel'
  | 'update'
>;

export function createNotificationMethods(
  adapter: BrowserAdapter,
): NotificationMethods {
  return {
    create(
      optionsOrId: NotificationOptions | string,
      maybeOptions?: NotificationOptions,
    ): Promise<string> {
      return typeof optionsOrId === 'string'
        ? callAsync<string>(
            adapter,
            ['notifications', 'create'],
            optionsOrId,
            maybeOptions,
          )
        : callAsync<string>(
            adapter,
            ['notifications', 'create'],
            optionsOrId,
          );
    },
    update(
      notificationId: string,
      options: NotificationOptions,
    ): Promise<boolean> {
      return callAsync<boolean>(
        adapter,
        ['notifications', 'update'],
        notificationId,
        options,
      );
    },
    clear(notificationId: string): Promise<boolean> {
      return callAsync<boolean>(
        adapter,
        ['notifications', 'clear'],
        notificationId,
      );
    },
    getAll(): Promise<Record<string, boolean>> {
      return callAsync<Record<string, boolean>>(
        adapter,
        ['notifications', 'getAll'],
      );
    },
    getPermissionLevel(): Promise<PermissionLevel> {
      return callAsync<PermissionLevel>(
        adapter,
        ['notifications', 'getPermissionLevel'],
      );
    },
  };
}
