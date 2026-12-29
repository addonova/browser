import type { BrowserAdapter } from '../../adapters/types.ts';
import type { TabGroupsApi } from '../../types/tab-groups.ts';
import { defineConstantGetters } from '../helpers.ts';

export type TabGroupConstants = Pick<TabGroupsApi, 'TAB_GROUP_ID_NONE'>;

export function createTabGroupConstants(
  adapter: BrowserAdapter,
): TabGroupConstants {
  return defineConstantGetters(adapter, ['tabGroups'], {
    TAB_GROUP_ID_NONE: -1 as const,
  });
}
