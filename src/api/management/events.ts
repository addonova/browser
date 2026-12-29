import type { BrowserAdapter } from '../../adapters/types.ts';
import type { ManagementApi } from '../../types/management.ts';
import { defineEventGetters } from '../helpers.ts';

export type ManagementEvents = Pick<
  ManagementApi,
  'onDisabled' | 'onEnabled' | 'onInstalled' | 'onUninstalled'
>;

export function createManagementEvents(
  adapter: BrowserAdapter,
): ManagementEvents {
  return defineEventGetters<ManagementApi, keyof ManagementEvents>(
    adapter,
    ['management'],
    ['onDisabled', 'onEnabled', 'onInstalled', 'onUninstalled'],
  );
}
