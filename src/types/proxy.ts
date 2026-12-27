import type { BrowserEvent } from '../shared/events.ts';
import type { ChromeSetting } from './types.ts';

export type ProxyMode =
  | 'direct'
  | 'auto_detect'
  | 'pac_script'
  | 'fixed_servers'
  | 'system';

export type ProxyScheme = 'http' | 'https' | 'quic' | 'socks4' | 'socks5';

export interface PacScript {
  readonly data?: string;
  readonly mandatory?: boolean;
  readonly url?: string;
}

export interface ProxyServer {
  readonly host: string;
  readonly port?: number;
  readonly scheme?: ProxyScheme;
}

export interface ProxyRules {
  readonly bypassList?: readonly string[];
  readonly fallbackProxy?: ProxyServer;
  readonly proxyForFtp?: ProxyServer;
  readonly proxyForHttp?: ProxyServer;
  readonly proxyForHttps?: ProxyServer;
  readonly singleProxy?: ProxyServer;
}

export interface ProxyConfig {
  readonly mode: ProxyMode;
  readonly pacScript?: PacScript;
  readonly rules?: ProxyRules;
}

export interface ProxyErrorDetails {
  readonly details?: string;
  readonly error: string;
  readonly fatal: boolean;
}

export interface ProxyApi {
  readonly settings: ChromeSetting<ProxyConfig>;
  readonly onProxyError: BrowserEvent<(details: ProxyErrorDetails) => void>;
}
