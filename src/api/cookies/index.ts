import type { BrowserAdapter } from '../../adapters/types.ts';
import type { CookiesApi } from '../../types/cookies.ts';
import { composeApi } from '../helpers.ts';
import { withCookiesNativeNamespace } from '../native-namespaces.ts';
import { createCookieEvents } from './events.ts';
import { createCookieMethods } from './methods.ts';

export function createCookiesApi(adapter: BrowserAdapter): CookiesApi {
  const nativeAdapter = withCookiesNativeNamespace(adapter);

  return composeApi(
    createCookieMethods(nativeAdapter),
    createCookieEvents(nativeAdapter),
  );
}

export { createCookieEvents } from './events.ts';
export { createCookieMethods } from './methods.ts';

export type {
  Cookie,
  CookieChangeInfo,
  CookieDetails,
  CookieGetAllDetails,
  CookiesApi,
  CookiePartitionKey,
  CookiePartitionKeyValue,
  CookieSameSite,
  CookieSetDetails,
  CookieStore,
  FrameDetails,
  OnChangedCause,
  SameSiteStatus,
} from '../../types/cookies.ts';
