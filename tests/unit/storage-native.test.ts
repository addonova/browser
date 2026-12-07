import { afterEach, describe, expect, it } from '@guchho/test';

import type { BrowserAdapter } from '../../src/adapters/types.ts';
import { createStorageApi } from '../../src/api/storage/index.ts';
import {
  callStorageMethod,
  readNativeStorageBackend,
} from '../../src/api/storage/native.ts';
import { BrowserApiError } from '../../src/shared/errors.ts';
import {
  createCallbackMethod,
  createPromiseMethod,
} from '../helpers/fakes.ts';

function createAdapter(api: unknown): BrowserAdapter {
  return {
    target: 'chrome',
    engine: 'chromium',
    manifestVersion: 3,
    callbackBased: true,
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

describe('native storage backend selection', () => {
  it('ignores injected adapters that do not use the global API', () => {
    setGlobal('chrome', {
      storage: { local: { get: createCallbackMethod({ key: 'value' }) } },
    });

    const injected = {
      storage: { local: { get: createCallbackMethod({ key: 'injected' }) } },
    };

    expect(readNativeStorageBackend(createAdapter(injected))).toBeUndefined();
  });

  it('returns the global Chrome namespace with callback semantics', () => {
    const chrome = {
      runtime: { id: 'test' },
      storage: { local: { get: createCallbackMethod({ key: 'value' }) } },
    };
    setGlobal('chrome', chrome);

    const backend = readNativeStorageBackend(createAdapter(chrome));

    expect(backend).toBeDefined();
    expect(backend?.callbackBased).toBe(true);
    expect(backend?.namespace).toBe(chrome.storage);
  });

  it('returns the global browser namespace with promise semantics', () => {
    const browserApi = {
      runtime: { id: 'test' },
      storage: { local: { get: createPromiseMethod({ key: 'value' }) } },
    };
    setGlobal('browser', browserApi);

    const backend = readNativeStorageBackend(createAdapter(browserApi));

    expect(backend).toBeDefined();
    expect(backend?.callbackBased).toBe(false);
    expect(backend?.namespace).toBe(browserApi.storage);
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

    const backend = readNativeStorageBackend(createAdapter(browserApi));

    expect(backend?.namespace).toBe(browserApi.storage);
    expect(backend?.callbackBased).toBe(false);
  });

  it('ignores a global API without a storage namespace', () => {
    const chrome = { runtime: { id: 'test' } };
    setGlobal('chrome', chrome);

    expect(readNativeStorageBackend(createAdapter(chrome))).toBeUndefined();
  });
});

describe('native storage calls', () => {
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

    const storage = createStorageApi(createAdapter(browserApi));

    await expect(storage.local.get('key')).resolves.toEqual({
      key: 'browser',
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

    const adapter = createAdapter(chrome);

    let caught: unknown;

    try {
      await callStorageMethod(adapter, 'local', 'get', ['key']);
    } catch (error) {
      caught = error;
    }

    expect(caught).toBeInstanceOf(BrowserApiError);
    expect((caught as BrowserApiError).code).toBe('BROWSER_API_FAILED');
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

    const adapter = createAdapter(browserApi);

    let caught: unknown;

    try {
      await callStorageMethod(adapter, 'local', 'get', ['key']);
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

    const adapter = createAdapter(browserApi);

    let caught: unknown;

    try {
      await callStorageMethod(adapter, 'local', 'get', ['key']);
    } catch (error) {
      caught = error;
    }

    expect(caught).toBeInstanceOf(BrowserApiError);
    expect((caught as BrowserApiError).code).toBe(
      'BROWSER_PERMISSION_DENIED',
    );
  });

  it('reads getBytesInUse through the static namespace', async () => {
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
