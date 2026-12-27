import type { BrowserAdapter } from '../../adapters/types.ts';
import type { ProxyApi, ProxyConfig } from '../../types/proxy.ts';
import { createChromeSetting } from '../chrome-setting.ts';
import { requireEvent } from '../helpers.ts';

export function createProxyApi(adapter: BrowserAdapter): ProxyApi {
  return {
    settings: createChromeSetting<ProxyConfig>(adapter, ['proxy', 'settings']),
    get onProxyError() {
      return requireEvent<ProxyApi['onProxyError']>(adapter, [
        'proxy',
        'onProxyError',
      ]);
    },
  };
}
