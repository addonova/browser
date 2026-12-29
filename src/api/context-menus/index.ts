import type { BrowserAdapter } from '../../adapters/types.ts';
import type { ContextMenusApi } from '../../types/context-menus.ts';
import { composeApi } from '../helpers.ts';
import { withContextMenusNativeNamespace } from '../native-namespaces.ts';
import { createContextMenusConstants } from './constants.ts';
import { createContextMenusEvents } from './events.ts';
import { createContextMenusMethods } from './methods.ts';

export function createContextMenusApi(
  adapter: BrowserAdapter,
): ContextMenusApi {
  const nativeAdapter = withContextMenusNativeNamespace(adapter);

  return composeApi(
    createContextMenusMethods(nativeAdapter),
    createContextMenusEvents(nativeAdapter),
    createContextMenusConstants(nativeAdapter),
  );
}

export { createContextMenusConstants } from './constants.ts';
export { createContextMenusEvents } from './events.ts';
export { createContextMenusMethods } from './methods.ts';

export type {
  ContextMenuCreateProperties,
  ContextMenuOnClickData,
  ContextMenusApi,
  ContextMenuUpdateProperties,
  ContextType,
  ItemType,
} from '../../types/context-menus.ts';
