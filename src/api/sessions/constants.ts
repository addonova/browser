import type { BrowserAdapter } from '../../adapters/types.ts';
import type { SessionsApi } from '../../types/sessions.ts';
import { readNamespaceConstant } from '../helpers.ts';

export type SessionsConstants = Pick<
  SessionsApi,
  'MAX_SESSION_RESULTS'
>;

export function createSessionsConstants(
  adapter: BrowserAdapter,
): SessionsConstants {
  return {
    get MAX_SESSION_RESULTS(): number | undefined {
      return readNamespaceConstant<number>(adapter, [
        'sessions',
        'MAX_SESSION_RESULTS',
      ]);
    },
  };
}
