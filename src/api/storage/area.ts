import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  SetAccessLevelOptions,
  StorageArea,
  StorageAreaName,
  StorageItems,
  StorageKeys,
} from '../../types/storage.ts';
import {
  callAsync,
  readNamespaceConstant,
  requireEvent,
} from '../helpers.ts';
import { withStorageNativeNamespace } from '../native-namespaces.ts';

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
  adapter = withStorageNativeNamespace(adapter);

  const get = ((keys?: unknown): Promise<StorageItems> =>
    keys === undefined
      ? callAsync<StorageItems>(adapter, ['storage', area, 'get'])
      : callAsync<StorageItems>(adapter, ['storage', area, 'get'], keys)) as
    unknown as StorageArea<T>['get'];

  const storageArea = {
    get,
    set(items: Partial<T> | StorageItems): Promise<void> {
      return callAsync<void>(adapter, ['storage', area, 'set'], items);
    },
    remove(
      keys:
        | keyof T
        | readonly (keyof T)[]
        | StorageKeys
        | null,
    ): Promise<void> {
      return callAsync<void>(adapter, ['storage', area, 'remove'], keys);
    },
    clear(): Promise<void> {
      return callAsync<void>(adapter, ['storage', area, 'clear']);
    },
    getBytesInUse(keys?: StorageKeys | null): Promise<number> {
      return keys === undefined || keys === null
        ? callAsync<number>(adapter, ['storage', area, 'getBytesInUse'])
        : callAsync<number>(
            adapter,
            ['storage', area, 'getBytesInUse'],
            keys,
          );
    },
    getKeys(): Promise<string[]> {
      return callAsync<string[]>(adapter, ['storage', area, 'getKeys']);
    },
    setAccessLevel(accessOptions: SetAccessLevelOptions): Promise<void> {
      return callAsync<void>(
        adapter,
        ['storage', area, 'setAccessLevel'],
        accessOptions,
      );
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
      get: () =>
        readNamespaceConstant<number | undefined>(adapter, [
          'storage',
          area,
          name,
        ]),
      enumerable: true,
      configurable: true,
    });
  }

  return storageArea;
}
