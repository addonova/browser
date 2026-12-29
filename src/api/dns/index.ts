import type { BrowserAdapter } from '../../adapters/types.ts';
import type { DnsApi, DnsResolveResult } from '../../types/dns.ts';
import { callAsync } from '../helpers.ts';
import { withDnsNativeNamespace } from '../native-namespaces.ts';

export function createDnsApi(adapter: BrowserAdapter): DnsApi {
  adapter = withDnsNativeNamespace(adapter);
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

export type {
  DnsApi,
  DnsRecord,
  DnsResolveFlag,
  DnsResolveResult,
  ResolveCallbackResolveInfo,
} from '../../types/dns.ts';
