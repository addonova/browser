import type { BrowserEvent } from '../shared/events.ts';
import type { Tab } from './tabs.ts';

export type ActionArea = 'action' | 'browserAction' | 'pageAction';

export type ColorValue =
  | string
  | readonly [number, number, number, number];

export type IconPath = string | Readonly<Record<string, string>>;

export type IconImageData =
  | ImageData
  | Readonly<Record<number, ImageData>>;

export interface TabDetails {
  readonly tabId?: number;
}

export interface SetBadgeTextDetails extends TabDetails {
  readonly text: string;
}

export interface SetBadgeBackgroundColorDetails extends TabDetails {
  readonly color: ColorValue;
}

export interface SetTitleDetails extends TabDetails {
  readonly title: string;
}

export interface SetIconDetails extends TabDetails {
  readonly path?: IconPath;
  readonly imageData?: IconImageData;
}

export interface SetBadgeTextColorDetails extends TabDetails {
  readonly color: ColorValue;
}

export interface SetPopupDetails extends TabDetails {
  readonly popup: string;
}

export interface OpenPopupOptions {
  readonly windowId?: number;
}

export interface UserSettings {
  readonly isOnToolbar: boolean;
}

export interface UserSettingsChange {
  readonly isOnToolbar?: boolean;
}

export type ColorArray = readonly [number, number, number, number];

export interface ActionApi {
  readonly area: ActionArea | null;
  disable(tabId?: number): Promise<void>;
  enable(tabId?: number): Promise<void>;
  getBadgeBackgroundColor(details: TabDetails): Promise<ColorArray>;
  getBadgeText(details: TabDetails): Promise<string>;
  getBadgeTextColor(details: TabDetails): Promise<ColorArray>;
  getPopup(details: TabDetails): Promise<string>;
  getTitle(details: TabDetails): Promise<string>;
  getUserSettings(): Promise<UserSettings>;
  isEnabled(tabId?: number): Promise<boolean>;
  setBadgeText(details: SetBadgeTextDetails): Promise<void>;
  setBadgeBackgroundColor(
    details: SetBadgeBackgroundColorDetails,
  ): Promise<void>;
  setBadgeTextColor(details: SetBadgeTextColorDetails): Promise<void>;
  setPopup(details: SetPopupDetails): Promise<void>;
  setTitle(details: SetTitleDetails): Promise<void>;
  setIcon(details: SetIconDetails): Promise<void>;
  openPopup(options?: OpenPopupOptions): Promise<void>;
  readonly onClicked: BrowserEvent<(tab: Tab) => void>;
  readonly onUserSettingsChanged: BrowserEvent<
    (change: UserSettingsChange) => void
  >;
}
