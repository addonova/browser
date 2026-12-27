export type OffscreenReason =
  | 'TESTING'
  | 'AUDIO_PLAYBACK'
  | 'IFRAME_SCRIPTING'
  | 'DOM_SCRAPING'
  | 'BLOBS'
  | 'DOM_PARSER'
  | 'USER_MEDIA'
  | 'DISPLAY_MEDIA'
  | 'WEB_RTC'
  | 'CLIPBOARD'
  | 'LOCAL_STORAGE'
  | 'WORKERS'
  | 'BATTERY_STATUS'
  | 'MATCH_MEDIA'
  | 'GEOLOCATION';

export interface OffscreenCreateDetails {
  readonly url: string;
  readonly reasons: readonly OffscreenReason[];
  readonly justification: string;
}

export type CreateParameters = OffscreenCreateDetails;

export interface OffscreenApi {
  readonly Reason: Readonly<Record<OffscreenReason, OffscreenReason>>;
  createDocument(details: CreateParameters): Promise<void>;
  closeDocument(): Promise<void>;
  hasDocument(): Promise<boolean>;
}
