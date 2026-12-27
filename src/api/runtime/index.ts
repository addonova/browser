import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  ConnectInfo,
  DirectoryEntry,
  ExtensionContext,
  ExtensionContextFilter,
  Manifest,
  MessageOptions,
  PlatformInfo,
  Port,
  RequestUpdateCheckResult,
  RuntimeApi,
  RuntimeLastError,
} from '../../types/runtime.ts';
import { isRecord } from '../../shared/objects.ts';
import {
  callAsync,
  callSync,
  requireEvent,
  requireNamespace,
} from '../helpers.ts';

function isMessageOptions(value: unknown): boolean {
  return isRecord(value) && 'includeTlsChannelId' in value;
}

function hasExtensionId(
  first: unknown,
  second: unknown,
  hasSecond: boolean,
): first is string {
  return (
    typeof first === 'string' &&
    hasSecond &&
    typeof second !== 'function' &&
    !isMessageOptions(second)
  );
}

export function createRuntimeApi(adapter: BrowserAdapter): RuntimeApi {
  return {
    get id() {
      const runtime = requireNamespace<{ readonly id?: unknown }>(
        adapter,
        'runtime',
      );

      return typeof runtime.id === 'string' ? runtime.id : '';
    },
    get lastError(): RuntimeLastError | undefined {
      const runtime = requireNamespace<{ readonly lastError?: unknown }>(
        adapter,
        'runtime',
      );

      return isRecord(runtime.lastError)
        ? (runtime.lastError as RuntimeLastError)
        : undefined;
    },
    getManifest<T = Manifest>(): T {
      return callSync<T>(adapter, ['runtime', 'getManifest']);
    },
    getURL(path: string): string {
      return callSync<string>(adapter, ['runtime', 'getURL'], path);
    },
    setUninstallURL(url: string): Promise<void> {
      return callAsync<void>(adapter, ['runtime', 'setUninstallURL'], url);
    },
    getContexts(filter?: ExtensionContextFilter): Promise<ExtensionContext[]> {
      return filter === undefined
        ? callAsync<ExtensionContext[]>(adapter, ['runtime', 'getContexts'])
        : callAsync<ExtensionContext[]>(adapter, ['runtime', 'getContexts'], filter);
    },
    sendMessage<T = unknown>(
      first: unknown,
      second?: unknown,
      options?: MessageOptions,
    ): Promise<T> {
      if (hasExtensionId(first, second, arguments.length > 1)) {
        return options === undefined
          ? callAsync<T>(adapter, ['runtime', 'sendMessage'], first, second)
          : callAsync<T>(
              adapter,
              ['runtime', 'sendMessage'],
              first,
              second,
              options,
            );
      }

      return second === undefined
        ? callAsync<T>(adapter, ['runtime', 'sendMessage'], first)
        : callAsync<T>(
            adapter,
            ['runtime', 'sendMessage'],
            first,
            second as MessageOptions,
          );
    },
    connect(
      first?: string | ConnectInfo,
      connectInfo?: ConnectInfo,
    ): Port {
      if (typeof first === 'string') {
        return connectInfo === undefined
          ? callSync<Port>(adapter, ['runtime', 'connect'], first)
          : callSync<Port>(adapter, ['runtime', 'connect'], first, connectInfo);
      }

      return first === undefined
        ? callSync<Port>(adapter, ['runtime', 'connect'])
        : callSync<Port>(adapter, ['runtime', 'connect'], first);
    },
    connectNative(application: string): Port {
      return callSync<Port>(adapter, ['runtime', 'connectNative'], application);
    },
    getBackgroundPage(): Promise<Window | undefined> {
      return callAsync<Window | undefined>(
        adapter,
        ['runtime', 'getBackgroundPage'],
      );
    },
    getPackageDirectoryEntry(): Promise<DirectoryEntry> {
      return callAsync<DirectoryEntry>(
        adapter,
        ['runtime', 'getPackageDirectoryEntry'],
      );
    },
    getPlatformInfo(): Promise<PlatformInfo> {
      return callAsync<PlatformInfo>(adapter, [
        'runtime',
        'getPlatformInfo',
      ]);
    },
    getVersion(): string {
      return callSync<string>(adapter, ['runtime', 'getVersion']);
    },
    openOptionsPage(): Promise<void> {
      return callAsync<void>(adapter, ['runtime', 'openOptionsPage']);
    },
    reload(): void {
      return callSync<void>(adapter, ['runtime', 'reload']);
    },
    requestUpdateCheck(): Promise<RequestUpdateCheckResult> {
      return callAsync<RequestUpdateCheckResult>(adapter, [
        'runtime',
        'requestUpdateCheck',
      ]);
    },
    restart(): void {
      return callSync<void>(adapter, ['runtime', 'restart']);
    },
    restartAfterDelay(seconds: number): Promise<void> {
      return callAsync<void>(
        adapter,
        ['runtime', 'restartAfterDelay'],
        seconds,
      );
    },
    sendNativeMessage<T = unknown>(
      application: string,
      message: object,
    ): Promise<T> {
      return callAsync<T>(
        adapter,
        ['runtime', 'sendNativeMessage'],
        application,
        message,
      );
    },
    get onBrowserUpdateAvailable() {
      return requireEvent<
        RuntimeApi['onBrowserUpdateAvailable']
      >(adapter, ['runtime', 'onBrowserUpdateAvailable']);
    },
    get onConnect() {
      return requireEvent<
        RuntimeApi['onConnect']
      >(adapter, ['runtime', 'onConnect']);
    },
    get onConnectExternal() {
      return requireEvent<
        RuntimeApi['onConnectExternal']
      >(adapter, ['runtime', 'onConnectExternal']);
    },
    get onConnectNative() {
      return requireEvent<
        RuntimeApi['onConnectNative']
      >(adapter, ['runtime', 'onConnectNative']);
    },
    get onEnabled() {
      return requireEvent<
        RuntimeApi['onEnabled']
      >(adapter, ['runtime', 'onEnabled']);
    },
    get onExtensionLoaded() {
      return requireEvent<
        RuntimeApi['onExtensionLoaded']
      >(adapter, ['runtime', 'onExtensionLoaded']);
    },
    get onMessage() {
      return requireEvent<
        RuntimeApi['onMessage']
      >(adapter, ['runtime', 'onMessage']);
    },
    get onMessageExternal() {
      return requireEvent<
        RuntimeApi['onMessageExternal']
      >(adapter, ['runtime', 'onMessageExternal']);
    },
    get onInstalled() {
      return requireEvent<
        RuntimeApi['onInstalled']
      >(adapter, ['runtime', 'onInstalled']);
    },
    get onRestartRequired() {
      return requireEvent<
        RuntimeApi['onRestartRequired']
      >(adapter, ['runtime', 'onRestartRequired']);
    },
    get onStartup() {
      return requireEvent<
        RuntimeApi['onStartup']
      >(adapter, ['runtime', 'onStartup']);
    },
    get onSuspend() {
      return requireEvent<
        RuntimeApi['onSuspend']
      >(adapter, ['runtime', 'onSuspend']);
    },
    get onSuspendCanceled() {
      return requireEvent<
        RuntimeApi['onSuspendCanceled']
      >(adapter, ['runtime', 'onSuspendCanceled']);
    },
    get onUpdateAvailable() {
      return requireEvent<
        RuntimeApi['onUpdateAvailable']
      >(adapter, ['runtime', 'onUpdateAvailable']);
    },
    get onUserScriptConnect() {
      return requireEvent<
        RuntimeApi['onUserScriptConnect']
      >(adapter, ['runtime', 'onUserScriptConnect']);
    },
    get onUserScriptMessage() {
      return requireEvent<
        RuntimeApi['onUserScriptMessage']
      >(adapter, ['runtime', 'onUserScriptMessage']);
    },
  };
}


export type {
  ConnectInfo,
  ContextFilter,
  ContextType,
  DirectoryEntry,
  ExtensionContext,
  ExtensionContextFilter,
  ExtensionContextType,
  ExtensionLoadDetails,
  InstallDetails,
  Manifest,
  MessageOptions,
  MessageSender,
  OnInstalledReason,
  OnLoadedReason,
  OnRestartRequiredReason,
  PlatformArch,
  PlatformInfo,
  PlatformNaclArch,
  PlatformOs,
  Port,
  RequestUpdateCheckResult,
  RequestUpdateCheckStatus,
  RuntimeApi,
  RuntimeLastError,
  SendResponse,
  UpdateAvailableDetails,
} from '../../types/runtime.ts';
