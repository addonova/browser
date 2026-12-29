import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  HostAccessRequest,
  Permissions,
  PermissionsApi,
} from '../../types/permissions.ts';
import { callAsync } from '../helpers.ts';

export type PermissionsMethods = Pick<
  PermissionsApi,
  | 'addHostAccessRequest'
  | 'contains'
  | 'getAll'
  | 'remove'
  | 'removeHostAccessRequest'
  | 'request'
>;

export function createPermissionsMethods(
  adapter: BrowserAdapter,
): PermissionsMethods {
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
  };
}
