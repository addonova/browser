import type { BrowserAdapter } from '../../adapters/types.ts';
import type { DeclarativeNetRequestApi } from '../../types/declarative-net-request.ts';
import {
  composeApi,
  defineConstantGetters,
  readNamespaceConstant,
} from '../helpers.ts';

export type DeclarativeNetRequestConstants = Pick<
  DeclarativeNetRequestApi,
  | 'DYNAMIC_RULESET_ID'
  | 'GETMATCHEDRULES_QUOTA_INTERVAL'
  | 'GUARANTEED_MINIMUM_STATIC_RULES'
  | 'MAX_GETMATCHEDRULES_CALLS_PER_INTERVAL'
  | 'MAX_NUMBER_OF_DYNAMIC_RULES'
  | 'MAX_NUMBER_OF_ENABLED_STATIC_RULESETS'
  | 'MAX_NUMBER_OF_REGEX_RULES'
  | 'MAX_NUMBER_OF_SESSION_RULES'
  | 'MAX_NUMBER_OF_STATIC_RULESETS'
  | 'MAX_NUMBER_OF_UNSAFE_DYNAMIC_RULES'
  | 'MAX_NUMBER_OF_UNSAFE_SESSION_RULES'
  | 'MAX_NUMBER_OF_DISABLED_STATIC_RULES'
  | 'MAX_NUMBER_OF_DYNAMIC_AND_SESSION_RULES'
  | 'SESSION_RULESET_ID'
>;

const namespace = 'declarativeNetRequest' as const;

export function createDeclarativeNetRequestConstants(
  adapter: BrowserAdapter,
): DeclarativeNetRequestConstants {
  return composeApi(
    defineConstantGetters(adapter, [namespace], {
      DYNAMIC_RULESET_ID: '_dynamic' as const,
      GETMATCHEDRULES_QUOTA_INTERVAL: 10,
      GUARANTEED_MINIMUM_STATIC_RULES: 30000,
      MAX_GETMATCHEDRULES_CALLS_PER_INTERVAL: 20,
      MAX_NUMBER_OF_DYNAMIC_RULES: 30000,
      MAX_NUMBER_OF_ENABLED_STATIC_RULESETS: 50,
      MAX_NUMBER_OF_REGEX_RULES: 1000,
      MAX_NUMBER_OF_SESSION_RULES: 5000,
      MAX_NUMBER_OF_STATIC_RULESETS: 100,
      MAX_NUMBER_OF_UNSAFE_DYNAMIC_RULES: 5000,
      MAX_NUMBER_OF_UNSAFE_SESSION_RULES: 5000,
      SESSION_RULESET_ID: '_session' as const,
    }),
    {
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
    },
  );
}
