import type { BrowserAdapter } from '../../adapters/types.ts';
import type { SessionsApi } from '../../types/sessions.ts';
import { composeApi } from '../helpers.ts';
import { withSessionsNativeNamespace } from '../native-namespaces.ts';
import { createSessionsConstants } from './constants.ts';
import { createSessionsEvents } from './events.ts';
import { createSessionsMethods } from './methods.ts';

export function createSessionsApi(
  adapter: BrowserAdapter,
): SessionsApi {
  const nativeAdapter = withSessionsNativeNamespace(adapter);

  return composeApi(
    createSessionsMethods(nativeAdapter),
    createSessionsEvents(nativeAdapter),
    createSessionsConstants(nativeAdapter),
  );
}

export { createSessionsConstants } from './constants.ts';
export { createSessionsEvents } from './events.ts';
export { createSessionsMethods } from './methods.ts';

export type {
  Device,
  Filter,
  Session,
  SessionsApi,
  SessionsFilter,
  SessionTab,
  SessionWindow,
} from '../../types/sessions.ts';
