import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  ExtensionApi,
  ExtensionViewFetchProperties,
} from '../../types/extension.ts';
import { callAsync, callSync } from '../helpers.ts';

export type ExtensionMethods = Pick<
  ExtensionApi,
  | 'getBackgroundPage'
  | 'getViews'
  | 'isAllowedFileSchemeAccess'
  | 'isAllowedIncognitoAccess'
  | 'setUpdateUrlData'
>;

export function createExtensionMethods(
  adapter: BrowserAdapter,
): ExtensionMethods {
  return {
    getBackgroundPage(): Window | undefined {
      return callSync<Window | undefined>(adapter, [
        'extension',
        'getBackgroundPage',
      ]);
    },
    getViews(fetchProperties?: ExtensionViewFetchProperties): Window[] {
      return fetchProperties === undefined
        ? callSync<Window[]>(adapter, ['extension', 'getViews'])
        : callSync<Window[]>(adapter, ['extension', 'getViews'], fetchProperties);
    },
    isAllowedFileSchemeAccess(): Promise<boolean> {
      return callAsync<boolean>(adapter, [
        'extension',
        'isAllowedFileSchemeAccess',
      ]);
    },
    isAllowedIncognitoAccess(): Promise<boolean> {
      return callAsync<boolean>(adapter, [
        'extension',
        'isAllowedIncognitoAccess',
      ]);
    },
    setUpdateUrlData(data: string): void {
      callSync<void>(adapter, ['extension', 'setUpdateUrlData'], data);
    },
  };
}
