import type { BrowserAdapter } from '../../adapters/types.ts';
import type { SidePanelApi } from '../../types/side-panel.ts';
import { composeApi } from '../helpers.ts';
import { withSidePanelNativeNamespace } from '../native-namespaces.ts';
import { createSidePanelEvents } from './events.ts';
import { createSidePanelMethods } from './methods.ts';

export function createSidePanelApi(adapter: BrowserAdapter): SidePanelApi {
  const nativeAdapter = withSidePanelNativeNamespace(adapter);

  return composeApi(
    createSidePanelMethods(nativeAdapter),
    createSidePanelEvents(nativeAdapter),
  );
}

export { createSidePanelEvents } from './events.ts';
export { createSidePanelMethods } from './methods.ts';

export type {
  CloseOptions as SidePanelCloseOptions,
  GetPanelOptions,
  OpenOptions,
  PanelBehavior,
  PanelClosedInfo,
  PanelLayout,
  PanelOpenedInfo,
  PanelOptions,
  Side,
  SidePanel,
  SidePanelApi,
} from '../../types/side-panel.ts';
