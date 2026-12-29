import type { BrowserAdapter } from '../../adapters/types.ts';
import type { WebRequestApi } from '../../types/web-request.ts';
import { readNamespaceConstant } from '../helpers.ts';

export type WebRequestConstants = Pick<
  WebRequestApi,
  'MAX_HANDLER_BEHAVIOR_CHANGED_CALLS_PER_10_MINUTES'
>;

const target = ['webRequest'] as const;

export function createWebRequestConstants(
  adapter: BrowserAdapter,
): WebRequestConstants {
  return {
    get MAX_HANDLER_BEHAVIOR_CHANGED_CALLS_PER_10_MINUTES() {
      return readNamespaceConstant<number>(adapter, [
        ...target,
        'MAX_HANDLER_BEHAVIOR_CHANGED_CALLS_PER_10_MINUTES',
      ]);
    },
  };
}
