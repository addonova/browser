import { afterEach, describe, expect, it } from '@guchho/test';

import type { BrowserAdapter } from '../../src/adapters/types.ts';
import { callAsync } from '../../src/api/helpers.ts';
import { withStorageNativeNamespace } from '../../src/api/native-namespaces.ts';
import { createStorageApi } from '../../src/api/storage/index.ts';
import { BrowserApiError } from '../../src/shared/errors.ts';
import {
  createCallbackMethod,
  createPromiseMethod,
} from '../helpers/fakes.ts';

function createAdapter(
  api: unknown,
  callbackBased = true,
): BrowserAdapter {
  return {
    target: callbackBased ? 'chrome' : 'firefox',
    engine: callbackBased ? 'chromium' : 'gecko',
    manifestVersion: 3,
    callbackBased,
    api,
    namespace<T = unknown>(name: string): T | undefined {
      return (api as Record<string, unknown>)[name] as T | undefined;
    },
    supports(): boolean {
      return true;
    },
    availability() {
      return { namespace: 'storage', available: true };
    },
  };
}

function setGlobal(name: 'chrome' | 'browser', value: unknown): void {
  (globalThis as Record<string, unknown>)[name] = value;
}

function removeGlobals(): void {
  delete (globalThis as Record<string, unknown>).chrome;
  delete (globalThis as Record<string, unknown>).browser;
}

afterEach(() => {
  removeGlobals();
});

describe('native storage namespace selection', () => {
  it('ignores injected adapters that do not use the global API', async () => {
    setGlobal('chrome', {
      storage: { local: { get: createCallbackMethod({ key: 'global' }) } },
    });

    const injected = {
      storage: { local: { get: createCallbackMethod({ key: 'injected' }) } },
    };
    const adapter = createAdapter(injected);

    expect(withStorageNativeNamespace(adapter).namespace('storage')).toBe(
      injected.storage,
    );
    await expect(
      createStorageApi(adapter).local.get('key'),
    ).resolves.toEqual({ key: 'injected' });
  });

  it('returns the global Chrome namespace with callback semantics', () => {
    const chrome = {
      runtime: { id: 'test' },
      storage: { local: { get: createCallbackMethod({ key: 'value' }) } },
    };
    setGlobal('chrome', chrome);

    const adapter = withStorageNativeNamespace(createAdapter(chrome));

    expect(adapter.namespace('storage')).toBe(chrome.storage);
    expect(adapter.callbackBased).toBe(true);
  });

  it('returns the global browser namespace with promise semantics', () => {
    const browserApi = {
      runtime: { id: 'test' },
      storage: { local: { get: createPromiseMethod({ key: 'value' }) } },
    };
    setGlobal('browser', browserApi);

    const adapter = withStorageNativeNamespace(
      createAdapter(browserApi, false),
    );

    expect(adapter.namespace('storage')).toBe(browserApi.storage);
    expect(adapter.callbackBased).toBe(false);
  });

  it('prefers the browser namespace when both globals are present', () => {
    const browserApi = {
      storage: { local: { get: createPromiseMethod({ key: 'browser' }) } },
    };
    const chrome = {
      storage: { local: { get: createCallbackMethod({ key: 'chrome' }) } },
    };
    setGlobal('browser', browserApi);
    setGlobal('chrome', chrome);

    const adapter = withStorageNativeNamespace(
      createAdapter(browserApi, false),
    );

    expect(adapter.namespace('storage')).toBe(browserApi.storage);
    expect(adapter.callbackBased).toBe(false);
  });

  it('ignores a global API without a storage namespace', () => {
    const chrome = { runtime: { id: 'test' } };
    setGlobal('chrome', chrome);

    const adapter = createAdapter(chrome);

    expect(withStorageNativeNamespace(adapter)).toBe(adapter);
    expect(adapter.namespace('storage')).toBeUndefined();
  });

  it('delegates other namespaces to the underlying adapter', () => {
    const tabs = { query: () => Promise.resolve([]) };
    const chrome = { storage: { local: {} }, tabs };
    setGlobal('chrome', chrome);

    const adapter = withStorageNativeNamespace(createAdapter(chrome));

    expect(adapter.namespace('tabs')).toBe(tabs);
  });
});

describe('storage calls through the shared pipeline', () => {
  it('runs Chrome storage methods through callbacks', async () => {
    const calls: unknown[][] = [];
    const chrome = {
      runtime: { id: 'test' },
      storage: {
        local: {
          get: createCallbackMethod({ key: 'value' }, calls),
        },
      },
    };
    setGlobal('chrome', chrome);

    const storage = createStorageApi(createAdapter(chrome));

    await expect(storage.local.get('key')).resolves.toEqual({ key: 'value' });
    expect(calls).toEqual([['key']]);
  });

  it('runs browser storage methods through promises', async () => {
    const calls: unknown[][] = [];
    const browserApi = {
      runtime: { id: 'test' },
      storage: {
        local: {
          get: createPromiseMethod({ key: 'browser' }, calls),
        },
      },
    };
    setGlobal('browser', browserApi);

    const storage = createStorageApi(createAdapter(browserApi, false));

    await expect(storage.local.get('key')).resolves.toEqual({
      key: 'browser',
    });
    expect(calls).toEqual([['key']]);
  });

  it('falls back to an injected adapter when no native global is present', async () => {
    const calls: unknown[][] = [];
    const injected = {
      storage: {
        local: {
          get: createCallbackMethod({ key: 'injected' }, calls),
        },
      },
    };

    const storage = createStorageApi(createAdapter(injected));

    await expect(storage.local.get('key')).resolves.toEqual({
      key: 'injected',
    });
    expect(calls).toEqual([['key']]);
  });

  it('wraps Chrome runtime.lastError failures', async () => {
    const chrome = {
      runtime: {
        id: 'test',
        lastError: { message: 'The storage backend failed.' },
      },
      storage: {
        local: {
          get: (_keys: unknown, callback: () => void) => {
            callback();
          },
        },
      },
    };
    setGlobal('chrome', chrome);

    const storage = createStorageApi(createAdapter(chrome));

    let caught: unknown;

    try {
      await storage.local.get('key');
    } catch (error) {
      caught = error;
    }

    expect(caught).toBeInstanceOf(BrowserApiError);
    expect((caught as BrowserApiError).code).toBe('BROWSER_API_FAILED');
    expect((caught as BrowserApiError).api).toBe('storage.local.get');
  });

  it('normalizes rejected promises into typed errors', async () => {
    const cause = new Error('promise failed');
    const browserApi = {
      runtime: { id: 'test' },
      storage: {
        local: {
          get: () => Promise.reject(cause),
        },
      },
    };
    setGlobal('browser', browserApi);

    const storage = createStorageApi(createAdapter(browserApi, false));

    let caught: unknown;

    try {
      await storage.local.get('key');
    } catch (error) {
      caught = error;
    }

    expect(caught).toBeInstanceOf(BrowserApiError);
    expect((caught as BrowserApiError).code).toBe('BROWSER_API_FAILED');
    expect((caught as BrowserApiError).message).toBe('promise failed');
    expect((caught as BrowserApiError).api).toBe('storage.local.get');
    expect((caught as BrowserApiError).cause).toBe(cause);
  });

  it('classifies rejected permission errors', async () => {
    const browserApi = {
      runtime: { id: 'test' },
      storage: {
        local: {
          get: () => Promise.reject(new Error('Permission denied')),
        },
      },
    };
    setGlobal('browser', browserApi);

    const storage = createStorageApi(createAdapter(browserApi, false));

    let caught: unknown;

    try {
      await storage.local.get('key');
    } catch (error) {
      caught = error;
    }

    expect(caught).toBeInstanceOf(BrowserApiError);
    expect((caught as BrowserApiError).code).toBe(
      'BROWSER_PERMISSION_DENIED',
    );
  });

  it('throws a typed error for an unavailable area or method', async () => {
    const chrome = {
      runtime: { id: 'test' },
      storage: {
        local: { get: createCallbackMethod({}) },
      },
    };
    setGlobal('chrome', chrome);

    const storage = createStorageApi(createAdapter(chrome));

    let areaError: unknown;

    try {
      await storage.managed.get();
    } catch (error) {
      areaError = error;
    }

    expect(areaError).toBeInstanceOf(BrowserApiError);
    expect((areaError as BrowserApiError).code).toBe(
      'BROWSER_UNSUPPORTED_API',
    );
    expect((areaError as BrowserApiError).api).toBe('storage.managed.get');

    let methodError: unknown;

    try {
      await callAsync(
        withStorageNativeNamespace(createAdapter(chrome)),
        ['storage', 'local', 'missing'],
      );
    } catch (error) {
      methodError = error;
    }

    expect(methodError).toBeInstanceOf(BrowserApiError);
    expect((methodError as BrowserApiError).code).toBe(
      'BROWSER_UNSUPPORTED_API',
    );
    expect((methodError as BrowserApiError).api).toBe('storage.local.missing');
  });

  it('reads quota constants through the native namespace', () => {
    const chrome = {
      runtime: { id: 'test' },
      storage: {
        local: { QUOTA_BYTES: 10485760 },
        sync: { MAX_ITEMS: 512 },
      },
    };
    setGlobal('chrome', chrome);

    const storage = createStorageApi(createAdapter(chrome));

    expect(storage.local.QUOTA_BYTES).toBe(10485760);
    expect(storage.sync.MAX_ITEMS).toBe(512);
    expect(storage.sync.QUOTA_BYTES).toBeUndefined();
  });

  it('reads getBytesInUse through the native namespace', async () => {
    const calls: unknown[][] = [];
    const chrome = {
      runtime: { id: 'test' },
      storage: {
        local: {
          getBytesInUse: createCallbackMethod(42, calls),
        },
      },
    };
    setGlobal('chrome', chrome);

    const storage = createStorageApi(createAdapter(chrome));

    await expect(storage.getBytesInUse('local', ['key'])).resolves.toBe(42);
    expect(calls).toHaveLength(1);
  });
});
