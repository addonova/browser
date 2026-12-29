import type { BrowserAdapter } from '../../adapters/types.ts';
import type { ProxyApi, ProxyConfig } from '../../types/proxy.ts';
import { createChromeSetting } from '../chrome-setting.ts';
import { requireEvent } from '../helpers.ts';
import { withProxyNativeNamespace } from '../native-namespaces.ts';

export function createProxyApi(adapter: BrowserAdapter): ProxyApi {
  adapter = withProxyNativeNamespace(adapter);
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

export type {
  PacScript,
  ProxyApi,
  ProxyConfig,
  ProxyErrorDetails,
  ProxyMode,
  ProxyRules,
  ProxyScheme,
  ProxyServer,
} from '../../types/proxy.ts';
