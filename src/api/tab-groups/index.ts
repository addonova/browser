import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  TabGroup,
  TabGroupMoveProperties,
  TabGroupQueryInfo,
  TabGroupsApi,
  TabGroupUpdateProperties,
} from '../../types/tab-groups.ts';
import {
  callAsync,
  readNamespaceConstant,
  requireEvent,
} from '../helpers.ts';

export function createTabGroupsApi(adapter: BrowserAdapter): TabGroupsApi {
  return {
    get TAB_GROUP_ID_NONE() {
      return readNamespaceConstant<-1>(
        adapter,
        ['tabGroups', 'TAB_GROUP_ID_NONE'],
      ) ?? -1;
    },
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
    get onCreated() {
      return requireEvent<
        TabGroupsApi['onCreated']
      >(adapter, ['tabGroups', 'onCreated']);
    },
    get onMoved() {
      return requireEvent<
        TabGroupsApi['onMoved']
      >(adapter, ['tabGroups', 'onMoved']);
    },
    get onRemoved() {
      return requireEvent<
        TabGroupsApi['onRemoved']
      >(adapter, ['tabGroups', 'onRemoved']);
    },
    get onUpdated() {
      return requireEvent<
        TabGroupsApi['onUpdated']
      >(adapter, ['tabGroups', 'onUpdated']);
    },
  };
}

export type {
  TabGroup,
  TabGroupColor,
  TabGroupMoveProperties,
  TabGroupQueryInfo,
  TabGroupsApi,
  TabGroupUpdateProperties,
} from '../../types/tab-groups.ts';
