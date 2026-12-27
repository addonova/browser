import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  ContextMenuCreateProperties,
  ContextMenusApi,
  ContextMenuUpdateProperties,
} from '../../types/context-menus.ts';
import {
  callAsync,
  callSync,
  readNamespaceConstant,
  requireEvent,
} from '../helpers.ts';
import { withContextMenusNativeNamespace } from '../native-namespaces.ts';

export function createContextMenusApi(
  adapter: BrowserAdapter,
): ContextMenusApi {
  adapter = withContextMenusNativeNamespace(adapter);

  return {
    create(createProperties: ContextMenuCreateProperties): string | number {
      return callSync<string | number>(
        adapter,
        ['contextMenus', 'create'],
        createProperties,
      );
    },
    update(
      id: string | number,
      updateProperties: ContextMenuUpdateProperties,
    ): Promise<void> {
      return callAsync<void>(
        adapter,
        ['contextMenus', 'update'],
        id,
        updateProperties,
      );
    },
    remove(id: string | number): Promise<void> {
      return callAsync<void>(
        adapter,
        ['contextMenus', 'remove'],
        id,
      );
    },
    removeAll(): Promise<void> {
      return callAsync<void>(
        adapter,
        ['contextMenus', 'removeAll'],
      );
    },
    get ACTION_MENU_TOP_LEVEL_LIMIT(): number | undefined {
      return readNamespaceConstant<number>(adapter, [
        'contextMenus',
        'ACTION_MENU_TOP_LEVEL_LIMIT',
      ]);
    },
    get onClicked() {
      return requireEvent<
        ContextMenusApi['onClicked']
      >(adapter, ['contextMenus', 'onClicked']);
    },
  };
}


export type {
  ContextMenuCreateProperties,
  ContextMenuOnClickData,
  ContextMenusApi,
  ContextMenuUpdateProperties,
  ContextType,
  ItemType,
} from '../../types/context-menus.ts';
