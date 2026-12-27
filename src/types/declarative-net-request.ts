import type { BrowserEvent } from '../shared/events.ts';
import type { DocumentLifecycle, FrameType } from './web-navigation.ts';
import type { ResourceType } from './web-request.ts';

export type { DocumentLifecycle, FrameType, ResourceType };

export type DomainType = 'firstParty' | 'thirdParty';

export type HeaderOperation = 'append' | 'set' | 'remove';

export type RequestMethod =
  | 'connect'
  | 'delete'
  | 'get'
  | 'head'
  | 'options'
  | 'patch'
  | 'post'
  | 'put'
  | 'other';

export type RuleActionType =
  | 'block'
  | 'redirect'
  | 'allow'
  | 'upgradeScheme'
  | 'modifyHeaders'
  | 'allowAllRequests';

export type RuleConditionKeys =
  | 'urlFilter'
  | 'regexFilter'
  | 'isUrlFilterCaseSensitive'
  | 'initiatorDomains'
  | 'excludedInitiatorDomains'
  | 'requestDomains'
  | 'excludedRequestDomains'
  | 'topDomains'
  | 'excludedTopDomains'
  | 'domains'
  | 'excludedDomains'
  | 'resourceTypes'
  | 'excludedResourceTypes'
  | 'requestMethods'
  | 'excludedRequestMethods'
  | 'domainType'
  | 'tabIds'
  | 'excludedTabIds'
  | 'responseHeaders'
  | 'excludedResponseHeaders';

export type UnsupportedRegexReason =
  | 'syntaxError'
  | 'memoryLimitExceeded';

export interface ExtensionActionOptions {
  readonly displayActionCountAsBadgeText?: boolean;
  readonly tabUpdate?: TabActionCountUpdate;
}

export interface GetDisabledRuleIdsOptions {
  readonly rulesetId: string;
}

export interface GetRulesFilter {
  readonly ruleIds?: readonly number[];
}

export interface HeaderInfo {
  readonly excludedValues?: readonly string[];
  readonly header: string;
  readonly values?: readonly string[];
}

export interface IsRegexSupportedResult {
  readonly isSupported: boolean;
  readonly reason?: UnsupportedRegexReason;
}

export interface MatchedRule {
  readonly ruleId: number;
  readonly rulesetId: string;
}

export interface MatchedRuleInfo {
  readonly rule: MatchedRule;
  readonly tabId: number;
  readonly timeStamp: number;
}

export interface MatchedRuleInfoDebug {
  readonly request: RequestDetails;
  readonly rule: MatchedRule;
}

export interface MatchedRulesFilter {
  readonly minTimeStamp?: number;
  readonly tabId?: number;
}

export interface ModifyHeaderInfo {
  readonly header: string;
  readonly operation: HeaderOperation;
  readonly value?: string;
}

export interface QueryKeyValue {
  readonly key: string;
  readonly replaceOnly?: boolean;
  readonly value: string;
}

export interface QueryTransform {
  readonly addOrReplaceParams?: readonly QueryKeyValue[];
  readonly removeParams?: readonly string[];
}

export interface Redirect {
  readonly extensionPath?: string;
  readonly regexSubstitution?: string;
  readonly transform?: URLTransform;
  readonly url?: string;
}

export interface RegexOptions {
  readonly isCaseSensitive?: boolean;
  readonly regex: string;
  readonly requireCapturing?: boolean;
}

export interface RequestDetails {
  readonly documentId?: string;
  readonly documentLifecycle?: DocumentLifecycle;
  readonly frameId: number;
  readonly frameType?: FrameType;
  readonly initiator?: string;
  readonly method: string;
  readonly parentDocumentId?: string;
  readonly parentFrameId: number;
  readonly requestId: string;
  readonly tabId: number;
  readonly type: ResourceType;
  readonly url: string;
}

export interface Rule {
  readonly action: RuleAction;
  readonly condition: RuleCondition;
  readonly id: number;
  readonly priority?: number;
}

export interface RuleAction {
  readonly redirect?: Redirect;
  readonly requestHeaders?: readonly ModifyHeaderInfo[];
  readonly responseHeaders?: readonly ModifyHeaderInfo[];
  readonly type: RuleActionType;
}

export interface RuleCondition {
  readonly domainType?: DomainType;
  readonly domains?: readonly string[];
  readonly excludedDomains?: readonly string[];
  readonly excludedInitiatorDomains?: readonly string[];
  readonly excludedRequestDomains?: readonly string[];
  readonly excludedRequestMethods?: readonly RequestMethod[];
  readonly excludedResourceTypes?: readonly ResourceType[];
  readonly excludedResponseHeaders?: readonly HeaderInfo[];
  readonly excludedTabIds?: readonly number[];
  readonly excludedTopDomains?: readonly string[];
  readonly initiatorDomains?: readonly string[];
  readonly isUrlFilterCaseSensitive?: boolean;
  readonly regexFilter?: string;
  readonly requestDomains?: readonly string[];
  readonly requestMethods?: readonly RequestMethod[];
  readonly resourceTypes?: readonly ResourceType[];
  readonly responseHeaders?: readonly HeaderInfo[];
  readonly tabIds?: readonly number[];
  readonly topDomains?: readonly string[];
  readonly urlFilter?: string;
}

export interface Ruleset {
  readonly enabled: boolean;
  readonly id: string;
  readonly path: string;
}

export interface RulesMatchedDetails {
  readonly rulesMatchedInfo: readonly MatchedRuleInfo[];
}

export interface TabActionCountUpdate {
  readonly increment: number;
  readonly tabId: number;
}

export interface TestMatchOutcomeResult {
  readonly matchedRules: readonly MatchedRule[];
}

export interface TestMatchRequestDetails {
  readonly initiator?: string;
  readonly method?: RequestMethod;
  readonly responseHeaders?: Readonly<Record<string, readonly string[]>>;
  readonly tabId?: number;
  readonly topUrl?: string;
  readonly type: ResourceType;
  readonly url: string;
}

export interface UpdateRuleOptions {
  readonly addRules?: readonly Rule[];
  readonly removeRuleIds?: readonly number[];
}

export interface UpdateRulesetOptions {
  readonly disableRulesetIds?: readonly string[];
  readonly enableRulesetIds?: readonly string[];
}

export interface UpdateStaticRulesOptions {
  readonly disableRuleIds?: readonly number[];
  readonly enableRuleIds?: readonly number[];
  readonly rulesetId: string;
}

export interface URLTransform {
  readonly fragment?: string;
  readonly host?: string;
  readonly password?: string;
  readonly path?: string;
  readonly port?: string;
  readonly query?: string;
  readonly queryTransform?: QueryTransform;
  readonly scheme?: string;
  readonly username?: string;
}

export interface DeclarativeNetRequestApi {
  readonly DYNAMIC_RULESET_ID: '_dynamic';
  readonly GETMATCHEDRULES_QUOTA_INTERVAL: 10;
  readonly GUARANTEED_MINIMUM_STATIC_RULES: 30000;
  readonly MAX_GETMATCHEDRULES_CALLS_PER_INTERVAL: 20;
  readonly MAX_NUMBER_OF_DYNAMIC_RULES: 30000;
  readonly MAX_NUMBER_OF_ENABLED_STATIC_RULESETS: 50;
  readonly MAX_NUMBER_OF_REGEX_RULES: 1000;
  readonly MAX_NUMBER_OF_SESSION_RULES: 5000;
  readonly MAX_NUMBER_OF_STATIC_RULESETS: 100;
  readonly MAX_NUMBER_OF_UNSAFE_DYNAMIC_RULES: 5000;
  readonly MAX_NUMBER_OF_UNSAFE_SESSION_RULES: 5000;
  readonly MAX_NUMBER_OF_DISABLED_STATIC_RULES: number | undefined;
  readonly MAX_NUMBER_OF_DYNAMIC_AND_SESSION_RULES: number | undefined;
  readonly SESSION_RULESET_ID: '_session';
  getAvailableStaticRuleCount(): Promise<number>;
  getDisabledRuleIds(options: GetDisabledRuleIdsOptions): Promise<number[]>;
  getDynamicRules(filter?: GetRulesFilter): Promise<Rule[]>;
  getEnabledRulesets(): Promise<string[]>;
  getMatchedRules(
    filter?: MatchedRulesFilter,
  ): Promise<RulesMatchedDetails>;
  getSessionRules(filter?: GetRulesFilter): Promise<Rule[]>;
  isRegexSupported(
    regexOptions: RegexOptions,
  ): Promise<IsRegexSupportedResult>;
  setExtensionActionOptions(
    options: ExtensionActionOptions,
  ): Promise<void>;
  testMatchOutcome(
    request: TestMatchRequestDetails,
  ): Promise<TestMatchOutcomeResult>;
  updateDynamicRules(options: UpdateRuleOptions): Promise<void>;
  updateEnabledRulesets(options: UpdateRulesetOptions): Promise<void>;
  updateSessionRules(options: UpdateRuleOptions): Promise<void>;
  updateStaticRules(options: UpdateStaticRulesOptions): Promise<void>;
  readonly onRuleMatchedDebug: BrowserEvent<
    (info: MatchedRuleInfoDebug) => void
  >;
}
