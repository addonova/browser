import type { BrowserAdapter } from '../../adapters/types.ts';
import type { ContextMenusApi } from '../../types/context-menus.ts';
import { readNamespaceConstant } from '../helpers.ts';

export type ContextMenusConstants = Pick<
  ContextMenusApi,
  'ACTION_MENU_TOP_LEVEL_LIMIT'
>;

export function createContextMenusConstants(
  adapter: BrowserAdapter,
): ContextMenusConstants {
  return {
    get ACTION_MENU_TOP_LEVEL_LIMIT(): number | undefined {
      return readNamespaceConstant<number>(adapter, [
        'contextMenus',
        'ACTION_MENU_TOP_LEVEL_LIMIT',
      ]);
    },
  };
}
