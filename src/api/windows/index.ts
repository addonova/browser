import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  Window,
  WindowCreateProperties,
  WindowGetInfo,
  WindowsApi,
  WindowUpdateProperties,
} from '../../types/windows.ts';
import {
  callAsync,
  readNamespaceConstant,
  requireEvent,
} from '../helpers.ts';

export function createWindowsApi(adapter: BrowserAdapter): WindowsApi {
  const target = ['windows'] as const;

  return {
    get(windowId: number, getInfo?: WindowGetInfo): Promise<Window> {
      return getInfo === undefined
        ? callAsync<Window>(adapter, ['windows', 'get'], windowId)
        : callAsync<Window>(
            adapter,
            ['windows', 'get'],
            windowId,
            getInfo,
          );
    },
    getCurrent(getInfo?: WindowGetInfo): Promise<Window> {
      return getInfo === undefined
        ? callAsync<Window>(adapter, ['windows', 'getCurrent'])
        : callAsync<Window>(
            adapter,
            ['windows', 'getCurrent'],
            getInfo,
          );
    },
    getLastFocused(getInfo?: WindowGetInfo): Promise<Window> {
      return getInfo === undefined
        ? callAsync<Window>(adapter, ['windows', 'getLastFocused'])
        : callAsync<Window>(
            adapter,
            ['windows', 'getLastFocused'],
            getInfo,
          );
    },
    create(createData?: WindowCreateProperties): Promise<Window> {
      return createData === undefined
        ? callAsync<Window>(adapter, ['windows', 'create'])
        : callAsync<Window>(
            adapter,
            ['windows', 'create'],
            createData,
          );
    },
    update(
      windowId: number,
      updateInfo: WindowUpdateProperties,
    ): Promise<Window> {
      return callAsync<Window>(
        adapter,
        ['windows', 'update'],
        windowId,
        updateInfo,
      );
    },
    remove(windowId: number): Promise<void> {
      return callAsync<void>(
        adapter,
        ['windows', 'remove'],
        windowId,
      );
    },
    getAll(getInfo?: WindowGetInfo): Promise<Window[]> {
      return getInfo === undefined
        ? callAsync<Window[]>(adapter, ['windows', 'getAll'])
        : callAsync<Window[]>(
            adapter,
            ['windows', 'getAll'],
            getInfo,
          );
    },
    get onBoundsChanged() {
      return requireEvent<WindowsApi['onBoundsChanged']>(
        adapter,
        ['windows', 'onBoundsChanged'],
      );
    },
    get WINDOW_ID_CURRENT() {
      return readNamespaceConstant<number>(adapter, [
        ...target,
        'WINDOW_ID_CURRENT',
      ]);
    },
    get WINDOW_ID_NONE() {
      return readNamespaceConstant<number>(adapter, [
        ...target,
        'WINDOW_ID_NONE',
      ]);
    },
    get onCreated() {
      return requireEvent<WindowsApi['onCreated']>(
        adapter,
        ['windows', 'onCreated'],
      );
    },
    get onRemoved() {
      return requireEvent<WindowsApi['onRemoved']>(
        adapter,
        ['windows', 'onRemoved'],
      );
    },
    get onFocusChanged() {
      return requireEvent<WindowsApi['onFocusChanged']>(
        adapter,
        ['windows', 'onFocusChanged'],
      );
    },
  };
}


export type {
  CreateType,
  QueryOptions,
  Window,
  WindowCreateProperties,
  WindowGetInfo,
  WindowsApi,
  WindowEventFilter,
  WindowState,
  WindowUpdateProperties,
} from '../../types/windows.ts';
