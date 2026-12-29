import type { BrowserAdapter } from '../../adapters/types.ts';
import type { ActionApi } from '../../types/action.ts';
import { defineEventGetters } from '../helpers.ts';
import { requireActionArea } from './area.ts';

export type ActionEvents = Pick<
  ActionApi,
  'onClicked' | 'onUserSettingsChanged'
>;

export function createActionEvents(adapter: BrowserAdapter): ActionEvents {
  return defineEventGetters<ActionApi, keyof ActionEvents>(
    adapter,
    (name) => [requireActionArea(adapter), name],
    ['onClicked', 'onUserSettingsChanged'],
  );
}
