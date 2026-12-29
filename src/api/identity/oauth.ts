import type { BrowserAdapter } from '../../adapters/types.ts';
import { normalizeBrowserApiError } from '../../shared/errors.ts';
import { readProperty } from '../../shared/objects.ts';
import { callbackToPromise } from '../../shared/promises.ts';
import type {
  AccountInfo,
  GetAuthTokenResult,
  IdentityApi,
  InvalidTokenDetails,
  TokenDetails,
  WebAuthFlowDetails,
} from '../../types/identity.ts';
import {
  callAsync,
  callSync,
  requireCapability,
  requireNamespace,
  unsupportedApiError,
} from '../helpers.ts';

export type IdentityOAuth = Pick<
  IdentityApi,
  | 'clearAllCachedAuthTokens'
  | 'getAccounts'
  | 'getAuthToken'
  | 'getRedirectURL'
  | 'launchWebAuthFlow'
  | 'removeCachedAuthToken'
>;

function getAuthToken(
  adapter: BrowserAdapter,
  details?: TokenDetails,
): Promise<GetAuthTokenResult> {
  requireCapability(adapter, ['identity', 'getAuthToken']);
  const namespace = requireNamespace<Record<string, unknown>>(
    adapter,
    'identity',
  );
  const method = readProperty(namespace, 'getAuthToken');

  if (typeof method !== 'function') {
    throw unsupportedApiError('identity.getAuthToken');
  }

  if (!adapter.callbackBased) {
    const result =
      details === undefined
        ? method.call(namespace)
        : method.call(namespace, details);

    return Promise.resolve(
      result as GetAuthTokenResult | PromiseLike<GetAuthTokenResult>,
    ).catch((error: unknown) => {
      throw normalizeBrowserApiError(error, { api: 'identity.getAuthToken' });
    });
  }

  return callbackToPromise<GetAuthTokenResult>(
    (callback) => {
      method.call(
        namespace,
        details,
        (token: string, grantedScopes?: readonly string[]) => {
          callback({
            ...(token === undefined ? {} : { token }),
            ...(grantedScopes === undefined ? {} : { grantedScopes }),
          });
        },
      );
    },
    { scope: adapter.api, api: 'identity.getAuthToken' },
  );
}

export function createIdentityOAuth(
  adapter: BrowserAdapter,
): IdentityOAuth {
  return {
    clearAllCachedAuthTokens(): Promise<void> {
      return callAsync<void>(
        adapter,
        ['identity', 'clearAllCachedAuthTokens'],
      );
    },
    getAccounts(): Promise<AccountInfo[]> {
      return callAsync<AccountInfo[]>(
        adapter,
        ['identity', 'getAccounts'],
      );
    },
    getAuthToken(details?: TokenDetails): Promise<GetAuthTokenResult> {
      return getAuthToken(adapter, details);
    },
    getRedirectURL(path?: string): string {
      return callSync<string>(
        adapter,
        ['identity', 'getRedirectURL'],
        path,
      );
    },
    launchWebAuthFlow(
      details: WebAuthFlowDetails,
    ): Promise<string | undefined> {
      return callAsync<string | undefined>(
        adapter,
        ['identity', 'launchWebAuthFlow'],
        details,
      );
    },
    removeCachedAuthToken(details: InvalidTokenDetails): Promise<void> {
      return callAsync<void>(
        adapter,
        ['identity', 'removeCachedAuthToken'],
        details,
      );
    },
  };
}
