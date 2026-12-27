import type { BrowserEvent } from '../shared/events.ts';

export type CookieSameSite =
  | 'no_restriction'
  | 'lax'
  | 'strict'
  | 'unspecified'
  | string;

export type OnChangedCause =
  | 'evicted'
  | 'expired'
  | 'explicit'
  | 'deleted'
  | 'overwrite'
  | 'imported'
  | 'force_expired'
  | (string & {});

export type SameSiteStatus = CookieSameSite;

export interface FrameDetails {
  readonly frameId: number;
  readonly tabId: number;
}

export interface CookiePartitionKey {
  readonly topLevelSite?: string;
  readonly hasCrossSiteAncestor?: boolean;
  readonly [key: string]: unknown;
}

export type CookiePartitionKeyValue =
  | CookiePartitionKey
  | Readonly<Record<string, unknown>>;

export interface CookieStore {
  readonly id: string;
  readonly tabIds: readonly number[];
  readonly incognito?: boolean;
  readonly [key: string]: unknown;
}

export interface Cookie {
  readonly name: string;
  readonly value: string;
  readonly domain: string;
  readonly hostOnly: boolean;
  readonly path: string;
  readonly secure: boolean;
  readonly httpOnly: boolean;
  readonly session: boolean;
  readonly sameSite: CookieSameSite;
  readonly expirationDate?: number;
  readonly storeId?: string;
  readonly partitionKey?: CookiePartitionKeyValue;
  readonly [key: string]: unknown;
}

export interface CookieDetails {
  readonly url: string;
  readonly name?: string;
  readonly storeId?: string;
  readonly partitionKey?: CookiePartitionKeyValue;
}

export interface CookieGetAllDetails {
  readonly url?: string;
  readonly domain?: string;
  readonly name?: string;
  readonly path?: string;
  readonly secure?: boolean;
  readonly session?: boolean;
  readonly storeId?: string;
  readonly partitionKey?: CookiePartitionKeyValue;
}

export interface CookieSetDetails extends CookieDetails {
  readonly value: string;
  readonly domain?: string;
  readonly path?: string;
  readonly secure?: boolean;
  readonly httpOnly?: boolean;
  readonly expirationDate?: number;
  readonly sameSite?: CookieSameSite;
}

export interface CookieChangeInfo {
  readonly removed: boolean;
  readonly cookie: Cookie;
  readonly cause: OnChangedCause;
}

export interface CookiesApi {
  get(details: CookieDetails): Promise<Cookie | null>;
  getAll(details: CookieGetAllDetails): Promise<Cookie[]>;
  set(details: CookieSetDetails): Promise<Cookie | null>;
  remove(details: CookieDetails): Promise<Cookie | null>;
  getAllCookieStores(): Promise<CookieStore[]>;
  getPartitionKey(
    frameDetails: FrameDetails,
  ): Promise<CookiePartitionKey | null>;
  readonly onChanged: BrowserEvent<
    (changeInfo: CookieChangeInfo) => void
  >;
}
