import type { RunAt } from './extension-types.ts';

export type { RunAt as UserScriptRunAt };

export type ExecutionWorld = 'MAIN' | 'USER_SCRIPT';

export interface InjectionResult {
  readonly documentId: string;
  readonly error?: string;
  readonly frameId: number;
  readonly result?: unknown;
}

export interface InjectionTarget {
  readonly allFrames?: boolean;
  readonly documentIds?: readonly string[];
  readonly frameIds?: readonly number[];
  readonly tabId: number;
}

export interface RegisteredUserScript {
  readonly allFrames?: boolean;
  readonly excludeGlobs?: readonly string[];
  readonly excludeMatches?: readonly string[];
  readonly id: string;
  readonly includeGlobs?: readonly string[];
  readonly js?: readonly ScriptSource[];
  readonly matches?: readonly string[];
  readonly runAt?: RunAt;
  readonly world?: ExecutionWorld;
  readonly worldId?: string;
}

export interface ScriptSource {
  readonly code?: string;
  readonly file?: string;
}

export interface UserScriptFilter {
  readonly ids?: readonly string[];
}

export interface UserScriptInjection {
  readonly injectImmediately?: boolean;
  readonly js: readonly ScriptSource[];
  readonly target: InjectionTarget;
  readonly world?: ExecutionWorld;
  readonly worldId?: string;
}

export interface WorldProperties {
  readonly csp?: string;
  readonly messaging?: boolean;
  readonly worldId?: string;
}

export interface UserScriptsApi {
  configureWorld(properties: WorldProperties): Promise<void>;
  execute(
    injection: UserScriptInjection,
  ): Promise<InjectionResult[]>;
  getScripts(filter?: UserScriptFilter): Promise<RegisteredUserScript[]>;
  getWorldConfigurations(): Promise<WorldProperties[]>;
  register(scripts: readonly RegisteredUserScript[]): Promise<void>;
  resetWorldConfiguration(worldId?: string): Promise<void>;
  unregister(filter?: UserScriptFilter): Promise<void>;
  update(scripts: readonly RegisteredUserScript[]): Promise<void>;
}
