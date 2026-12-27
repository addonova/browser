import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  ConnectInfo,
  ExtensionContext,
  ExtensionContextFilter,
  Manifest,
  MessageOptions,
  Port,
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
    get onMessage() {
      return requireEvent<
        RuntimeApi['onMessage']
      >(adapter, ['runtime', 'onMessage']);
    },
    get onInstalled() {
      return requireEvent<
        RuntimeApi['onInstalled']
      >(adapter, ['runtime', 'onInstalled']);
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
  };
}


export type {
  ConnectInfo,
  ContextFilter,
  ContextType,
  ExtensionContext,
  ExtensionContextFilter,
  ExtensionContextType,
  InstallDetails,
  Manifest,
  MessageOptions,
  MessageSender,
  Port,
  RuntimeApi,
  RuntimeLastError,
  SendResponse,
} from '../../types/runtime.ts';
