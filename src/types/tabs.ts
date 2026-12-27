import type { BrowserEvent } from '../shared/events.ts';
import type { Port } from './runtime.ts';
import type { Window } from './windows.ts';

export type MutedInfoReason = 'user' | 'capture' | 'extension';
export type TabStatus = 'unloaded' | 'loading' | 'complete';
export type WindowType =
  | 'normal'
  | 'popup'
  | 'panel'
  | 'app'
  | 'devtools';
export type ZoomSettingsMode = 'automatic' | 'manual' | 'disabled';
export type ZoomSettingsScope = 'per-origin' | 'per-tab';

export interface ZoomSettings {
  readonly defaultZoomFactor?: number;
  readonly mode?: ZoomSettingsMode;
  readonly scope?: ZoomSettingsScope;
}

export interface MutedInfo {
  readonly muted: boolean;
  readonly reason?: MutedInfoReason | (string & {});
  readonly extensionId?: string;
}

export interface Tab {
  readonly id?: number;
  readonly index: number;
  readonly windowId: number;
  readonly active: boolean;
  readonly highlighted: boolean;
  readonly pinned: boolean;
  readonly incognito: boolean;
  readonly url?: string;
  readonly pendingUrl?: string;
  readonly title?: string;
  readonly favIconUrl?: string;
  readonly status?: TabStatus | (string & {});
  readonly audible?: boolean;
  readonly mutedInfo?: MutedInfo;
  readonly discarded?: boolean;
  readonly autoDiscardable?: boolean;
  readonly frozen?: boolean;
  readonly groupId?: number;
  readonly openerTabId?: number;
  readonly sessionId?: string;
  readonly splitViewId?: number;
  readonly height?: number;
  readonly width?: number;
  readonly lastAccessed?: number;
  readonly selected?: boolean;
  [key: string]: unknown;
}

export interface TabsQuery {
  readonly active?: boolean;
  readonly currentWindow?: boolean;
  readonly lastFocusedWindow?: boolean;
  readonly windowId?: number;
  readonly windowType?: WindowType | (string & {});
  readonly status?: TabStatus | (string & {});
  readonly url?: string | readonly string[];
  readonly title?: string;
  readonly index?: number;
  readonly pinned?: boolean;
  readonly audible?: boolean;
  readonly muted?: boolean;
  readonly highlighted?: boolean;
  readonly discarded?: boolean;
  readonly autoDiscardable?: boolean;
  readonly frozen?: boolean;
  readonly groupId?: number;
  readonly splitViewId?: number;
  readonly hidden?: boolean;
  [key: string]: unknown;
}

export interface TabCreateProperties {
  readonly windowId?: number;
  readonly index?: number;
  readonly url?: string;
  readonly active?: boolean;
  readonly selected?: boolean;
  readonly pinned?: boolean;
  readonly openerTabId?: number;
  readonly discarded?: boolean;
  readonly autoDiscardable?: boolean;
  readonly splitWithTabId?: number;
  [key: string]: unknown;
}

export interface TabUpdateProperties {
  readonly url?: string;
  readonly active?: boolean;
  readonly highlighted?: boolean;
  readonly pinned?: boolean;
  readonly muted?: boolean;
  readonly selected?: boolean;
  readonly openerTabId?: number;
  readonly autoDiscardable?: boolean;
  [key: string]: unknown;
}

export interface TabReloadProperties {
  readonly bypassCache?: boolean;
  [key: string]: unknown;
}

export interface TabQueryInfo {
  readonly populate?: boolean;
  [key: string]: unknown;
}

export interface TabSendMessageOptions {
  readonly documentId?: string;
  readonly frameId?: number;
}

export interface TabConnectOptions extends TabSendMessageOptions {
  readonly name?: string;
}

export interface ImageDetails {
  readonly format?: 'jpeg' | 'png';
  readonly quality?: number;
}

export interface GroupOptions {
  readonly createProperties?: { readonly windowId?: number };
  readonly groupId?: number;
  readonly tabIds: number | readonly number[];
}

export interface HighlightInfo {
  readonly tabs: number | readonly number[];
  readonly windowId?: number;
}

export interface MoveProperties {
  readonly index: number;
  readonly windowId?: number;
}

export interface TabActiveInfo {
  readonly tabId: number;
  readonly windowId: number;
}

export interface TabAttachInfo {
  readonly newPosition: number;
  readonly newWindowId: number;
}

export interface TabDetachInfo {
  readonly oldPosition: number;
  readonly oldWindowId: number;
}

export interface TabRemoveInfo {
  readonly isWindowClosing: boolean;
  readonly windowId: number;
}

export interface TabHighlightInfo {
  readonly tabIds: number[];
  readonly windowId: number;
}

export interface TabMoveInfo {
  readonly fromIndex: number;
  readonly toIndex: number;
  readonly windowId: number;
}

export interface ZoomChangeInfo {
  readonly newZoomFactor: number;
  readonly oldZoomFactor: number;
  readonly tabId: number;
  readonly zoomSettings: ZoomSettings;
}

export interface TabsApi {
  captureVisibleTab(
    windowId?: number,
    options?: ImageDetails,
  ): Promise<string>;
  connect(tabId: number, connectInfo?: TabConnectOptions): Port;
  query(queryInfo?: TabsQuery): Promise<Tab[]>;
  get(tabId: number): Promise<Tab>;
  create(createProperties: TabCreateProperties): Promise<Tab>;
  createSplit(tabIds: readonly [number, number]): Promise<number>;
  detectLanguage(tabId?: number): Promise<string>;
  discard(tabId?: number): Promise<Tab | undefined>;
  duplicate(tabId: number): Promise<Tab | undefined>;
  getCurrent(): Promise<Tab | undefined>;
  getZoom(tabId?: number): Promise<number>;
  getZoomSettings(tabId?: number): Promise<ZoomSettings>;
  goBack(tabId?: number): Promise<void>;
  goForward(tabId?: number): Promise<void>;
  group(options: GroupOptions): Promise<number>;
  highlight(highlightInfo: HighlightInfo): Promise<Window>;
  move(
    tabIds: number | readonly number[],
    moveProperties: MoveProperties,
  ): Promise<Tab | readonly Tab[]>;
  update(tabId: number, updateProperties: TabUpdateProperties): Promise<Tab>;
  update(updateProperties: TabUpdateProperties): Promise<Tab | undefined>;
  remove(tabIds: number | readonly number[]): Promise<void>;
  reload(
    tabId?: number,
    reloadProperties?: TabReloadProperties,
  ): Promise<void>;
  sendMessage<T = unknown>(
    tabId: number,
    message: unknown,
    options?: TabQueryInfo | TabSendMessageOptions,
  ): Promise<T>;
  setZoom(zoomFactor: number): Promise<void>;
  setZoom(tabId: number, zoomFactor: number): Promise<void>;
  setZoomSettings(zoomSettings: ZoomSettings): Promise<void>;
  setZoomSettings(
    tabId: number,
    zoomSettings: ZoomSettings,
  ): Promise<void>;
  ungroup(tabIds: number | readonly number[]): Promise<void>;
  unsplit(splitViewId: number): Promise<void>;
  readonly onActivated: BrowserEvent<(activeInfo: TabActiveInfo) => void>;
  readonly onAttached: BrowserEvent<
    (tabId: number, attachInfo: TabAttachInfo) => void
  >;
  readonly onCreated: BrowserEvent<(tab: Tab) => void>;
  readonly onDetached: BrowserEvent<
    (tabId: number, detachInfo: TabDetachInfo) => void
  >;
  readonly onHighlighted: BrowserEvent<
    (highlightInfo: TabHighlightInfo) => void
  >;
  readonly onMoved: BrowserEvent<
    (tabId: number, moveInfo: TabMoveInfo) => void
  >;
  readonly onRemoved: BrowserEvent<
    (tabId: number, removeInfo: TabRemoveInfo) => void
  >;
  readonly onReplaced: BrowserEvent<
    (addedTabId: number, removedTabId: number) => void
  >;
  readonly onUpdated: BrowserEvent<
    (
      tabId: number,
      changeInfo: Record<string, unknown>,
      tab: Tab,
    ) => void
  >;
  readonly onZoomChange: BrowserEvent<
    (zoomChangeInfo: ZoomChangeInfo) => void
  >;
  readonly MAX_CAPTURE_VISIBLE_TAB_CALLS_PER_SECOND?: number | undefined;
  readonly SPLIT_VIEW_ID_NONE?: number | undefined;
  readonly TAB_ID_NONE?: number | undefined;
  readonly TAB_INDEX_NONE?: number | undefined;
}
