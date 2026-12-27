import type { BrowserEvent } from '../shared/events.ts';

export type ChromeSettingScope =
  | 'regular'
  | 'regular_only'
  | 'incognito_persistent'
  | 'incognito_session_only';

export type LevelOfControl =
  | 'not_controllable'
  | 'controlled_by_other_extensions'
  | 'controllable_by_this_extension'
  | 'controlled_by_this_extension';

export interface ChromeSettingGetDetails {
  readonly incognito?: boolean;
}

export interface ChromeSettingSetDetails<T> {
  readonly scope?: ChromeSettingScope;
  readonly value: T;
}

export interface ChromeSettingClearDetails {
  readonly scope?: ChromeSettingScope;
}

export interface ChromeSettingGetResult<T> {
  readonly levelOfControl: LevelOfControl;
  readonly value: T;
  readonly incognitoSpecific?: boolean;
}

export interface ChromeSettingChangeDetails<T> {
  readonly levelOfControl: LevelOfControl;
  readonly value: T;
  readonly incognitoSpecific?: boolean;
}

export interface ChromeSetting<T> {
  clear(details?: ChromeSettingClearDetails): Promise<void>;
  get(
    details?: ChromeSettingGetDetails,
  ): Promise<ChromeSettingGetResult<T>>;
  set(details: ChromeSettingSetDetails<T>): Promise<void>;
  readonly onChange: BrowserEvent<
    (details: ChromeSettingChangeDetails<T>) => void
  >;
}
