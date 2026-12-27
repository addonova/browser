import type { BrowserEvent } from '../shared/events.ts';

export type TabGroupColor =
  | 'grey'
  | 'blue'
  | 'red'
  | 'yellow'
  | 'green'
  | 'pink'
  | 'purple'
  | 'cyan'
  | 'orange'
  | (string & {});

export interface TabGroup {
  readonly collapsed: boolean;
  readonly color: TabGroupColor;
  readonly id: number;
  readonly shared?: boolean;
  readonly title?: string;
  readonly windowId: number;
}

export interface TabGroupMoveProperties {
  readonly index: number;
  readonly windowId?: number;
}

export interface TabGroupQueryInfo {
  readonly collapsed?: boolean;
  readonly color?: TabGroupColor;
  readonly shared?: boolean;
  readonly title?: string;
  readonly windowId?: number;
}

export interface TabGroupUpdateProperties {
  readonly collapsed?: boolean;
  readonly color?: TabGroupColor;
  readonly title?: string;
}

export interface TabGroupsApi {
  readonly TAB_GROUP_ID_NONE: -1;
  get(groupId: number): Promise<TabGroup>;
  move(
    groupId: number,
    moveProperties: TabGroupMoveProperties,
  ): Promise<TabGroup | undefined>;
  query(queryInfo: TabGroupQueryInfo): Promise<TabGroup[]>;
  update(
    groupId: number,
    updateProperties: TabGroupUpdateProperties,
  ): Promise<TabGroup | undefined>;
  readonly onCreated: BrowserEvent<(group: TabGroup) => void>;
  readonly onMoved: BrowserEvent<(group: TabGroup) => void>;
  readonly onRemoved: BrowserEvent<(group: TabGroup) => void>;
  readonly onUpdated: BrowserEvent<(group: TabGroup) => void>;
}
