import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  NotificationOptions,
  NotificationsApi,
  PermissionLevel,
} from '../../types/notifications.ts';
import { callAsync, requireEvent } from '../helpers.ts';
import { withNotificationsNativeNamespace } from '../native-namespaces.ts';

export function createNotificationsApi(
  adapter: BrowserAdapter,
): NotificationsApi {
  adapter = withNotificationsNativeNamespace(adapter);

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
    get onClicked() {
      return requireEvent<
        NotificationsApi['onClicked']
      >(adapter, ['notifications', 'onClicked']);
    },
    get onClosed() {
      return requireEvent<
        NotificationsApi['onClosed']
      >(adapter, ['notifications', 'onClosed']);
    },
    get onButtonClicked() {
      return requireEvent<
        NotificationsApi['onButtonClicked']
      >(adapter, ['notifications', 'onButtonClicked']);
    },
    get onPermissionLevelChanged() {
      return requireEvent<
        NotificationsApi['onPermissionLevelChanged']
      >(adapter, ['notifications', 'onPermissionLevelChanged']);
    },
    get onShowSettings() {
      return requireEvent<
        NotificationsApi['onShowSettings']
      >(adapter, ['notifications', 'onShowSettings']);
    },
  };
}


export type {
  NotificationBitmap,
  NotificationButton,
  NotificationItem,
  NotificationOptions,
  NotificationsApi,
  PermissionLevel,
  TemplateType,
} from '../../types/notifications.ts';
