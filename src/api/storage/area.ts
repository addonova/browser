import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  StorageArea,
  StorageAreaName,
  StorageItems,
  StorageKeys,
} from '../../types/storage.ts';
import { callStorageMethod } from './native.ts';

export function createStorageArea<
  T extends StorageItems = StorageItems,
>(
  adapter: BrowserAdapter,
  area: StorageAreaName,
): StorageArea<T> {
  const get = ((keys?: unknown): Promise<StorageItems> =>
    keys === undefined
      ? callStorageMethod<StorageItems>(adapter, area, 'get', [])
      : callStorageMethod<StorageItems>(adapter, area, 'get', [keys])) as
    unknown as StorageArea<T>['get'];

  return {
    get,
    set(items: Partial<T> | StorageItems): Promise<void> {
      return callStorageMethod<void>(adapter, area, 'set', [items]);
    },
    remove(
      keys:
        | keyof T
        | readonly (keyof T)[]
        | StorageKeys
        | null,
    ): Promise<void> {
      return callStorageMethod<void>(adapter, area, 'remove', [keys]);
    },
    clear(): Promise<void> {
      return callStorageMethod<void>(adapter, area, 'clear', []);
    },
    getBytesInUse(keys?: StorageKeys | null): Promise<number> {
      return keys === undefined || keys === null
        ? callStorageMethod<number>(adapter, area, 'getBytesInUse', [])
        : callStorageMethod<number>(adapter, area, 'getBytesInUse', [keys]);
    },
  };
}
