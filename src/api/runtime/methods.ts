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
} from '../../types/runtime.ts';
import { callAsync, callSync } from '../helpers.ts';
import { hasExtensionId } from './helpers.ts';

export type RuntimeMethods = Omit<
  RuntimeApi,
  'id' | 'lastError' | `on${string}`
>;

export function createRuntimeMethods(adapter: BrowserAdapter): RuntimeMethods {
  return {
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
        : callAsync<ExtensionContext[]>(
            adapter,
            ['runtime', 'getContexts'],
            filter,
          );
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
  };
}
