import type { BrowserAdapter } from '../../adapters/types.ts';
import type { HistoryApi } from '../../types/history.ts';
import { defineEventGetters } from '../helpers.ts';

export type HistoryEvents = Pick<
  HistoryApi,
  'onVisited' | 'onVisitRemoved'
>;

export function createHistoryEvents(
  adapter: BrowserAdapter,
): HistoryEvents {
  return defineEventGetters<HistoryApi, keyof HistoryEvents>(
    adapter,
    ['history'],
    ['onVisited', 'onVisitRemoved'],
  );
}
