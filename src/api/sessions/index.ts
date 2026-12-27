import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  Device,
  Filter,
  Session,
  SessionsApi,
  SessionsFilter,
} from '../../types/sessions.ts';
import {
  callAsync,
  readNamespaceConstant,
  requireEvent,
} from '../helpers.ts';
import { withSessionsNativeNamespace } from '../native-namespaces.ts';

export function createSessionsApi(
  adapter: BrowserAdapter,
): SessionsApi {
  adapter = withSessionsNativeNamespace(adapter);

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
    get MAX_SESSION_RESULTS(): number | undefined {
      return readNamespaceConstant<number>(adapter, [
        'sessions',
        'MAX_SESSION_RESULTS',
      ]);
    },
    get onChanged() {
      return requireEvent<
        SessionsApi['onChanged']
      >(adapter, ['sessions', 'onChanged']);
    },
  };
}


export type {
  Device,
  Filter,
  Session,
  SessionsApi,
  SessionsFilter,
  SessionTab,
  SessionWindow,
} from '../../types/sessions.ts';
