import type { BrowserAdapter } from '../../adapters/types.ts';
import type { IdentityApi } from '../../types/identity.ts';
import { defineEventGetters } from '../helpers.ts';

export type IdentityEvents = Pick<IdentityApi, 'onSignInChanged'>;

export function createIdentityEvents(
  adapter: BrowserAdapter,
): IdentityEvents {
  return defineEventGetters<IdentityApi, keyof IdentityEvents>(
    adapter,
    ['identity'],
    ['onSignInChanged'],
  );
}
