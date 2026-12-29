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
import { callAsync } from '../helpers.ts';

export type SidePanelMethods = Pick<
  SidePanelApi,
  | 'close'
  | 'getLayout'
  | 'getOptions'
  | 'getPanelBehavior'
  | 'open'
  | 'setOptions'
  | 'setPanelBehavior'
>;

export function createSidePanelMethods(
  adapter: BrowserAdapter,
): SidePanelMethods {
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
  };
}
