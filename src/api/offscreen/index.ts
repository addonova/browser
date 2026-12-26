import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  OffscreenApi,
  OffscreenCreateDetails,
  OffscreenReason,
} from '../../types/offscreen.ts';
import { callAsync } from '../helpers.ts';

const REASONS: readonly OffscreenReason[] = [
  'AUDIO_PLAYBACK',
  'IFRAME_SCRIPTING',
  'DOM_SCRAPING',
  'BLOBS',
  'DOM_PARSER',
  'USER_MEDIA',
  'DISPLAY_MEDIA',
  'WEB_RTC',
  'CLIPBOARD',
  'LOCAL_STORAGE',
  'WORKERS',
  'BATTERY_STATUS',
  'MATCH_MEDIA',
  'GEOLOCATION',
];

const Reason = Object.freeze(
  Object.fromEntries(REASONS.map((reason) => [reason, reason])) as Record<
    OffscreenReason,
    OffscreenReason
  >,
);

export function createOffscreenApi(adapter: BrowserAdapter): OffscreenApi {
  return {
    Reason,
    createDocument(details: OffscreenCreateDetails): Promise<void> {
      return callAsync<void>(adapter, ['offscreen', 'createDocument'], details);
    },
    closeDocument(): Promise<void> {
      return callAsync<void>(adapter, ['offscreen', 'closeDocument']);
    },
  };
}

export type {
  OffscreenApi,
  OffscreenCreateDetails,
  OffscreenReason,
} from '../../types/offscreen.ts';
