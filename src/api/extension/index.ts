import type { BrowserAdapter } from '../../adapters/types.ts';
import type { BrowserEvent } from '../../shared/events.ts';
import type {
  ExtensionApi,
  ExtensionLastError,
  ExtensionRequestListener,
  ExtensionViewFetchProperties,
} from '../../types/extension.ts';
import {
  callAsync,
  callSync,
  readNamespaceConstant,
  tryGetEvent,
} from '../helpers.ts';

export function createExtensionApi(adapter: BrowserAdapter): ExtensionApi {
  return {
    get inIncognitoContext(): boolean {
      return (
        readNamespaceConstant<boolean>(adapter, [
          'extension',
          'inIncognitoContext',
        ]) ?? false
      );
    },
    get lastError(): ExtensionLastError | undefined {
      return readNamespaceConstant<ExtensionLastError>(adapter, [
        'extension',
        'lastError',
      ]);
    },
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
    get onRequest(): BrowserEvent<ExtensionRequestListener> | undefined {
      return tryGetEvent<BrowserEvent<ExtensionRequestListener>>(adapter, [
        'extension',
        'onRequest',
      ]);
    },
    get onRequestExternal(): BrowserEvent<ExtensionRequestListener> | undefined {
      return tryGetEvent<BrowserEvent<ExtensionRequestListener>>(adapter, [
        'extension',
        'onRequestExternal',
      ]);
    },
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
