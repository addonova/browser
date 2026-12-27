import type { BrowserAdapter } from '../../adapters/types.ts';
import type { StorageAreaName } from '../../types/storage.ts';
import { normalizeBrowserApiError } from '../../shared/errors.ts';
import { readProperty } from '../../shared/objects.ts';
import { callbackToPromise } from '../../shared/promises.ts';
import { callAsync } from '../helpers.ts';

declare const chrome: { readonly storage?: unknown } | undefined;
declare const browser: { readonly storage?: unknown } | undefined;

type AnyFunction = (...values: unknown[]) => unknown;

export interface NativeStorageBackend {
  readonly api: unknown;
  readonly namespace: unknown;
  readonly callbackBased: boolean;
}

export function readNativeStorageBackend(
  adapter: BrowserAdapter,
): NativeStorageBackend | undefined {
  let api: unknown;

  try {
    api = adapter.api;
  } catch {
    return undefined;
  }

  if (typeof __ADDONOVA_BROWSER__ !== 'undefined') {
    if (__ADDONOVA_BROWSER__ === 'firefox') {
      if (
        typeof browser === 'undefined' ||
        api !== browser ||
        browser.storage === undefined
      ) {
        return undefined;
      }

      return { api: browser, namespace: browser.storage, callbackBased: false };
    }

    if (
      typeof chrome === 'undefined' ||
      api !== chrome ||
      chrome.storage === undefined
    ) {
      return undefined;
    }

    return { api: chrome, namespace: chrome.storage, callbackBased: true };
  }

  if (
    typeof browser !== 'undefined' &&
    api === browser &&
    browser.storage !== undefined
  ) {
    return { api: browser, namespace: browser.storage, callbackBased: false };
  }

  if (
    typeof chrome !== 'undefined' &&
    api === chrome &&
    chrome.storage !== undefined
  ) {
    return { api: chrome, namespace: chrome.storage, callbackBased: true };
  }

  return undefined;
}

export function readStorageAreaConstant(
  adapter: BrowserAdapter,
  area: StorageAreaName,
  name: string,
): number | undefined {
  const backend = readNativeStorageBackend(adapter);
  const namespace = backend?.namespace ?? adapter.namespace('storage');
  const value = readProperty(readProperty(namespace, area), name);

  return typeof value === 'number' ? value : undefined;
}

export function callStorageMethod<Result>(
  adapter: BrowserAdapter,
  area: StorageAreaName,
  method: string,
  args: readonly unknown[],
): Promise<Result> {
  const backend = readNativeStorageBackend(adapter);
  const api = `storage.${area}.${method}`;

  if (backend !== undefined) {
    const storageArea = readProperty(backend.namespace, area);
    const target = readProperty(storageArea, method);

    if (typeof target === 'function') {
      const callable = target as AnyFunction;

      if (backend.callbackBased) {
        return callbackToPromise<Result>(
          (callback) => {
            callable.call(storageArea, ...args, callback);
          },
          { scope: backend.api, api },
        );
      }

      try {
        return Promise.resolve(
          callable.call(storageArea, ...args) as
            | Result
            | PromiseLike<Result>,
        ).catch((error: unknown) => {
          throw normalizeBrowserApiError(error, { api });
        });
      } catch (error) {
        return Promise.reject(normalizeBrowserApiError(error, { api }));
      }
    }
  }

  return callAsync<Result>(
    adapter,
    ['storage', area, method],
    ...args,
  );
}
