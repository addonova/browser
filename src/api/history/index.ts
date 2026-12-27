import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  HistoryApi,
  HistoryDeleteRange,
  HistoryItem,
  HistorySearchQuery,
  UrlDetails,
  VisitItem,
} from '../../types/history.ts';
import {
  callAsync,
  requireEvent,
} from '../helpers.ts';

export function createHistoryApi(adapter: BrowserAdapter): HistoryApi {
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
    get onVisited() {
      return requireEvent<
        HistoryApi['onVisited']
      >(adapter, ['history', 'onVisited']);
    },
    get onVisitRemoved() {
      return requireEvent<
        HistoryApi['onVisitRemoved']
      >(adapter, ['history', 'onVisitRemoved']);
    },
  };
}

export type {
  HistoryApi,
  HistoryDeleteRange,
  HistoryItem,
  HistorySearchQuery,
  HistoryTransitionType,
  HistoryVisitRemoved,
  UrlDetails,
  VisitItem,
} from '../../types/history.ts';
