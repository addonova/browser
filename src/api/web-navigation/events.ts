import type { BrowserAdapter } from '../../adapters/types.ts';
import type { WebNavigationApi } from '../../types/web-navigation.ts';
import { defineEventGetters } from '../helpers.ts';

export type WebNavigationEvents = Pick<
  WebNavigationApi,
  | 'onBeforeNavigate'
  | 'onCommitted'
  | 'onCompleted'
  | 'onCreatedNavigationTarget'
  | 'onDOMContentLoaded'
  | 'onErrorOccurred'
  | 'onHistoryStateUpdated'
  | 'onReferenceFragmentUpdated'
  | 'onTabReplaced'
>;

export function createWebNavigationEvents(
  adapter: BrowserAdapter,
): WebNavigationEvents {
  return defineEventGetters<WebNavigationApi, keyof WebNavigationEvents>(
    adapter,
    ['webNavigation'],
    [
      'onBeforeNavigate',
      'onCommitted',
      'onDOMContentLoaded',
      'onCompleted',
      'onErrorOccurred',
      'onCreatedNavigationTarget',
      'onReferenceFragmentUpdated',
      'onHistoryStateUpdated',
      'onTabReplaced',
    ],
  );
}
