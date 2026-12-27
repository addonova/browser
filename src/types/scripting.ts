export type ExecutionWorld = 'ISOLATED' | 'MAIN';
export type StyleOrigin = 'AUTHOR' | 'USER';

export interface ContentScriptFilter {
  readonly ids?: readonly string[];
}

export interface RegisteredContentScript {
  readonly id: string;
  readonly allFrames?: boolean;
  readonly css?: readonly string[];
  readonly excludeMatches?: readonly string[];
  readonly js?: readonly string[];
  readonly matchOriginAsFallback?: boolean;
  readonly matches?: readonly string[];
  readonly persistAcrossSessions?: boolean;
  readonly runAt?: string;
  readonly world?: ExecutionWorld | (string & {});
}

export interface InjectionTarget {
  readonly tabId: number;
  readonly documentIds?: readonly string[];
  readonly frameIds?: readonly number[];
  readonly allFrames?: boolean;
}

export interface ScriptInjection<
  Args extends readonly unknown[] = readonly unknown[],
> {
  readonly target: InjectionTarget;
  readonly files?: readonly string[];
  readonly func?: (...args: Args) => unknown;
  readonly args?: Args;
  readonly world?: ExecutionWorld | (string & {});
  readonly injectImmediately?: boolean;
}

export interface CSSInjection {
  readonly target: InjectionTarget;
  readonly css?: string;
  readonly files?: readonly string[];
  readonly origin?: StyleOrigin | (string & {});
}

export interface InjectionResult<Result = unknown> {
  readonly documentId?: string;
  readonly frameId: number;
  readonly result?: Result;
  readonly error?: string;
}

export interface ScriptingApi {
  executeScript<
    Result = unknown,
    Args extends readonly unknown[] = readonly unknown[],
  >(
    injection: ScriptInjection<Args> | readonly ScriptInjection<Args>[],
  ): Promise<InjectionResult<Result>[]>;
  insertCSS(injection: CSSInjection | readonly CSSInjection[]): Promise<void>;
  removeCSS(injection: CSSInjection | readonly CSSInjection[]): Promise<void>;
  getRegisteredContentScripts(
    filter?: ContentScriptFilter,
  ): Promise<RegisteredContentScript[]>;
  registerContentScripts(
    scripts: readonly RegisteredContentScript[],
  ): Promise<void>;
  unregisterContentScripts(filter?: ContentScriptFilter): Promise<void>;
  updateContentScripts(
    scripts: readonly RegisteredContentScript[],
  ): Promise<void>;
}
