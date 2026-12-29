import type { BrowserAdapter } from '../../adapters/types.ts';
import type { BrowsingDataApi } from '../../types/browsing-data.ts';
import { composeApi } from '../helpers.ts';
import { withBrowsingDataNativeNamespace } from '../native-namespaces.ts';
import { createBrowsingDataMethods } from './methods.ts';

export function createBrowsingDataApi(
  adapter: BrowserAdapter,
): BrowsingDataApi {
  const nativeAdapter = withBrowsingDataNativeNamespace(adapter);

  return composeApi(createBrowsingDataMethods(nativeAdapter));
}

export { createBrowsingDataMethods } from './methods.ts';

export type {
  BrowsingDataApi,
  BrowsingDataSettingsResult,
  DataTypeSet,
  OriginTypes,
  RemovalOptions,
} from '../../types/browsing-data.ts';
