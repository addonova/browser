import type { BrowserAdapter } from '../../adapters/types.ts';
import type { MostVisitedURL, TopSitesApi } from '../../types/top-sites.ts';
import { callAsync } from '../helpers.ts';
import { withTopSitesNativeNamespace } from '../native-namespaces.ts';

export function createTopSitesApi(adapter: BrowserAdapter): TopSitesApi {
  adapter = withTopSitesNativeNamespace(adapter);
  return {
    get(): Promise<MostVisitedURL[]> {
      return callAsync<MostVisitedURL[]>(adapter, ['topSites', 'get']);
    },
  };
}

export type {
  MostVisitedURL,
  TopSitesApi,
} from '../../types/top-sites.ts';
