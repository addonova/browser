import type { BrowserAdapter } from '../../adapters/types.ts';
import type { TabsApi } from '../../types/tabs.ts';
import { readNamespaceConstant } from '../helpers.ts';

export type TabConstants = Pick<
  TabsApi,
  | 'MAX_CAPTURE_VISIBLE_TAB_CALLS_PER_SECOND'
  | 'SPLIT_VIEW_ID_NONE'
  | 'TAB_ID_NONE'
  | 'TAB_INDEX_NONE'
>;

const target = ['tabs'] as const;

export function createTabConstants(adapter: BrowserAdapter): TabConstants {
  return {
    get MAX_CAPTURE_VISIBLE_TAB_CALLS_PER_SECOND() {
      return readNamespaceConstant<number>(adapter, [
        ...target,
        'MAX_CAPTURE_VISIBLE_TAB_CALLS_PER_SECOND',
      ]);
    },
    get SPLIT_VIEW_ID_NONE() {
      return readNamespaceConstant<number>(adapter, [
        ...target,
        'SPLIT_VIEW_ID_NONE',
      ]);
    },
    get TAB_ID_NONE() {
      return readNamespaceConstant<number>(adapter, [
        ...target,
        'TAB_ID_NONE',
      ]);
    },
    get TAB_INDEX_NONE() {
      return readNamespaceConstant<number>(adapter, [
        ...target,
        'TAB_INDEX_NONE',
      ]);
    },
  };
}
