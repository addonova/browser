import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  Window,
  WindowCreateProperties,
  WindowGetInfo,
  WindowsApi,
  WindowUpdateProperties,
} from '../../types/windows.ts';
import { callAsync } from '../helpers.ts';

export type WindowMethods = Pick<
  WindowsApi,
  'create' | 'get' | 'getAll' | 'getCurrent' | 'getLastFocused' | 'remove' | 'update'
>;

export function createWindowMethods(
  adapter: BrowserAdapter,
): WindowMethods {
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
  };
}
