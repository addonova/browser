import type { BrowserAdapter } from '../../adapters/types.ts';
import type { UserScriptsApi } from '../../types/user-scripts.ts';
import { composeApi } from '../helpers.ts';
import { withUserScriptsNativeNamespace } from '../native-namespaces.ts';
import { createUserScriptMethods } from './methods.ts';

export function createUserScriptsApi(
  adapter: BrowserAdapter,
): UserScriptsApi {
  const nativeAdapter = withUserScriptsNativeNamespace(adapter);

  return composeApi(createUserScriptMethods(nativeAdapter));
}

export { createUserScriptMethods } from './methods.ts';

export type {
  ExecutionWorld as UserScriptExecutionWorld,
  InjectionResult as UserScriptInjectionResult,
  InjectionTarget as UserScriptInjectionTarget,
  RegisteredUserScript,
  ScriptSource,
  UserScriptFilter,
  UserScriptInjection,
  UserScriptsApi,
  WorldProperties,
} from '../../types/user-scripts.ts';
