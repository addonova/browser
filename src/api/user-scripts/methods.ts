import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  InjectionResult,
  RegisteredUserScript,
  UserScriptFilter,
  UserScriptInjection,
  UserScriptsApi,
  WorldProperties,
} from '../../types/user-scripts.ts';
import { callAsync } from '../helpers.ts';

export type UserScriptMethods = Pick<
  UserScriptsApi,
  | 'configureWorld'
  | 'execute'
  | 'getScripts'
  | 'getWorldConfigurations'
  | 'register'
  | 'resetWorldConfiguration'
  | 'unregister'
  | 'update'
>;

export function createUserScriptMethods(
  adapter: BrowserAdapter,
): UserScriptMethods {
  const namespace = 'userScripts' as const;

  return {
    configureWorld(properties: WorldProperties): Promise<void> {
      return callAsync<void>(adapter, [namespace, 'configureWorld'], properties);
    },
    execute(injection: UserScriptInjection): Promise<InjectionResult[]> {
      return callAsync<InjectionResult[]>(
        adapter,
        [namespace, 'execute'],
        injection,
      );
    },
    getScripts(filter?: UserScriptFilter): Promise<RegisteredUserScript[]> {
      return callAsync<RegisteredUserScript[]>(
        adapter,
        [namespace, 'getScripts'],
        filter,
      );
    },
    getWorldConfigurations(): Promise<WorldProperties[]> {
      return callAsync<WorldProperties[]>(
        adapter,
        [namespace, 'getWorldConfigurations'],
      );
    },
    register(scripts: readonly RegisteredUserScript[]): Promise<void> {
      return callAsync<void>(adapter, [namespace, 'register'], scripts);
    },
    resetWorldConfiguration(worldId?: string): Promise<void> {
      return callAsync<void>(
        adapter,
        [namespace, 'resetWorldConfiguration'],
        worldId,
      );
    },
    unregister(filter?: UserScriptFilter): Promise<void> {
      return callAsync<void>(adapter, [namespace, 'unregister'], filter);
    },
    update(scripts: readonly RegisteredUserScript[]): Promise<void> {
      return callAsync<void>(adapter, [namespace, 'update'], scripts);
    },
  };
}
