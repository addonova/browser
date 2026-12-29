import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  ActionApi,
  OpenPopupOptions,
  SetIconDetails,
  SetPopupDetails,
  SetTitleDetails,
  TabDetails,
  UserSettings,
} from '../../types/action.ts';
import { callAsync } from '../helpers.ts';
import { requireActionArea } from './area.ts';

export type ActionPopup = Pick<
  ActionApi,
  | 'getPopup'
  | 'getTitle'
  | 'getUserSettings'
  | 'openPopup'
  | 'setIcon'
  | 'setPopup'
  | 'setTitle'
>;

export function createActionPopup(adapter: BrowserAdapter): ActionPopup {
  return {
    getPopup(details: TabDetails): Promise<string> {
      return callAsync<string>(
        adapter,
        [requireActionArea(adapter), 'getPopup'],
        details,
      );
    },
    getTitle(details: TabDetails): Promise<string> {
      return callAsync<string>(
        adapter,
        [requireActionArea(adapter), 'getTitle'],
        details,
      );
    },
    getUserSettings(): Promise<UserSettings> {
      return callAsync<UserSettings>(
        adapter,
        [requireActionArea(adapter), 'getUserSettings'],
      );
    },
    setPopup(details: SetPopupDetails): Promise<void> {
      return callAsync<void>(
        adapter,
        [requireActionArea(adapter), 'setPopup'],
        details,
      );
    },
    setTitle(details: SetTitleDetails): Promise<void> {
      return callAsync<void>(
        adapter,
        [requireActionArea(adapter), 'setTitle'],
        details,
      );
    },
    setIcon(details: SetIconDetails): Promise<void> {
      return callAsync<void>(
        adapter,
        [requireActionArea(adapter), 'setIcon'],
        details,
      );
    },
    openPopup(options?: OpenPopupOptions): Promise<void> {
      const target = [
        requireActionArea(adapter),
        'openPopup',
      ] as const;

      return options === undefined
        ? callAsync<void>(adapter, target)
        : callAsync<void>(adapter, target, options);
    },
  };
}
