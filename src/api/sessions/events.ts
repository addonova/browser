import type { BrowserAdapter } from '../../adapters/types.ts';
import type { SessionsApi } from '../../types/sessions.ts';
import { defineEventGetters } from '../helpers.ts';

export type SessionsEvents = Pick<SessionsApi, 'onChanged'>;

export function createSessionsEvents(
  adapter: BrowserAdapter,
): SessionsEvents {
  return defineEventGetters<SessionsApi, keyof SessionsEvents>(
    adapter,
    ['sessions'],
    ['onChanged'],
  );
}
