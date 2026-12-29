import type { BrowserAdapter } from '../../adapters/types.ts';
import type { IdentityApi } from '../../types/identity.ts';
import { composeApi } from '../helpers.ts';
import { withIdentityNativeNamespace } from '../native-namespaces.ts';
import { createIdentityEvents } from './events.ts';
import { createIdentityOAuth } from './oauth.ts';
import { createIdentityProfile } from './profile.ts';

export function createIdentityApi(adapter: BrowserAdapter): IdentityApi {
  const nativeAdapter = withIdentityNativeNamespace(adapter);

  return composeApi(
    createIdentityOAuth(nativeAdapter),
    createIdentityProfile(nativeAdapter),
    createIdentityEvents(nativeAdapter),
  );
}

export { createIdentityEvents } from './events.ts';
export { createIdentityOAuth } from './oauth.ts';
export { createIdentityProfile } from './profile.ts';

export type {
  AccountInfo,
  AccountStatus,
  GetAuthTokenResult,
  IdentityApi,
  InvalidTokenDetails,
  ProfileDetails,
  ProfileUserInfo,
  TokenDetails,
  WebAuthFlowDetails,
} from '../../types/identity.ts';
