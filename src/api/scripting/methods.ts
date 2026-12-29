import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  CSSInjection,
  ContentScriptFilter,
  InjectionResult,
  RegisteredContentScript,
  ScriptInjection,
  ScriptingApi,
} from '../../types/scripting.ts';
import { callAsync } from '../helpers.ts';

export type ScriptingMethods = Pick<
  ScriptingApi,
  | 'executeScript'
  | 'getRegisteredContentScripts'
  | 'insertCSS'
  | 'registerContentScripts'
  | 'removeCSS'
  | 'unregisterContentScripts'
  | 'updateContentScripts'
>;

export function createScriptingMethods(
  adapter: BrowserAdapter,
): ScriptingMethods {
  return {
    executeScript<
      Result = unknown,
      Args extends readonly unknown[] = readonly unknown[],
    >(
      injection: ScriptInjection<Args> | readonly ScriptInjection<Args>[],
    ): Promise<InjectionResult<Result>[]> {
      return callAsync<InjectionResult<Result>[]>(
        adapter,
        ['scripting', 'executeScript'],
        injection,
      );
    },
    insertCSS(
      injection: CSSInjection | readonly CSSInjection[],
    ): Promise<void> {
      return callAsync<void>(
        adapter,
        ['scripting', 'insertCSS'],
        injection,
      );
    },
    removeCSS(
      injection: CSSInjection | readonly CSSInjection[],
    ): Promise<void> {
      return callAsync<void>(
        adapter,
        ['scripting', 'removeCSS'],
        injection,
      );
    },
    getRegisteredContentScripts(
      filter?: ContentScriptFilter,
    ): Promise<RegisteredContentScript[]> {
      return filter === undefined
        ? callAsync<RegisteredContentScript[]>(
            adapter,
            ['scripting', 'getRegisteredContentScripts'],
          )
        : callAsync<RegisteredContentScript[]>(
            adapter,
            ['scripting', 'getRegisteredContentScripts'],
            filter,
          );
    },
    registerContentScripts(
      scripts: readonly RegisteredContentScript[],
    ): Promise<void> {
      return callAsync<void>(
        adapter,
        ['scripting', 'registerContentScripts'],
        scripts,
      );
    },
    unregisterContentScripts(filter?: ContentScriptFilter): Promise<void> {
      return filter === undefined
        ? callAsync<void>(adapter, ['scripting', 'unregisterContentScripts'])
        : callAsync<void>(
            adapter,
            ['scripting', 'unregisterContentScripts'],
            filter,
          );
    },
    updateContentScripts(
      scripts: readonly RegisteredContentScript[],
    ): Promise<void> {
      return callAsync<void>(
        adapter,
        ['scripting', 'updateContentScripts'],
        scripts,
      );
    },
  };
}
