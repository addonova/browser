import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  HostAccessRequest,
  Permissions,
  PermissionsApi,
} from '../../types/permissions.ts';
import { callAsync, requireEvent } from '../helpers.ts';

export function createPermissionsApi(
  adapter: BrowserAdapter,
): PermissionsApi {
  return {
    addHostAccessRequest(request: HostAccessRequest): Promise<void> {
      return callAsync<void>(
        adapter,
        ['permissions', 'addHostAccessRequest'],
        request,
      );
    },
    contains(permissions: Permissions): Promise<boolean> {
      return callAsync<boolean>(
        adapter,
        ['permissions', 'contains'],
        permissions,
      );
    },
    request(permissions: Permissions): Promise<boolean> {
      return callAsync<boolean>(
        adapter,
        ['permissions', 'request'],
        permissions,
      );
    },
    remove(permissions: Permissions): Promise<boolean> {
      return callAsync<boolean>(
        adapter,
        ['permissions', 'remove'],
        permissions,
      );
    },
    getAll(): Promise<Permissions> {
      return callAsync<Permissions>(
        adapter,
        ['permissions', 'getAll'],
      );
    },
    removeHostAccessRequest(request: HostAccessRequest): Promise<void> {
      return callAsync<void>(
        adapter,
        ['permissions', 'removeHostAccessRequest'],
        request,
      );
    },
    get onAdded() {
      return requireEvent<
        PermissionsApi['onAdded']
      >(adapter, ['permissions', 'onAdded']);
    },
    get onRemoved() {
      return requireEvent<
        PermissionsApi['onRemoved']
      >(adapter, ['permissions', 'onRemoved']);
    },
  };
}


export type {
  HostAccessRequest,
  Permissions,
  PermissionsApi,
} from '../../types/permissions.ts';
