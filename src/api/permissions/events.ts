import type { BrowserAdapter } from '../../adapters/types.ts';
import type { PermissionsApi } from '../../types/permissions.ts';
import { defineEventGetters } from '../helpers.ts';

export type PermissionsEvents = Pick<
  PermissionsApi,
  'onAdded' | 'onRemoved'
>;

export function createPermissionsEvents(
  adapter: BrowserAdapter,
): PermissionsEvents {
  return defineEventGetters<PermissionsApi, keyof PermissionsEvents>(
    adapter,
    ['permissions'],
    ['onAdded', 'onRemoved'],
  );
}
