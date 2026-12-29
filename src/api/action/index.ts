import type { BrowserAdapter } from '../../adapters/types.ts';
import type { ActionApi } from '../../types/action.ts';
import { composeApi } from '../helpers.ts';
import { resolveActionArea } from './area.ts';
import { createActionBadge } from './badge.ts';
import { createActionEvents } from './events.ts';
import { createActionPopup } from './popup.ts';
import { createActionState } from './state.ts';

export function createActionApi(adapter: BrowserAdapter): ActionApi {
  return composeApi(
    {
      get area() {
        return resolveActionArea(adapter);
      },
    },
    createActionState(adapter),
    createActionBadge(adapter),
    createActionPopup(adapter),
    createActionEvents(adapter),
  );
}

export { resolveActionArea } from './area.ts';
export { createActionBadge } from './badge.ts';
export { createActionEvents } from './events.ts';
export { createActionPopup } from './popup.ts';
export { createActionState } from './state.ts';

export type {
  ActionApi,
  ActionArea,
  ColorArray,
  ColorValue,
  IconImageData,
  IconPath,
  OpenPopupOptions,
  SetBadgeBackgroundColorDetails,
  SetBadgeTextColorDetails,
  SetBadgeTextDetails,
  SetIconDetails,
  SetPopupDetails,
  SetTitleDetails,
  TabDetails,
  UserSettings,
  UserSettingsChange,
} from '../../types/action.ts';
