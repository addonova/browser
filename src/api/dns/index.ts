import type { BrowserAdapter } from '../../adapters/types.ts';
import type { DnsApi, DnsResolveResult } from '../../types/dns.ts';
import { callAsync } from '../helpers.ts';

export function createDnsApi(adapter: BrowserAdapter): DnsApi {
  return {
    resolve(
      hostname: string,
      flags?: readonly string[],
    ): Promise<DnsResolveResult> {
      return flags === undefined
        ? callAsync<DnsResolveResult>(adapter, ['dns', 'resolve'], hostname)
        : callAsync<DnsResolveResult>(
            adapter,
            ['dns', 'resolve'],
            hostname,
            flags,
          );
    },
  };
}
