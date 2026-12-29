import type { BrowserAdapter } from '../../adapters/types.ts';
import type { DeclarativeNetRequestApi } from '../../types/declarative-net-request.ts';
import { composeApi } from '../helpers.ts';
import { withDeclarativeNetRequestNativeNamespace } from '../native-namespaces.ts';
import { createDeclarativeNetRequestConstants } from './constants.ts';
import { createDeclarativeNetRequestFeedback } from './feedback.ts';
import { createDeclarativeNetRequestRules } from './rules.ts';

export function createDeclarativeNetRequestApi(
  adapter: BrowserAdapter,
): DeclarativeNetRequestApi {
  const nativeAdapter = withDeclarativeNetRequestNativeNamespace(adapter);

  return composeApi(
    createDeclarativeNetRequestConstants(nativeAdapter),
    createDeclarativeNetRequestRules(nativeAdapter),
    createDeclarativeNetRequestFeedback(nativeAdapter),
  );
}

export { createDeclarativeNetRequestConstants } from './constants.ts';
export { createDeclarativeNetRequestFeedback } from './feedback.ts';
export { createDeclarativeNetRequestRules } from './rules.ts';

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
