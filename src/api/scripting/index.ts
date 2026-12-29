import type { BrowserAdapter } from '../../adapters/types.ts';
import type { ScriptingApi } from '../../types/scripting.ts';
import { composeApi } from '../helpers.ts';
import { withScriptingNativeNamespace } from '../native-namespaces.ts';
import { createScriptingMethods } from './methods.ts';

export function createScriptingApi(adapter: BrowserAdapter): ScriptingApi {
  const nativeAdapter = withScriptingNativeNamespace(adapter);

  return composeApi(createScriptingMethods(nativeAdapter));
}

export { createScriptingMethods } from './methods.ts';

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
