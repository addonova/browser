import type { BrowserAdapter } from '../../adapters/types.ts';
import type { IdentityApi, ProfileDetails, ProfileUserInfo } from '../../types/identity.ts';
import { callAsync } from '../helpers.ts';

export type IdentityProfile = Pick<IdentityApi, 'getProfileUserInfo'>;

export function createIdentityProfile(
  adapter: BrowserAdapter,
): IdentityProfile {
  return {
    getProfileUserInfo(
      details?: ProfileDetails,
    ): Promise<ProfileUserInfo> {
      return callAsync<ProfileUserInfo>(
        adapter,
        ['identity', 'getProfileUserInfo'],
        details,
      );
    },
  };
}
