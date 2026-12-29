import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  Device,
  Filter,
  Session,
  SessionsApi,
  SessionsFilter,
} from '../../types/sessions.ts';
import { callAsync } from '../helpers.ts';

export type SessionsMethods = Pick<
  SessionsApi,
  'getDevices' | 'getRecentlyClosed' | 'restore'
>;

export function createSessionsMethods(
  adapter: BrowserAdapter,
): SessionsMethods {
  return {
    getDevices(filter?: Filter): Promise<Device[]> {
      return filter === undefined
        ? callAsync<Device[]>(adapter, ['sessions', 'getDevices'])
        : callAsync<Device[]>(adapter, ['sessions', 'getDevices'], filter);
    },
    getRecentlyClosed(
      filter?: SessionsFilter,
    ): Promise<Session[]> {
      return filter === undefined
        ? callAsync<Session[]>(
            adapter,
            ['sessions', 'getRecentlyClosed'],
          )
        : callAsync<Session[]>(
            adapter,
            ['sessions', 'getRecentlyClosed'],
            filter,
          );
    },
    restore(sessionId?: string): Promise<Session> {
      return sessionId === undefined
        ? callAsync<Session>(adapter, ['sessions', 'restore'])
        : callAsync<Session>(
            adapter,
            ['sessions', 'restore'],
            sessionId,
          );
    },
  };
}
