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
import { withScriptingNativeNamespace } from '../native-namespaces.ts';

export function createScriptingApi(
  adapter: BrowserAdapter,
): ScriptingApi {
  adapter = withScriptingNativeNamespace(adapter);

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


export type {
  CSSInjection,
  ContentScriptFilter,
  ExecutionWorld,
  InjectionResult,
  InjectionTarget,
  RegisteredContentScript,
  ScriptInjection,
  ScriptingApi,
  StyleOrigin,
} from '../../types/scripting.ts';
