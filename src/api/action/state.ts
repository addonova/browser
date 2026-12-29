import type { BrowserAdapter } from '../../adapters/types.ts';
import type { ActionApi } from '../../types/action.ts';
import { callAsync } from '../helpers.ts';
import { requireActionArea } from './area.ts';

export type ActionState = Pick<ActionApi, 'disable' | 'enable' | 'isEnabled'>;

export function createActionState(adapter: BrowserAdapter): ActionState {
  return {
    disable(tabId?: number): Promise<void> {
      const target = [requireActionArea(adapter), 'disable'] as const;
      return tabId === undefined
        ? callAsync<void>(adapter, target)
        : callAsync<void>(adapter, target, tabId);
    },
    enable(tabId?: number): Promise<void> {
      const target = [requireActionArea(adapter), 'enable'] as const;
      return tabId === undefined
        ? callAsync<void>(adapter, target)
        : callAsync<void>(adapter, target, tabId);
    },
    isEnabled(tabId?: number): Promise<boolean> {
      const target = [requireActionArea(adapter), 'isEnabled'] as const;
      return tabId === undefined
        ? callAsync<boolean>(adapter, target)
        : callAsync<boolean>(adapter, target, tabId);
    },
  };
}
