import type { BrowserAdapter } from '../../adapters/types.ts';
import type { PermissionsApi } from '../../types/permissions.ts';
import { composeApi } from '../helpers.ts';
import { createPermissionsEvents } from './events.ts';
import { createPermissionsMethods } from './methods.ts';

export function createPermissionsApi(
  adapter: BrowserAdapter,
): PermissionsApi {
  return composeApi(
    createPermissionsMethods(adapter),
    createPermissionsEvents(adapter),
  );
}

export { createPermissionsEvents } from './events.ts';
export { createPermissionsMethods } from './methods.ts';

export type {
  HostAccessRequest,
  Permissions,
  PermissionsApi,
} from '../../types/permissions.ts';
