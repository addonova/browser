import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  CloseOptions,
  GetPanelOptions,
  OpenOptions,
  PanelBehavior,
  PanelLayout,
  PanelOptions,
  SidePanelApi,
} from '../../types/side-panel.ts';
import {
  callAsync,
  requireEvent,
} from '../helpers.ts';

export function createSidePanelApi(adapter: BrowserAdapter): SidePanelApi {
  return {
    close(options: CloseOptions): Promise<void> {
      return callAsync<void>(adapter, ['sidePanel', 'close'], options);
    },
    getLayout(): Promise<PanelLayout> {
      return callAsync<PanelLayout>(adapter, ['sidePanel', 'getLayout']);
    },
    getOptions(options: GetPanelOptions): Promise<PanelOptions> {
      return callAsync<PanelOptions>(
        adapter,
        ['sidePanel', 'getOptions'],
        options,
      );
    },
    getPanelBehavior(): Promise<PanelBehavior> {
      return callAsync<PanelBehavior>(
        adapter,
        ['sidePanel', 'getPanelBehavior'],
      );
    },
    open(options: OpenOptions): Promise<void> {
      return callAsync<void>(adapter, ['sidePanel', 'open'], options);
    },
    setOptions(options: PanelOptions): Promise<void> {
      return callAsync<void>(adapter, ['sidePanel', 'setOptions'], options);
    },
    setPanelBehavior(behavior: PanelBehavior): Promise<void> {
      return callAsync<void>(
        adapter,
        ['sidePanel', 'setPanelBehavior'],
        behavior,
      );
    },
    get onClosed() {
      return requireEvent<
        SidePanelApi['onClosed']
      >(adapter, ['sidePanel', 'onClosed']);
    },
    get onOpened() {
      return requireEvent<
        SidePanelApi['onOpened']
      >(adapter, ['sidePanel', 'onOpened']);
    },
  };
}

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
