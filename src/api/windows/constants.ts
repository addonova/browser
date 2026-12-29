import type { BrowserAdapter } from '../../adapters/types.ts';
import type { WindowsApi } from '../../types/windows.ts';
import { readNamespaceConstant } from '../helpers.ts';

export type WindowConstants = Pick<
  WindowsApi,
  'WINDOW_ID_CURRENT' | 'WINDOW_ID_NONE'
>;

const target = ['windows'] as const;

export function createWindowConstants(
  adapter: BrowserAdapter,
): WindowConstants {
  return {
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
  };
}
