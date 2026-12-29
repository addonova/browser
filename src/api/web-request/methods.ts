import type { BrowserAdapter } from '../../adapters/types.ts';
import type { WebRequestApi } from '../../types/web-request.ts';
import { callAsync } from '../helpers.ts';

export type WebRequestMethods = Pick<
  WebRequestApi,
  'handlerBehaviorChanged'
>;

export function createWebRequestMethods(
  adapter: BrowserAdapter,
): WebRequestMethods {
  return {
    handlerBehaviorChanged(): Promise<void> {
      return callAsync<void>(adapter, ['webRequest', 'handlerBehaviorChanged']);
    },
  };
}
