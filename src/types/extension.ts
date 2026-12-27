import type { BrowserEvent } from '../shared/events.ts';

export type ExtensionViewType = 'tab' | 'popup';

export interface ExtensionViewFetchProperties {
  readonly tabId?: number;
  readonly type?: ExtensionViewType;
  readonly windowId?: number;
}

export interface ExtensionLastError {
  readonly message?: string;
}

export type ExtensionRequestListener = (
  request: unknown,
  sender: unknown,
  sendResponse: (response?: unknown) => void,
) => unknown;

export interface ExtensionApi {
  readonly inIncognitoContext: boolean;
  readonly lastError?: ExtensionLastError | undefined;
  getBackgroundPage(): Window | undefined;
  getViews(fetchProperties?: ExtensionViewFetchProperties): Window[];
  isAllowedFileSchemeAccess(): Promise<boolean>;
  isAllowedIncognitoAccess(): Promise<boolean>;
  setUpdateUrlData(data: string): void;
  readonly getExtensionTabs?: (() => Window[]) | undefined;
  readonly getURL?: ((path: string) => string) | undefined;
  readonly sendRequest?:
    | ((
        extensionIdOrRequest: unknown,
        request?: unknown,
        responseCallback?: (response?: unknown) => void,
      ) => void)
    | undefined;
  readonly onRequest?: BrowserEvent<ExtensionRequestListener> | undefined;
  readonly onRequestExternal?: BrowserEvent<ExtensionRequestListener> | undefined;
}
