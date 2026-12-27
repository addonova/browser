import type { BrowserEvent } from '../shared/events.ts';

export type AccountStatus = 'SYNC' | 'ANY' | (string & {});

export interface AccountInfo {
  readonly id: string;
}

export interface GetAuthTokenResult {
  readonly grantedScopes?: readonly string[];
  readonly token?: string;
}

export interface InvalidTokenDetails {
  readonly token: string;
}

export interface ProfileDetails {
  readonly accountStatus?: AccountStatus;
}

export interface ProfileUserInfo {
  readonly email: string;
  readonly id: string;
}

export interface TokenDetails {
  readonly account?: AccountInfo;
  readonly enableGranularPermissions?: boolean;
  readonly interactive?: boolean;
  readonly scopes?: readonly string[];
}

export interface WebAuthFlowDetails {
  readonly abortOnLoadForNonInteractive?: boolean;
  readonly interactive?: boolean;
  readonly timeoutMsForNonInteractive?: number;
  readonly url: string;
}

export interface IdentityApi {
  clearAllCachedAuthTokens(): Promise<void>;
  getAccounts(): Promise<AccountInfo[]>;
  getAuthToken(details?: TokenDetails): Promise<GetAuthTokenResult>;
  getProfileUserInfo(
    details?: ProfileDetails,
  ): Promise<ProfileUserInfo>;
  getRedirectURL(path?: string): string;
  launchWebAuthFlow(
    details: WebAuthFlowDetails,
  ): Promise<string | undefined>;
  removeCachedAuthToken(details: InvalidTokenDetails): Promise<void>;
  readonly onSignInChanged: BrowserEvent<
    (account: AccountInfo, signedIn: boolean) => void
  >;
}
