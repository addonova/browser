import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  ContextMenuCreateProperties,
  ContextMenusApi,
  ContextMenuUpdateProperties,
} from '../../types/context-menus.ts';
import { callAsync, callSync } from '../helpers.ts';

export type ContextMenusMethods = Pick<
  ContextMenusApi,
  'create' | 'remove' | 'removeAll' | 'update'
>;

export function createContextMenusMethods(
  adapter: BrowserAdapter,
): ContextMenusMethods {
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
  };
}
