import type { BrowserAdapter } from '../../adapters/types.ts';
import type { NotificationsApi } from '../../types/notifications.ts';
import { composeApi } from '../helpers.ts';
import { withNotificationsNativeNamespace } from '../native-namespaces.ts';
import { createNotificationEvents } from './events.ts';
import { createNotificationMethods } from './methods.ts';

export function createNotificationsApi(
  adapter: BrowserAdapter,
): NotificationsApi {
  const nativeAdapter = withNotificationsNativeNamespace(adapter);

  return composeApi(
    createNotificationMethods(nativeAdapter),
    createNotificationEvents(nativeAdapter),
  );
}

export { createNotificationEvents } from './events.ts';
export { createNotificationMethods } from './methods.ts';

export type {
  NotificationBitmap,
  NotificationButton,
  NotificationItem,
  NotificationOptions,
  NotificationsApi,
  PermissionLevel,
  TemplateType,
} from '../../types/notifications.ts';
