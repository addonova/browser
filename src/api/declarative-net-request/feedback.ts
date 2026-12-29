import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  DeclarativeNetRequestApi,
  MatchedRulesFilter,
  RulesMatchedDetails,
} from '../../types/declarative-net-request.ts';
import { callAsync, composeApi, defineEventGetters } from '../helpers.ts';

export type DeclarativeNetRequestFeedback = Pick<
  DeclarativeNetRequestApi,
  'getMatchedRules' | 'onRuleMatchedDebug'
>;

const namespace = 'declarativeNetRequest' as const;

export function createDeclarativeNetRequestFeedback(
  adapter: BrowserAdapter,
): DeclarativeNetRequestFeedback {
  return composeApi(
    {
      getMatchedRules(
        filter?: MatchedRulesFilter,
      ): Promise<RulesMatchedDetails> {
        return callAsync<RulesMatchedDetails>(
          adapter,
          [namespace, 'getMatchedRules'],
          filter,
        );
      },
    },
    defineEventGetters<DeclarativeNetRequestApi, 'onRuleMatchedDebug'>(
      adapter,
      [namespace],
      ['onRuleMatchedDebug'],
    ),
  );
}
