import type { BrowserAdapter } from '../../adapters/types.ts';
import type { Port } from '../../types/runtime.ts';
import type {
  GroupOptions,
  HighlightInfo,
  ImageDetails,
  MoveProperties,
  Tab,
  TabConnectOptions,
  TabCreateProperties,
  TabQueryInfo,
  TabReloadProperties,
  TabsApi,
  TabsQuery,
  TabSendMessageOptions,
  TabUpdateProperties,
  ZoomSettings,
} from '../../types/tabs.ts';
import type { Window } from '../../types/windows.ts';
import {
  callAsync,
  callSync,
  readNamespaceConstant,
  requireEvent,
} from '../helpers.ts';
import { withTabsNativeNamespace } from '../native-namespaces.ts';

export function createTabsApi(adapter: BrowserAdapter): TabsApi {
  adapter = withTabsNativeNamespace(adapter);
  const target = ['tabs'] as const;

  return {
    captureVisibleTab(
      windowId?: number,
      options?: ImageDetails,
    ): Promise<string> {
      if (options === undefined) {
        return windowId === undefined
          ? callAsync<string>(adapter, ['tabs', 'captureVisibleTab'])
          : callAsync<string>(
              adapter,
              ['tabs', 'captureVisibleTab'],
              windowId,
            );
      }

      return windowId === undefined
        ? callAsync<string>(
            adapter,
            ['tabs', 'captureVisibleTab'],
            options,
          )
        : callAsync<string>(
            adapter,
            ['tabs', 'captureVisibleTab'],
            windowId,
            options,
          );
    },
    connect(tabId: number, connectInfo?: TabConnectOptions): Port {
      return connectInfo === undefined
        ? callSync<Port>(adapter, ['tabs', 'connect'], tabId)
        : callSync<Port>(adapter, ['tabs', 'connect'], tabId, connectInfo);
    },
    query(queryInfo?: TabsQuery): Promise<Tab[]> {
      return queryInfo === undefined
        ? callAsync<Tab[]>(adapter, ['tabs', 'query'])
        : callAsync<Tab[]>(adapter, ['tabs', 'query'], queryInfo);
    },
    get(tabId: number): Promise<Tab> {
      return callAsync<Tab>(adapter, ['tabs', 'get'], tabId);
    },
    create(createProperties: TabCreateProperties): Promise<Tab> {
      return callAsync<Tab>(
        adapter,
        ['tabs', 'create'],
        createProperties,
      );
    },
    createSplit(tabIds: readonly [number, number]): Promise<number> {
      return callAsync<number>(adapter, ['tabs', 'createSplit'], tabIds);
    },
    detectLanguage(tabId?: number): Promise<string> {
      return tabId === undefined
        ? callAsync<string>(adapter, ['tabs', 'detectLanguage'])
        : callAsync<string>(adapter, ['tabs', 'detectLanguage'], tabId);
    },
    discard(tabId?: number): Promise<Tab | undefined> {
      return tabId === undefined
        ? callAsync<Tab | undefined>(adapter, ['tabs', 'discard'])
        : callAsync<Tab | undefined>(adapter, ['tabs', 'discard'], tabId);
    },
    duplicate(tabId: number): Promise<Tab | undefined> {
      return callAsync<Tab | undefined>(
        adapter,
        ['tabs', 'duplicate'],
        tabId,
      );
    },
    getCurrent(): Promise<Tab | undefined> {
      return callAsync<Tab | undefined>(adapter, ['tabs', 'getCurrent']);
    },
    getZoom(tabId?: number): Promise<number> {
      return tabId === undefined
        ? callAsync<number>(adapter, ['tabs', 'getZoom'])
        : callAsync<number>(adapter, ['tabs', 'getZoom'], tabId);
    },
    getZoomSettings(tabId?: number): Promise<ZoomSettings> {
      return tabId === undefined
        ? callAsync<ZoomSettings>(adapter, ['tabs', 'getZoomSettings'])
        : callAsync<ZoomSettings>(
            adapter,
            ['tabs', 'getZoomSettings'],
            tabId,
          );
    },
    goBack(tabId?: number): Promise<void> {
      return tabId === undefined
        ? callAsync<void>(adapter, ['tabs', 'goBack'])
        : callAsync<void>(adapter, ['tabs', 'goBack'], tabId);
    },
    goForward(tabId?: number): Promise<void> {
      return tabId === undefined
        ? callAsync<void>(adapter, ['tabs', 'goForward'])
        : callAsync<void>(adapter, ['tabs', 'goForward'], tabId);
    },
    group(options: GroupOptions): Promise<number> {
      return callAsync<number>(adapter, ['tabs', 'group'], options);
    },
    highlight(highlightInfo: HighlightInfo): Promise<Window> {
      return callAsync<Window>(adapter, ['tabs', 'highlight'], highlightInfo);
    },
    move(
      tabIds: number | readonly number[],
      moveProperties: MoveProperties,
    ): Promise<Tab | readonly Tab[]> {
      return callAsync<Tab | readonly Tab[]>(
        adapter,
        ['tabs', 'move'],
        tabIds,
        moveProperties,
      );
    },
    update: ((
      tabIdOrProperties: number | TabUpdateProperties,
      updateProperties?: TabUpdateProperties,
    ) =>
      typeof tabIdOrProperties === 'number'
        ? callAsync<Tab>(
            adapter,
            ['tabs', 'update'],
            tabIdOrProperties,
            updateProperties,
          )
        : callAsync<Tab | undefined>(
            adapter,
            ['tabs', 'update'],
            tabIdOrProperties,
          )) as TabsApi['update'],
    remove(tabIds: number | readonly number[]): Promise<void> {
      return callAsync<void>(adapter, ['tabs', 'remove'], tabIds);
    },
    reload(
      tabId?: number,
      reloadProperties?: TabReloadProperties,
    ): Promise<void> {
      if (reloadProperties === undefined) {
        return tabId === undefined
          ? callAsync<void>(adapter, ['tabs', 'reload'])
          : callAsync<void>(adapter, ['tabs', 'reload'], tabId);
      }

      return callAsync<void>(
        adapter,
        ['tabs', 'reload'],
        tabId,
        reloadProperties,
      );
    },
    sendMessage<T = unknown>(
      tabId: number,
      message: unknown,
      options?: TabQueryInfo | TabSendMessageOptions,
    ): Promise<T> {
      return options === undefined
        ? callAsync<T>(adapter, ['tabs', 'sendMessage'], tabId, message)
        : callAsync<T>(
            adapter,
            ['tabs', 'sendMessage'],
            tabId,
            message,
            options,
          );
    },
    setZoom(
      tabIdOrZoomFactor: number,
      zoomFactor?: number,
    ): Promise<void> {
      return zoomFactor === undefined
        ? callAsync<void>(
            adapter,
            ['tabs', 'setZoom'],
            tabIdOrZoomFactor,
          )
        : callAsync<void>(
            adapter,
            ['tabs', 'setZoom'],
            tabIdOrZoomFactor,
            zoomFactor,
          );
    },
    setZoomSettings(
      tabIdOrZoomSettings: number | ZoomSettings,
      zoomSettings?: ZoomSettings,
    ): Promise<void> {
      return typeof tabIdOrZoomSettings === 'number'
        ? callAsync<void>(
            adapter,
            ['tabs', 'setZoomSettings'],
            tabIdOrZoomSettings,
            zoomSettings,
          )
        : callAsync<void>(
            adapter,
            ['tabs', 'setZoomSettings'],
            tabIdOrZoomSettings,
          );
    },
    ungroup(tabIds: number | readonly number[]): Promise<void> {
      return callAsync<void>(adapter, ['tabs', 'ungroup'], tabIds);
    },
    unsplit(splitViewId: number): Promise<void> {
      return callAsync<void>(adapter, ['tabs', 'unsplit'], splitViewId);
    },
    get onCreated() {
      return requireEvent<TabsApi['onCreated']>(adapter, [
        'tabs',
        'onCreated',
      ]);
    },
    get onUpdated() {
      return requireEvent<TabsApi['onUpdated']>(adapter, [
        'tabs',
        'onUpdated',
      ]);
    },
    get onRemoved() {
      return requireEvent<TabsApi['onRemoved']>(adapter, [
        'tabs',
        'onRemoved',
      ]);
    },
    get onActivated() {
      return requireEvent<TabsApi['onActivated']>(adapter, [
        'tabs',
        'onActivated',
      ]);
    },
    get onAttached() {
      return requireEvent<TabsApi['onAttached']>(adapter, [
        'tabs',
        'onAttached',
      ]);
    },
    get onDetached() {
      return requireEvent<TabsApi['onDetached']>(adapter, [
        'tabs',
        'onDetached',
      ]);
    },
    get onHighlighted() {
      return requireEvent<TabsApi['onHighlighted']>(adapter, [
        'tabs',
        'onHighlighted',
      ]);
    },
    get onMoved() {
      return requireEvent<TabsApi['onMoved']>(adapter, ['tabs', 'onMoved']);
    },
    get onReplaced() {
      return requireEvent<TabsApi['onReplaced']>(adapter, [
        'tabs',
        'onReplaced',
      ]);
    },
    get onZoomChange() {
      return requireEvent<TabsApi['onZoomChange']>(adapter, [
        'tabs',
        'onZoomChange',
      ]);
    },
    get MAX_CAPTURE_VISIBLE_TAB_CALLS_PER_SECOND() {
      return readNamespaceConstant<number>(adapter, [
        ...target,
        'MAX_CAPTURE_VISIBLE_TAB_CALLS_PER_SECOND',
      ]);
    },
    get SPLIT_VIEW_ID_NONE() {
      return readNamespaceConstant<number>(adapter, [
        ...target,
        'SPLIT_VIEW_ID_NONE',
      ]);
    },
    get TAB_ID_NONE() {
      return readNamespaceConstant<number>(adapter, [
        ...target,
        'TAB_ID_NONE',
      ]);
    },
    get TAB_INDEX_NONE() {
      return readNamespaceConstant<number>(adapter, [
        ...target,
        'TAB_INDEX_NONE',
      ]);
    },
  };
}

export type {
  GroupOptions,
  HighlightInfo,
  ImageDetails,
  MoveProperties,
  MutedInfo,
  MutedInfoReason,
  Tab,
  TabActiveInfo,
  TabAttachInfo,
  TabConnectOptions,
  TabCreateProperties,
  TabDetachInfo,
  TabHighlightInfo,
  TabMoveInfo,
  TabQueryInfo,
  TabReloadProperties,
  TabsApi,
  TabSendMessageOptions,
  TabsQuery,
  TabStatus,
  TabUpdateProperties,
  WindowType,
  ZoomChangeInfo,
  ZoomSettings,
  ZoomSettingsMode,
  ZoomSettingsScope,
} from '../../types/tabs.ts';
