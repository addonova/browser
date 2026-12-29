import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  DeclarativeNetRequestApi,
  ExtensionActionOptions,
  GetDisabledRuleIdsOptions,
  GetRulesFilter,
  IsRegexSupportedResult,
  RegexOptions,
  Rule,
  TestMatchOutcomeResult,
  TestMatchRequestDetails,
  UpdateRuleOptions,
  UpdateRulesetOptions,
  UpdateStaticRulesOptions,
} from '../../types/declarative-net-request.ts';
import { callAsync } from '../helpers.ts';

export type DeclarativeNetRequestRules = Pick<
  DeclarativeNetRequestApi,
  | 'getAvailableStaticRuleCount'
  | 'getDisabledRuleIds'
  | 'getDynamicRules'
  | 'getEnabledRulesets'
  | 'getSessionRules'
  | 'isRegexSupported'
  | 'setExtensionActionOptions'
  | 'testMatchOutcome'
  | 'updateDynamicRules'
  | 'updateEnabledRulesets'
  | 'updateSessionRules'
  | 'updateStaticRules'
>;

const namespace = 'declarativeNetRequest' as const;

export function createDeclarativeNetRequestRules(
  adapter: BrowserAdapter,
): DeclarativeNetRequestRules {
  return {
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
  };
}
