import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  TabGroup,
  TabGroupsApi,
  TabGroupMoveProperties,
  TabGroupQueryInfo,
  TabGroupUpdateProperties,
} from '../../types/tab-groups.ts';
import { callAsync } from '../helpers.ts';

export type TabGroupMethods = Pick<
  TabGroupsApi,
  'get' | 'move' | 'query' | 'update'
>;

export function createTabGroupMethods(
  adapter: BrowserAdapter,
): TabGroupMethods {
  return {
    get(groupId: number): Promise<TabGroup> {
      return callAsync<TabGroup>(adapter, ['tabGroups', 'get'], groupId);
    },
    move(
      groupId: number,
      moveProperties: TabGroupMoveProperties,
    ): Promise<TabGroup | undefined> {
      return callAsync<TabGroup | undefined>(
        adapter,
        ['tabGroups', 'move'],
        groupId,
        moveProperties,
      );
    },
    query(queryInfo: TabGroupQueryInfo): Promise<TabGroup[]> {
      return callAsync<TabGroup[]>(
        adapter,
        ['tabGroups', 'query'],
        queryInfo,
      );
    },
    update(
      groupId: number,
      updateProperties: TabGroupUpdateProperties,
    ): Promise<TabGroup | undefined> {
      return callAsync<TabGroup | undefined>(
        adapter,
        ['tabGroups', 'update'],
        groupId,
        updateProperties,
      );
    },
  };
}
