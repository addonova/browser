import type { BrowserAdapter } from '../../adapters/types.ts';
import type { HistoryApi } from '../../types/history.ts';
import { composeApi } from '../helpers.ts';
import { withHistoryNativeNamespace } from '../native-namespaces.ts';
import { createHistoryEvents } from './events.ts';
import { createHistoryMethods } from './methods.ts';

export function createHistoryApi(adapter: BrowserAdapter): HistoryApi {
  const nativeAdapter = withHistoryNativeNamespace(adapter);

  return composeApi(
    createHistoryMethods(nativeAdapter),
    createHistoryEvents(nativeAdapter),
  );
}

export { createHistoryEvents } from './events.ts';
export { createHistoryMethods } from './methods.ts';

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
