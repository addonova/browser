import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  CreateParameters,
  OffscreenApi,
  OffscreenReason,
} from '../../types/offscreen.ts';
import { callAsync } from '../helpers.ts';
import { withOffscreenNativeNamespace } from '../native-namespaces.ts';

const REASONS: readonly OffscreenReason[] = [
  'TESTING',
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
  adapter = withOffscreenNativeNamespace(adapter);
  return {
    Reason,
    createDocument(details: CreateParameters): Promise<void> {
      return callAsync<void>(adapter, ['offscreen', 'createDocument'], details);
    },
    closeDocument(): Promise<void> {
      return callAsync<void>(adapter, ['offscreen', 'closeDocument']);
    },
    hasDocument(): Promise<boolean> {
      return callAsync<boolean>(adapter, ['offscreen', 'hasDocument']);
    },
  };
}

export type {
  CreateParameters,
  OffscreenApi,
  OffscreenCreateDetails,
  OffscreenReason,
} from '../../types/offscreen.ts';
