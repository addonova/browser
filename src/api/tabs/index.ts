import type { BrowserAdapter } from '../../adapters/types.ts';
import type { TabsApi } from '../../types/tabs.ts';
import { composeApi } from '../helpers.ts';
import { withTabsNativeNamespace } from '../native-namespaces.ts';
import { createTabConstants } from './constants.ts';
import { createTabEvents } from './events.ts';
import { createTabOperations } from './operations.ts';
import { createTabQueries } from './queries.ts';

export function createTabsApi(adapter: BrowserAdapter): TabsApi {
  const nativeAdapter = withTabsNativeNamespace(adapter);

  return composeApi(
    createTabOperations(nativeAdapter),
    createTabQueries(nativeAdapter),
    createTabEvents(nativeAdapter),
    createTabConstants(nativeAdapter),
  );
}

export { createTabConstants } from './constants.ts';
export { createTabEvents } from './events.ts';
export { createTabOperations } from './operations.ts';
export { createTabQueries } from './queries.ts';

export type {
  GroupOptions,
  HighlightInfo,
  ImageDetails,
  MoveProperties,
  MutedInfo,
  MutedInfoReason,
  Tab,
  TabActiveInfo,
  TabAttachInfo,
  TabConnectOptions,
  TabCreateProperties,
  TabDetachInfo,
  TabHighlightInfo,
  TabMoveInfo,
  TabQueryInfo,
  TabReloadProperties,
  TabsApi,
  TabSendMessageOptions,
  TabsQuery,
  TabStatus,
  TabUpdateProperties,
  WindowType,
  ZoomChangeInfo,
  ZoomSettings,
  ZoomSettingsMode,
  ZoomSettingsScope,
} from '../../types/tabs.ts';
