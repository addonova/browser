import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  BrowsingDataApi,
  BrowsingDataSettingsResult,
  DataTypeSet,
  RemovalOptions,
} from '../../types/browsing-data.ts';
import { callAsync } from '../helpers.ts';

const REMOVAL_METHODS = [
  'removeAppcache',
  'removeCache',
  'removeCacheStorage',
  'removeCookies',
  'removeDownloads',
  'removeFileSystems',
  'removeFormData',
  'removeHistory',
  'removeIndexedDB',
  'removeLocalStorage',
  'removePasswords',
  'removePluginData',
  'removeServiceWorkers',
  'removeWebSQL',
] as const;

type RemovalMethod = (typeof REMOVAL_METHODS)[number];

type RemovalImplementations = {
  readonly [Method in RemovalMethod]: (
    options: RemovalOptions,
  ) => Promise<void>;
};

function createRemovalImplementations(
  adapter: BrowserAdapter,
): RemovalImplementations {
  const result = {} as Record<RemovalMethod, (options: RemovalOptions) => Promise<void>>;

  for (const method of REMOVAL_METHODS) {
    result[method] = (options: RemovalOptions) =>
      callAsync<void>(adapter, ['browsingData', method], options);
  }

  return result as RemovalImplementations;
}

export function createBrowsingDataApi(
  adapter: BrowserAdapter,
): BrowsingDataApi {
  return {
    remove(
      options: RemovalOptions,
      dataToRemove: DataTypeSet,
    ): Promise<void> {
      return callAsync<void>(
        adapter,
        ['browsingData', 'remove'],
        options,
        dataToRemove,
      );
    },
    ...createRemovalImplementations(adapter),
    settings(): Promise<BrowsingDataSettingsResult> {
      return callAsync<BrowsingDataSettingsResult>(
        adapter,
        ['browsingData', 'settings'],
      );
    },
  };
}

export type {
  BrowsingDataApi,
  BrowsingDataSettingsResult,
  DataTypeSet,
  OriginTypes,
  RemovalOptions,
} from '../../types/browsing-data.ts';
