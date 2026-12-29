import type { BrowserAdapter } from '../../adapters/types.ts';
import type { SidePanelApi } from '../../types/side-panel.ts';
import { defineEventGetters } from '../helpers.ts';

export type SidePanelEvents = Pick<SidePanelApi, 'onClosed' | 'onOpened'>;

export function createSidePanelEvents(
  adapter: BrowserAdapter,
): SidePanelEvents {
  return defineEventGetters<SidePanelApi, keyof SidePanelEvents>(
    adapter,
    ['sidePanel'],
    ['onClosed', 'onOpened'],
  );
}
