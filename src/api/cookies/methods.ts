import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  Cookie,
  CookieDetails,
  CookieGetAllDetails,
  CookiesApi,
  CookiePartitionKey,
  CookieSetDetails,
  CookieStore,
  FrameDetails,
} from '../../types/cookies.ts';
import { callAsync } from '../helpers.ts';

export type CookieMethods = Pick<
  CookiesApi,
  | 'get'
  | 'getAll'
  | 'set'
  | 'remove'
  | 'getAllCookieStores'
  | 'getPartitionKey'
>;

export function createCookieMethods(adapter: BrowserAdapter): CookieMethods {
  return {
    get(details: CookieDetails): Promise<Cookie | null> {
      return callAsync<Cookie | null>(
        adapter,
        ['cookies', 'get'],
        details,
      );
    },
    getAll(details: CookieGetAllDetails): Promise<Cookie[]> {
      return callAsync<Cookie[]>(
        adapter,
        ['cookies', 'getAll'],
        details,
      );
    },
    set(details: CookieSetDetails): Promise<Cookie | null> {
      return callAsync<Cookie | null>(
        adapter,
        ['cookies', 'set'],
        details,
      );
    },
    remove(details: CookieDetails): Promise<Cookie | null> {
      return callAsync<Cookie | null>(
        adapter,
        ['cookies', 'remove'],
        details,
      );
    },
    getAllCookieStores(): Promise<CookieStore[]> {
      return callAsync<CookieStore[]>(
        adapter,
        ['cookies', 'getAllCookieStores'],
      );
    },
    getPartitionKey(
      frameDetails: FrameDetails,
    ): Promise<CookiePartitionKey | null> {
      return callAsync<CookiePartitionKey | null>(
        adapter,
        ['cookies', 'getPartitionKey'],
        frameDetails,
      );
    },
  };
}
