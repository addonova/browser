import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  DomainOptions,
  PublicSuffixApi,
} from '../../types/public-suffix.ts';
import { callSync } from '../helpers.ts';
import { withPublicSuffixNativeNamespace } from '../native-namespaces.ts';

export function createPublicSuffixApi(
  adapter: BrowserAdapter,
): PublicSuffixApi {
  adapter = withPublicSuffixNativeNamespace(adapter);
  return {
    getDomain(
      hostname: string,
      options?: DomainOptions,
    ): string | undefined {
      return options === undefined
        ? callSync<string | undefined>(adapter, ['publicSuffix', 'getDomain'], hostname)
        : callSync<string | undefined>(
            adapter,
            ['publicSuffix', 'getDomain'],
            hostname,
            options,
          );
    },
    getKnownSuffix(hostname: string): string | undefined {
      return callSync<string | undefined>(
        adapter,
        ['publicSuffix', 'getKnownSuffix'],
        hostname,
      );
    },
    isKnownSuffix(hostname: string): boolean {
      return callSync<boolean>(
        adapter,
        ['publicSuffix', 'isKnownSuffix'],
        hostname,
      );
    },
  };
}

export type {
  DomainEncoding,
  DomainOptions,
  PublicSuffixApi,
} from '../../types/public-suffix.ts';
