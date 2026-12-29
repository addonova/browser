import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  BrowsingDataApi,
  BrowsingDataSettingsResult,
  DataTypeSet,
  RemovalOptions,
} from '../../types/browsing-data.ts';
import { callAsync, composeApi } from '../helpers.ts';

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

type RemovalImplementations = Pick<BrowsingDataApi, RemovalMethod>;

export type BrowsingDataMethods = Pick<
  BrowsingDataApi,
  'remove' | 'settings' | RemovalMethod
>;

function createRemovalImplementations(
  adapter: BrowserAdapter,
): RemovalImplementations {
  const result = {} as Record<
    RemovalMethod,
    (options: RemovalOptions) => Promise<void>
  >;

  for (const method of REMOVAL_METHODS) {
    result[method] = (options: RemovalOptions) =>
      callAsync<void>(adapter, ['browsingData', method], options);
  }

  return result as RemovalImplementations;
}

export function createBrowsingDataMethods(
  adapter: BrowserAdapter,
): BrowsingDataMethods {
  return composeApi(
    {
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
      settings(): Promise<BrowsingDataSettingsResult> {
        return callAsync<BrowsingDataSettingsResult>(
          adapter,
          ['browsingData', 'settings'],
        );
      },
    },
    createRemovalImplementations(adapter),
  );
}
