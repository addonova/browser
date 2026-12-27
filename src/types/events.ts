import type { BrowserEvent, BrowserEventListener } from '../shared/events.ts';

export interface UrlFilter {
  readonly cidrBlocks?: readonly string[];
  readonly hostContains?: string;
  readonly hostEquals?: string;
  readonly hostPrefix?: string;
  readonly hostSuffix?: string;
  readonly pathContains?: string;
  readonly pathEquals?: string;
  readonly pathPrefix?: string;
  readonly pathSuffix?: string;
  readonly queryContains?: string;
  readonly queryEquals?: string;
  readonly queryPrefix?: string;
  readonly querySuffix?: string;
  readonly urlContains?: string;
  readonly urlEquals?: string;
  readonly urlMatches?: string;
  readonly originAndPathMatches?: string;
  readonly urlPrefix?: string;
  readonly urlSuffix?: string;
  readonly schemes?: readonly string[];
  readonly ports?: readonly (number | readonly number[])[];
  readonly predecessorHostContains?: string;
  readonly predecessorHostEquals?: string;
  readonly predecessorHostPrefix?: string;
  readonly predecessorHostSuffix?: string;
  readonly predecessorUrlContains?: string;
  readonly predecessorUrlEquals?: string;
  readonly predecessorUrlMatches?: string;
  readonly predecessorOriginAndPathMatches?: string;
  readonly predecessorUrlPrefix?: string;
  readonly predecessorUrlSuffix?: string;
  readonly predecessorPathContains?: string;
  readonly predecessorPathEquals?: string;
  readonly predecessorPathPrefix?: string;
  readonly predecessorPathSuffix?: string;
  readonly predecessorQueryContains?: string;
  readonly predecessorQueryEquals?: string;
  readonly predecessorQueryPrefix?: string;
  readonly predecessorQuerySuffix?: string;
  readonly predecessorSchemes?: readonly string[];
  readonly predecessorPorts?: readonly (number | readonly number[])[];
  readonly predecessorCidrBlocks?: readonly string[];
  [key: string]: unknown;
}

export interface Rule<TCondition = unknown, TAction = unknown> {
  readonly actions: readonly TAction[];
  readonly conditions: readonly TCondition[];
  readonly id?: string;
  readonly priority?: number;
  readonly tags?: readonly string[];
}

export interface Event<TListener extends BrowserEventListener = BrowserEventListener>
  extends BrowserEvent<TListener> {
  hasListener(listener: TListener): boolean;
  hasListeners(): boolean;
  addRules?(
    rules: readonly Rule[],
    callback?: (rules: readonly Rule[]) => void,
  ): void;
  getRules?(
    ruleIdentifiers?: readonly string[],
    callback?: (rules: readonly Rule[]) => void,
  ): void;
  removeRules?(
    ruleIdentifiers?: readonly string[],
    callback?: () => void,
  ): void;
}
