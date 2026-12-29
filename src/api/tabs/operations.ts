import type { BrowserAdapter } from '../../adapters/types.ts';
import type { Port } from '../../types/runtime.ts';
import type {
  GroupOptions,
  HighlightInfo,
  ImageDetails,
  MoveProperties,
  Tab,
  TabsApi,
  TabConnectOptions,
  TabCreateProperties,
  TabQueryInfo,
  TabReloadProperties,
  TabSendMessageOptions,
  TabUpdateProperties,
  ZoomSettings,
} from '../../types/tabs.ts';
import type { Window } from '../../types/windows.ts';
import { callAsync, callSync } from '../helpers.ts';

export type TabOperations = Pick<
  TabsApi,
  | 'captureVisibleTab'
  | 'connect'
  | 'create'
  | 'createSplit'
  | 'detectLanguage'
  | 'discard'
  | 'duplicate'
  | 'goBack'
  | 'goForward'
  | 'group'
  | 'highlight'
  | 'move'
  | 'remove'
  | 'reload'
  | 'sendMessage'
  | 'setZoom'
  | 'setZoomSettings'
  | 'ungroup'
  | 'unsplit'
  | 'update'
>;

export function createTabOperations(adapter: BrowserAdapter): TabOperations {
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
  };
}
