import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  DeclarativeNetRequestApi,
  ExtensionActionOptions,
  GetDisabledRuleIdsOptions,
  GetRulesFilter,
  IsRegexSupportedResult,
  MatchedRulesFilter,
  RegexOptions,
  Rule,
  RulesMatchedDetails,
  TestMatchOutcomeResult,
  TestMatchRequestDetails,
  UpdateRuleOptions,
  UpdateRulesetOptions,
  UpdateStaticRulesOptions,
} from '../../types/declarative-net-request.ts';
import {
  callAsync,
  readNamespaceConstant,
  requireEvent,
} from '../helpers.ts';

export function createDeclarativeNetRequestApi(
  adapter: BrowserAdapter,
): DeclarativeNetRequestApi {
  const namespace = 'declarativeNetRequest';
  const constant = <Result>(name: string, fallback: Result): Result =>
    readNamespaceConstant<Result>(adapter, [namespace, name]) ?? fallback;

  return {
    get DYNAMIC_RULESET_ID() {
      return constant<'_dynamic'>('DYNAMIC_RULESET_ID', '_dynamic');
    },
    get GETMATCHEDRULES_QUOTA_INTERVAL() {
      return constant<10>('GETMATCHEDRULES_QUOTA_INTERVAL', 10);
    },
    get GUARANTEED_MINIMUM_STATIC_RULES() {
      return constant<30000>('GUARANTEED_MINIMUM_STATIC_RULES', 30000);
    },
    get MAX_GETMATCHEDRULES_CALLS_PER_INTERVAL() {
      return constant<20>('MAX_GETMATCHEDRULES_CALLS_PER_INTERVAL', 20);
    },
    get MAX_NUMBER_OF_DYNAMIC_RULES() {
      return constant<30000>('MAX_NUMBER_OF_DYNAMIC_RULES', 30000);
    },
    get MAX_NUMBER_OF_ENABLED_STATIC_RULESETS() {
      return constant<50>('MAX_NUMBER_OF_ENABLED_STATIC_RULESETS', 50);
    },
    get MAX_NUMBER_OF_REGEX_RULES() {
      return constant<1000>('MAX_NUMBER_OF_REGEX_RULES', 1000);
    },
    get MAX_NUMBER_OF_SESSION_RULES() {
      return constant<5000>('MAX_NUMBER_OF_SESSION_RULES', 5000);
    },
    get MAX_NUMBER_OF_STATIC_RULESETS() {
      return constant<100>('MAX_NUMBER_OF_STATIC_RULESETS', 100);
    },
    get MAX_NUMBER_OF_UNSAFE_DYNAMIC_RULES() {
      return constant<5000>('MAX_NUMBER_OF_UNSAFE_DYNAMIC_RULES', 5000);
    },
    get MAX_NUMBER_OF_UNSAFE_SESSION_RULES() {
      return constant<5000>('MAX_NUMBER_OF_UNSAFE_SESSION_RULES', 5000);
    },
    get MAX_NUMBER_OF_DISABLED_STATIC_RULES() {
      return readNamespaceConstant<number>(adapter, [
        namespace,
        'MAX_NUMBER_OF_DISABLED_STATIC_RULES',
      ]);
    },
    get MAX_NUMBER_OF_DYNAMIC_AND_SESSION_RULES() {
      return readNamespaceConstant<number>(adapter, [
        namespace,
        'MAX_NUMBER_OF_DYNAMIC_AND_SESSION_RULES',
      ]);
    },
    get SESSION_RULESET_ID() {
      return constant<'_session'>('SESSION_RULESET_ID', '_session');
    },
    getAvailableStaticRuleCount(): Promise<number> {
      return callAsync<number>(adapter, [namespace, 'getAvailableStaticRuleCount']);
    },
    getDisabledRuleIds(
      options: GetDisabledRuleIdsOptions,
    ): Promise<number[]> {
      return callAsync<number[]>(adapter, [namespace, 'getDisabledRuleIds'], options);
    },
    getDynamicRules(filter?: GetRulesFilter): Promise<Rule[]> {
      return callAsync<Rule[]>(adapter, [namespace, 'getDynamicRules'], filter);
    },
    getEnabledRulesets(): Promise<string[]> {
      return callAsync<string[]>(adapter, [namespace, 'getEnabledRulesets']);
    },
    getMatchedRules(
      filter?: MatchedRulesFilter,
    ): Promise<RulesMatchedDetails> {
      return callAsync<RulesMatchedDetails>(
        adapter,
        [namespace, 'getMatchedRules'],
        filter,
      );
    },
    getSessionRules(filter?: GetRulesFilter): Promise<Rule[]> {
      return callAsync<Rule[]>(adapter, [namespace, 'getSessionRules'], filter);
    },
    isRegexSupported(
      regexOptions: RegexOptions,
    ): Promise<IsRegexSupportedResult> {
      return callAsync<IsRegexSupportedResult>(
        adapter,
        [namespace, 'isRegexSupported'],
        regexOptions,
      );
    },
    setExtensionActionOptions(
      options: ExtensionActionOptions,
    ): Promise<void> {
      return callAsync<void>(
        adapter,
        [namespace, 'setExtensionActionOptions'],
        options,
      );
    },
    testMatchOutcome(
      request: TestMatchRequestDetails,
    ): Promise<TestMatchOutcomeResult> {
      return callAsync<TestMatchOutcomeResult>(
        adapter,
        [namespace, 'testMatchOutcome'],
        request,
      );
    },
    updateDynamicRules(options: UpdateRuleOptions): Promise<void> {
      return callAsync<void>(adapter, [namespace, 'updateDynamicRules'], options);
    },
    updateEnabledRulesets(options: UpdateRulesetOptions): Promise<void> {
      return callAsync<void>(
        adapter,
        [namespace, 'updateEnabledRulesets'],
        options,
      );
    },
    updateSessionRules(options: UpdateRuleOptions): Promise<void> {
      return callAsync<void>(adapter, [namespace, 'updateSessionRules'], options);
    },
    updateStaticRules(options: UpdateStaticRulesOptions): Promise<void> {
      return callAsync<void>(adapter, [namespace, 'updateStaticRules'], options);
    },
    get onRuleMatchedDebug() {
      return requireEvent<DeclarativeNetRequestApi['onRuleMatchedDebug']>(
        adapter,
        [namespace, 'onRuleMatchedDebug'],
      );
    },
  };
}

export type {
  DeclarativeNetRequestApi,
  DomainType,
  ExtensionActionOptions,
  GetDisabledRuleIdsOptions,
  GetRulesFilter,
  HeaderInfo,
  HeaderOperation,
  IsRegexSupportedResult,
  MatchedRule,
  MatchedRuleInfo,
  MatchedRuleInfoDebug,
  MatchedRulesFilter,
  ModifyHeaderInfo,
  QueryKeyValue,
  QueryTransform,
  Redirect,
  RegexOptions,
  RequestDetails,
  RequestMethod,
  ResourceType,
  Rule,
  RuleAction,
  RuleActionType,
  RuleCondition,
  RuleConditionKeys,
  Ruleset,
  RulesMatchedDetails,
  TabActionCountUpdate,
  TestMatchOutcomeResult,
  TestMatchRequestDetails,
  UnsupportedRegexReason,
  UpdateRuleOptions,
  UpdateRulesetOptions,
  UpdateStaticRulesOptions,
  URLTransform,
} from '../../types/declarative-net-request.ts';
