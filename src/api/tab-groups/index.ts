import type { BrowserAdapter } from '../../adapters/types.ts';
import type { TabGroupsApi } from '../../types/tab-groups.ts';
import { composeApi } from '../helpers.ts';
import { withTabGroupsNativeNamespace } from '../native-namespaces.ts';
import { createTabGroupConstants } from './constants.ts';
import { createTabGroupEvents } from './events.ts';
import { createTabGroupMethods } from './methods.ts';

export function createTabGroupsApi(adapter: BrowserAdapter): TabGroupsApi {
  const nativeAdapter = withTabGroupsNativeNamespace(adapter);

  return composeApi(
    createTabGroupConstants(nativeAdapter),
    createTabGroupMethods(nativeAdapter),
    createTabGroupEvents(nativeAdapter),
  );
}

export { createTabGroupConstants } from './constants.ts';
export { createTabGroupEvents } from './events.ts';
export { createTabGroupMethods } from './methods.ts';

export type {
  TabGroup,
  TabGroupColor,
  TabGroupMoveProperties,
  TabGroupQueryInfo,
  TabGroupsApi,
  TabGroupUpdateProperties,
} from '../../types/tab-groups.ts';
