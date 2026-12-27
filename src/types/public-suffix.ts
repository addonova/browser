export type DomainEncoding = 'punycode' | 'display';

export interface DomainOptions {
  readonly allowIPAddress?: boolean;
  readonly allowPlainSuffix?: boolean;
  readonly allowUnknownSuffix?: boolean;
  readonly encoding?: DomainEncoding;
}

export interface PublicSuffixApi {
  getDomain(hostname: string, options?: DomainOptions): string | undefined;
  getKnownSuffix(hostname: string): string | undefined;
  isKnownSuffix(hostname: string): boolean;
}
