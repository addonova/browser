import type { BrowserEvent } from '../shared/events.ts';
import type { Tab } from './tabs.ts';

export type ExtensionContextType =
  | 'BACKGROUND'
  | 'DEVELOPER_TOOLS'
  | 'OFFSCREEN_DOCUMENT'
  | 'POPUP'
  | 'SIDE_PANEL'
  | 'TAB'
  | (string & {});

export type ContextType = ExtensionContextType;
export type ContextFilter = ExtensionContextFilter;

export interface ExtensionContext {
  readonly contextType: ExtensionContextType;
  readonly contextId: string;
  readonly tabId: number;
  readonly frameId: number;
  readonly windowId: number;
  readonly documentId?: string;
  readonly documentOrigin?: string;
  readonly documentUrl?: string;
  readonly incognito: boolean;
  [key: string]: unknown;
}

export interface ExtensionContextFilter {
  readonly contextTypes?: readonly ExtensionContextType[];
  readonly contextIds?: readonly string[];
  readonly tabIds?: readonly number[];
  readonly frameIds?: readonly number[];
  readonly windowIds?: readonly number[];
  readonly documentIds?: readonly string[];
  readonly documentUrls?: readonly string[];
  readonly documentOrigins?: readonly string[];
  readonly incognito?: boolean;
}

export interface MessageSender {
  readonly id?: string;
  readonly url?: string;
  readonly origin?: string;
  readonly tab?: Tab;
  readonly frameId?: number;
  readonly documentId?: string;
  readonly documentLifecycle?: string;
  readonly nativeApplication?: string;
  readonly tlsChannelId?: string;
  readonly contextId?: number;
}

export interface MessageOptions {
  readonly includeTlsChannelId?: boolean;
}

export type SendResponse = (response?: unknown) => void;

export interface Port {
  readonly name: string;
  readonly sender?: MessageSender;
  readonly error?: Error;
  postMessage(message: unknown): void;
  disconnect(): void;
  readonly onMessage: BrowserEvent<(message: unknown, port: Port) => void>;
  readonly onDisconnect: BrowserEvent<(port: Port) => void>;
}

export interface ConnectInfo {
  readonly name?: string;
  readonly includeTlsChannelId?: boolean;
}

export interface InstallDetails {
  readonly id?: string;
  readonly reason: string;
  readonly previousVersion?: string;
  readonly temporary?: boolean;
}

export interface RuntimeLastError {
  readonly message?: string;
}

export interface Manifest {
  readonly manifest_version?: number;
  readonly name?: string;
  readonly version?: string;
  readonly permissions?: readonly string[];
  readonly host_permissions?: readonly string[];
  [key: string]: unknown;
}

export interface RuntimeApi {
  readonly id: string;
  readonly lastError?: RuntimeLastError | undefined;
  getManifest<T = Manifest>(): T;
  getURL(path: string): string;
  setUninstallURL(url: string): Promise<void>;
  getContexts(filter?: ExtensionContextFilter): Promise<ExtensionContext[]>;
  sendMessage<T = unknown>(
    extensionId: string,
    message: unknown,
    options?: MessageOptions,
  ): Promise<T>;
  sendMessage<T = unknown>(
    message: unknown,
    options?: MessageOptions,
  ): Promise<T>;
  connect(extensionId: string, connectInfo?: ConnectInfo): Port;
  connect(connectInfo?: ConnectInfo): Port;
  readonly onMessage: BrowserEvent<
    (
      message: unknown,
      sender: MessageSender,
      sendResponse: SendResponse,
    ) => boolean | Promise<unknown> | void
  >;
  readonly onInstalled: BrowserEvent<(details: InstallDetails) => void>;
  readonly onStartup: BrowserEvent<() => void>;
  readonly onSuspend: BrowserEvent<() => void>;
}
