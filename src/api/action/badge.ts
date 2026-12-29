import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  ActionApi,
  ColorArray,
  SetBadgeBackgroundColorDetails,
  SetBadgeTextColorDetails,
  SetBadgeTextDetails,
  TabDetails,
} from '../../types/action.ts';
import { callAsync } from '../helpers.ts';
import { requireActionArea } from './area.ts';

export type ActionBadge = Pick<
  ActionApi,
  | 'getBadgeBackgroundColor'
  | 'getBadgeText'
  | 'getBadgeTextColor'
  | 'setBadgeBackgroundColor'
  | 'setBadgeText'
  | 'setBadgeTextColor'
>;

export function createActionBadge(adapter: BrowserAdapter): ActionBadge {
  return {
    getBadgeBackgroundColor(details: TabDetails): Promise<ColorArray> {
      return callAsync<ColorArray>(
        adapter,
        [requireActionArea(adapter), 'getBadgeBackgroundColor'],
        details,
      );
    },
    getBadgeText(details: TabDetails): Promise<string> {
      return callAsync<string>(
        adapter,
        [requireActionArea(adapter), 'getBadgeText'],
        details,
      );
    },
    getBadgeTextColor(details: TabDetails): Promise<ColorArray> {
      return callAsync<ColorArray>(
        adapter,
        [requireActionArea(adapter), 'getBadgeTextColor'],
        details,
      );
    },
    setBadgeText(details: SetBadgeTextDetails): Promise<void> {
      return callAsync<void>(
        adapter,
        [requireActionArea(adapter), 'setBadgeText'],
        details,
      );
    },
    setBadgeBackgroundColor(
      details: SetBadgeBackgroundColorDetails,
    ): Promise<void> {
      return callAsync<void>(
        adapter,
        [requireActionArea(adapter), 'setBadgeBackgroundColor'],
        details,
      );
    },
    setBadgeTextColor(details: SetBadgeTextColorDetails): Promise<void> {
      return callAsync<void>(
        adapter,
        [requireActionArea(adapter), 'setBadgeTextColor'],
        details,
      );
    },
  };
}
