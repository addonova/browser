import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  ActionApi,
  ActionArea,
  OpenPopupOptions,
  SetBadgeBackgroundColorDetails,
  SetBadgeTextDetails,
  SetIconDetails,
  SetTitleDetails,
} from '../../types/action.ts';
import {
  callAsync,
  isCapabilityAvailable,
  requireEvent,
  unsupportedApiError,
} from '../helpers.ts';

const ACTION_AREA: ActionArea = 'action';

function requireActionArea(adapter: BrowserAdapter): ActionArea {
  if (!isCapabilityAvailable(adapter, [ACTION_AREA])) {
    throw unsupportedApiError('action');
  }

  return ACTION_AREA;
}

export function createMv3ActionApi(adapter: BrowserAdapter): ActionApi {
  return {
    get area() {
      return isCapabilityAvailable(adapter, [ACTION_AREA]) ? ACTION_AREA : null;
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
      const target = [requireActionArea(adapter), 'openPopup'] as const;

      return options === undefined
        ? callAsync<void>(adapter, target)
        : callAsync<void>(adapter, target, options);
    },
    get onClicked() {
      return requireEvent<ActionApi['onClicked']>(adapter, [
        requireActionArea(adapter),
        'onClicked',
      ]);
    },
  };
}

export type {
  ActionApi,
  ActionArea,
  ColorValue,
  IconImageData,
  IconPath,
  OpenPopupOptions,
  SetBadgeBackgroundColorDetails,
  SetBadgeTextDetails,
  SetIconDetails,
  SetTitleDetails,
  TabDetails,
} from '../../types/action.ts';
