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

export type OnInstalledReason =
  | 'install'
  | 'update'
  | 'chrome_update'
  | 'shared_module_update'
  | (string & {});

export type OnLoadedReason =
  | 'install'
  | 'update'
  | 'browser_update'
  | 'enable'
  | 'startup'
  | 'reload'
  | (string & {});

export type OnRestartRequiredReason =
  | 'app_update'
  | 'os_update'
  | 'periodic'
  | (string & {});

export type PlatformArch =
  | 'arm'
  | 'arm64'
  | 'x86-32'
  | 'x86-64'
  | 'mips'
  | 'mips64'
  | 'riscv64'
  | (string & {});

export type PlatformNaclArch =
  | 'arm'
  | 'x86-32'
  | 'x86-64'
  | 'mips'
  | 'mips64'
  | (string & {});

export type PlatformOs =
  | 'mac'
  | 'win'
  | 'android'
  | 'cros'
  | 'linux'
  | 'openbsd'
  | (string & {});

export type RequestUpdateCheckStatus =
  | 'throttled'
  | 'no_update'
  | 'update_available'
  | (string & {});

export interface DirectoryEntry {
  readonly isDirectory: boolean;
  readonly isFile: boolean;
  readonly name: string;
  readonly fullPath: string;
  readonly [key: string]: unknown;
}

export interface PlatformInfo {
  readonly arch: PlatformArch;
  readonly nacl_arch?: PlatformNaclArch;
  readonly os: PlatformOs;
  readonly [key: string]: unknown;
}

export interface RequestUpdateCheckResult {
  readonly status: RequestUpdateCheckStatus;
  readonly version?: string;
  readonly [key: string]: unknown;
}

export interface UpdateAvailableDetails {
  readonly version: string;
  readonly [key: string]: unknown;
}

export interface ExtensionLoadDetails {
  readonly reason: OnLoadedReason;
  readonly previousVersion?: string;
  readonly [key: string]: unknown;
}

export interface InstallDetails {
  readonly id?: string;
  readonly reason: OnInstalledReason;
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
  connectNative(application: string): Port;
  getBackgroundPage(): Promise<Window | undefined>;
  getPackageDirectoryEntry(): Promise<DirectoryEntry>;
  getPlatformInfo(): Promise<PlatformInfo>;
  getVersion(): string;
  openOptionsPage(): Promise<void>;
  reload(): void;
  requestUpdateCheck(): Promise<RequestUpdateCheckResult>;
  restart(): void;
  restartAfterDelay(seconds: number): Promise<void>;
  sendNativeMessage<T = unknown>(
    application: string,
    message: object,
  ): Promise<T>;
  readonly onBrowserUpdateAvailable: BrowserEvent<() => void>;
  readonly onConnect: BrowserEvent<(port: Port) => void>;
  readonly onConnectExternal: BrowserEvent<(port: Port) => void>;
  readonly onConnectNative: BrowserEvent<(port: Port) => void>;
  readonly onEnabled: BrowserEvent<() => void>;
  readonly onExtensionLoaded: BrowserEvent<
    (details: ExtensionLoadDetails) => void
  >;
  readonly onMessage: BrowserEvent<
    (
      message: unknown,
      sender: MessageSender,
      sendResponse: SendResponse,
    ) => boolean | Promise<unknown> | void
  >;
  readonly onMessageExternal: BrowserEvent<
    (
      message: unknown,
      sender: MessageSender,
      sendResponse: SendResponse,
    ) => boolean | Promise<unknown> | void
  >;
  readonly onInstalled: BrowserEvent<(details: InstallDetails) => void>;
  readonly onRestartRequired: BrowserEvent<
    (reason: OnRestartRequiredReason) => void
  >;
  readonly onStartup: BrowserEvent<() => void>;
  readonly onSuspend: BrowserEvent<() => void>;
  readonly onSuspendCanceled: BrowserEvent<() => void>;
  readonly onUpdateAvailable: BrowserEvent<
    (details: UpdateAvailableDetails) => void
  >;
  readonly onUserScriptConnect: BrowserEvent<(port: Port) => void>;
  readonly onUserScriptMessage: BrowserEvent<
    (
      message: unknown,
      sender: MessageSender,
      sendResponse: SendResponse,
    ) => boolean | void
  >;
}
