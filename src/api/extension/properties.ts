import type { BrowserAdapter } from '../../adapters/types.ts';
import type { ExtensionApi } from '../../types/extension.ts';
import { readNamespaceConstant } from '../helpers.ts';

export type ExtensionProperties = Pick<
  ExtensionApi,
  'getExtensionTabs' | 'getURL' | 'sendRequest'
>;

export function createExtensionProperties(
  adapter: BrowserAdapter,
): ExtensionProperties {
  return {
    get getExtensionTabs(): (() => Window[]) | undefined {
      return readNamespaceConstant<() => Window[]>(adapter, [
        'extension',
        'getExtensionTabs',
      ]);
    },
    get getURL(): ((path: string) => string) | undefined {
      return readNamespaceConstant<(path: string) => string>(adapter, [
        'extension',
        'getURL',
      ]);
    },
    get sendRequest():
      | ((
          extensionIdOrRequest: unknown,
          request?: unknown,
          responseCallback?: (response?: unknown) => void,
        ) => void)
      | undefined {
      return readNamespaceConstant<
        (
          extensionIdOrRequest: unknown,
          request?: unknown,
          responseCallback?: (response?: unknown) => void,
        ) => void
      >(adapter, ['extension', 'sendRequest']);
    },
  };
}
