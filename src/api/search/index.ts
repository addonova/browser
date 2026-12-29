import type { BrowserAdapter } from '../../adapters/types.ts';
import type { SearchApi, SearchQueryInfo } from '../../types/search.ts';
import { callAsync } from '../helpers.ts';
import { withSearchNativeNamespace } from '../native-namespaces.ts';

export function createSearchApi(adapter: BrowserAdapter): SearchApi {
  adapter = withSearchNativeNamespace(adapter);
  return {
    query(queryInfo: SearchQueryInfo): Promise<void> {
      return callAsync<void>(adapter, ['search', 'query'], queryInfo);
    },
  };
}

export type {
  SearchApi,
  SearchDisposition,
  SearchQueryInfo,
} from '../../types/search.ts';
