import type { BrowserAdapter } from '../adapters/types.ts';
import type {
  ApiAvailability,
  CapabilityQuery,
} from '../shared/capabilities.ts';

type NamespaceReader = () => unknown;

export function withNativeNamespace(
  adapter: BrowserAdapter,
  name: string,
  readBrowser: NamespaceReader,
  readChrome: NamespaceReader,
): BrowserAdapter {
  let api: unknown;

  try {
    api = adapter.api;
  } catch {
    return adapter;
  }

  let native: unknown;

  if (typeof browser !== 'undefined' && api === browser) {
    native = readBrowser();
  } else if (typeof chrome !== 'undefined' && api === chrome) {
    native = readChrome();
  }

  if (native === undefined) {
    return adapter;
  }

  return {
    get target() {
      return adapter.target;
    },
    get engine() {
      return adapter.engine;
    },
    get manifestVersion() {
      return adapter.manifestVersion;
    },
    get callbackBased() {
      return adapter.callbackBased;
    },
    get api() {
      return adapter.api;
    },
    namespace<T = unknown>(requested: string): T | undefined {
      return requested === name
        ? (native as T)
        : adapter.namespace<T>(requested);
    },
    supports(query: CapabilityQuery): boolean {
      return adapter.supports(query);
    },
    availability(query: CapabilityQuery): ApiAvailability {
      return adapter.availability(query);
    },
  };
}
