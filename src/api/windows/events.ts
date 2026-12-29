import type { BrowserAdapter } from '../../adapters/types.ts';
import type { WindowsApi } from '../../types/windows.ts';
import { defineEventGetters } from '../helpers.ts';

export type WindowEvents = Pick<
  WindowsApi,
  'onBoundsChanged' | 'onCreated' | 'onFocusChanged' | 'onRemoved'
>;

export function createWindowEvents(adapter: BrowserAdapter): WindowEvents {
  return defineEventGetters<WindowsApi, keyof WindowEvents>(
    adapter,
    ['windows'],
    ['onBoundsChanged', 'onCreated', 'onRemoved', 'onFocusChanged'],
  );
}
