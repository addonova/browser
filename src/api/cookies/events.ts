import type { BrowserAdapter } from '../../adapters/types.ts';
import type { CookiesApi } from '../../types/cookies.ts';
import { defineEventGetters } from '../helpers.ts';

export type CookieEvents = Pick<CookiesApi, 'onChanged'>;

export function createCookieEvents(adapter: BrowserAdapter): CookieEvents {
  return defineEventGetters<CookiesApi, 'onChanged'>(
    adapter,
    ['cookies'],
    ['onChanged'],
  );
}
