import type { BrowserAdapter } from '../../adapters/types.ts';
import type { TabsApi } from '../../types/tabs.ts';
import { defineEventGetters } from '../helpers.ts';

export type TabEvents = Pick<
  TabsApi,
  | 'onActivated'
  | 'onAttached'
  | 'onCreated'
  | 'onDetached'
  | 'onHighlighted'
  | 'onMoved'
  | 'onRemoved'
  | 'onReplaced'
  | 'onUpdated'
  | 'onZoomChange'
>;

export function createTabEvents(adapter: BrowserAdapter): TabEvents {
  return defineEventGetters<TabsApi, keyof TabEvents>(adapter, ['tabs'], [
    'onCreated',
    'onUpdated',
    'onRemoved',
    'onActivated',
    'onAttached',
    'onDetached',
    'onHighlighted',
    'onMoved',
    'onReplaced',
    'onZoomChange',
  ]);
}
