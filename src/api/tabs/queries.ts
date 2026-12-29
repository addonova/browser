import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  Tab,
  TabsApi,
  TabsQuery,
  ZoomSettings,
} from '../../types/tabs.ts';
import { callAsync } from '../helpers.ts';

export type TabQueries = Pick<
  TabsApi,
  'get' | 'getCurrent' | 'getZoom' | 'getZoomSettings' | 'query'
>;

export function createTabQueries(adapter: BrowserAdapter): TabQueries {
  return {
    query(queryInfo?: TabsQuery): Promise<Tab[]> {
      return queryInfo === undefined
        ? callAsync<Tab[]>(adapter, ['tabs', 'query'])
        : callAsync<Tab[]>(adapter, ['tabs', 'query'], queryInfo);
    },
    get(tabId: number): Promise<Tab> {
      return callAsync<Tab>(adapter, ['tabs', 'get'], tabId);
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
  };
}
