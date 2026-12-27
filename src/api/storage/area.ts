import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  SetAccessLevelOptions,
  StorageArea,
  StorageAreaName,
  StorageItems,
  StorageKeys,
} from '../../types/storage.ts';
import { requireEvent } from '../helpers.ts';
import {
  callStorageMethod,
  readStorageAreaConstant,
} from './native.ts';

const AREA_CONSTANTS: Record<StorageAreaName, readonly string[]> = {
  local: ['QUOTA_BYTES'],
  sync: [
    'MAX_ITEMS',
    'MAX_WRITE_OPERATIONS_PER_HOUR',
    'MAX_WRITE_OPERATIONS_PER_MINUTE',
    'MAX_SUSTAINED_WRITE_OPERATIONS_PER_MINUTE',
    'QUOTA_BYTES',
    'QUOTA_BYTES_PER_ITEM',
  ],
  session: ['QUOTA_BYTES'],
  managed: [],
};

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

  const storageArea = {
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
    getKeys(): Promise<string[]> {
      return callStorageMethod<string[]>(adapter, area, 'getKeys', []);
    },
    setAccessLevel(accessOptions: SetAccessLevelOptions): Promise<void> {
      return callStorageMethod<void>(adapter, area, 'setAccessLevel', [
        accessOptions,
      ]);
    },
    get onChanged() {
      return requireEvent<StorageArea<T>['onChanged']>(adapter, [
        'storage',
        area,
        'onChanged',
      ]);
    },
  } as StorageArea<T>;

  for (const name of AREA_CONSTANTS[area]) {
    Object.defineProperty(storageArea, name, {
      get: () => readStorageAreaConstant(adapter, area, name),
      enumerable: true,
      configurable: true,
    });
  }

  return storageArea;
}
