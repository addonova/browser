import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  ActionApi,
  ActionArea,
  ColorArray,
  OpenPopupOptions,
  SetBadgeBackgroundColorDetails,
  SetBadgeTextColorDetails,
  SetBadgeTextDetails,
  SetIconDetails,
  SetPopupDetails,
  SetTitleDetails,
  TabDetails,
  UserSettings,
} from '../../types/action.ts';
import { isManifestVersion } from '../../shared/capabilities.ts';
import {
  callAsync,
  isCapabilityAvailable,
  requireEvent,
  unsupportedApiError,
} from '../helpers.ts';

export function resolveActionArea(
  adapter: BrowserAdapter,
): ActionArea | null {
  const useMv2 =
    typeof __ADDONOVA_MANIFEST_VERSION__ === 'undefined'
      ? isManifestVersion(adapter.manifestVersion) &&
        adapter.manifestVersion === 2
      : __ADDONOVA_MANIFEST_VERSION__ === 2;
  const candidates = useMv2
    ? (['browserAction', 'action', 'pageAction'] as const)
    : (['action'] as const);

  for (const area of candidates) {
    if (isCapabilityAvailable(adapter, [area])) {
      return area;
    }
  }

  return null;
}

function requireActionArea(adapter: BrowserAdapter): ActionArea {
  const area = resolveActionArea(adapter);

  if (area === null) {
    throw unsupportedApiError('action');
  }

  return area;
}

export function createActionApi(adapter: BrowserAdapter): ActionApi {
  return {
    get area() {
      return resolveActionArea(adapter);
    },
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
    isEnabled(tabId?: number): Promise<boolean> {
      const target = [requireActionArea(adapter), 'isEnabled'] as const;
      return tabId === undefined
        ? callAsync<boolean>(adapter, target)
        : callAsync<boolean>(adapter, target, tabId);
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
    get onClicked() {
      return requireEvent<
        ActionApi['onClicked']
      >(adapter, [requireActionArea(adapter), 'onClicked']);
    },
    get onUserSettingsChanged() {
      return requireEvent<
        ActionApi['onUserSettingsChanged']
      >(adapter, [requireActionArea(adapter), 'onUserSettingsChanged']);
    },
  };
}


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
