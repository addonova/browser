export type DnsResolveFlag =
  | 'allow_name_collisions'
  | 'bypass_cache'
  | 'canonical_name'
  | 'disable_ipv4'
  | 'disable_ipv6'
  | 'disable_trr'
  | 'offline'
  | 'priority_low'
  | 'priority_medium'
  | 'speculate';

export interface ResolveCallbackResolveInfo {
  readonly address?: string;
  readonly resultCode: number;
}

export interface DnsRecord {
  readonly addresses: readonly string[];
  readonly canonicalName?: string;
  readonly isTRR?: boolean;
}

export type DnsResolveResult = ResolveCallbackResolveInfo | DnsRecord;

export interface DnsApi {
  resolve(
    hostname: string,
    flags?: readonly DnsResolveFlag[],
  ): Promise<DnsResolveResult>;
}
