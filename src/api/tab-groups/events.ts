import type { BrowserAdapter } from '../../adapters/types.ts';
import type { TabGroupsApi } from '../../types/tab-groups.ts';
import { defineEventGetters } from '../helpers.ts';

export type TabGroupEvents = Pick<
  TabGroupsApi,
  'onCreated' | 'onMoved' | 'onRemoved' | 'onUpdated'
>;

export function createTabGroupEvents(
  adapter: BrowserAdapter,
): TabGroupEvents {
  return defineEventGetters<TabGroupsApi, keyof TabGroupEvents>(
    adapter,
    ['tabGroups'],
    ['onCreated', 'onMoved', 'onRemoved', 'onUpdated'],
  );
}
