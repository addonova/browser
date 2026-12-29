import type { BrowserAdapter } from '../../adapters/types.ts';
import type { ContextMenusApi } from '../../types/context-menus.ts';
import { defineEventGetters } from '../helpers.ts';

export type ContextMenusEvents = Pick<ContextMenusApi, 'onClicked'>;

export function createContextMenusEvents(
  adapter: BrowserAdapter,
): ContextMenusEvents {
  return defineEventGetters<ContextMenusApi, keyof ContextMenusEvents>(
    adapter,
    ['contextMenus'],
    ['onClicked'],
  );
}
