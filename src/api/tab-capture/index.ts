import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  CaptureInfo,
  CaptureOptions,
  GetMediaStreamOptions,
  TabCaptureApi,
} from '../../types/tab-capture.ts';
import { callAsync, requireEvent } from '../helpers.ts';
import { withTabCaptureNativeNamespace } from '../native-namespaces.ts';

export function createTabCaptureApi(adapter: BrowserAdapter): TabCaptureApi {
  adapter = withTabCaptureNativeNamespace(adapter);
  return {
    capture(options: CaptureOptions): Promise<MediaStream> {
      return callAsync<MediaStream>(adapter, ['tabCapture', 'capture'], options);
    },
    getCapturedTabs(): Promise<CaptureInfo[]> {
      return callAsync<CaptureInfo[]>(adapter, ['tabCapture', 'getCapturedTabs']);
    },
    getMediaStreamId(
      options?: GetMediaStreamOptions,
    ): Promise<string> {
      return options === undefined
        ? callAsync<string>(adapter, ['tabCapture', 'getMediaStreamId'])
        : callAsync<string>(
            adapter,
            ['tabCapture', 'getMediaStreamId'],
            options,
          );
    },
    get onStatusChanged() {
      return requireEvent<TabCaptureApi['onStatusChanged']>(
        adapter,
        ['tabCapture', 'onStatusChanged'],
      );
    },
  };
}

export type {
  CaptureInfo,
  CaptureOptions,
  GetMediaStreamIdOptions,
  GetMediaStreamOptions,
  MediaStreamConstraint,
  TabCaptureApi,
  TabCaptureState,
  TabCaptureStatusChangedInfo,
} from '../../types/tab-capture.ts';
