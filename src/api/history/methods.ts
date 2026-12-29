import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  HistoryApi,
  HistoryDeleteRange,
  HistoryItem,
  HistorySearchQuery,
  UrlDetails,
  VisitItem,
} from '../../types/history.ts';
import { callAsync } from '../helpers.ts';

export type HistoryMethods = Pick<
  HistoryApi,
  | 'addUrl'
  | 'deleteAll'
  | 'deleteRange'
  | 'deleteUrl'
  | 'getVisits'
  | 'search'
>;

export function createHistoryMethods(
  adapter: BrowserAdapter,
): HistoryMethods {
  return {
    addUrl(details: UrlDetails): Promise<void> {
      return callAsync<void>(adapter, ['history', 'addUrl'], details);
    },
    deleteAll(): Promise<void> {
      return callAsync<void>(adapter, ['history', 'deleteAll']);
    },
    deleteRange(range: HistoryDeleteRange): Promise<void> {
      return callAsync<void>(adapter, ['history', 'deleteRange'], range);
    },
    deleteUrl(details: UrlDetails): Promise<void> {
      return callAsync<void>(adapter, ['history', 'deleteUrl'], details);
    },
    getVisits(details: UrlDetails): Promise<VisitItem[]> {
      return callAsync<VisitItem[]>(
        adapter,
        ['history', 'getVisits'],
        details,
      );
    },
    search(query: HistorySearchQuery): Promise<HistoryItem[]> {
      return callAsync<HistoryItem[]>(adapter, ['history', 'search'], query);
    },
  };
}
