import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  GetMediaStreamIdOptions,
  TabCaptureApi,
} from '../../types/tab-capture.ts';
import { callAsync, requireEvent } from '../helpers.ts';

export function createTabCaptureApi(adapter: BrowserAdapter): TabCaptureApi {
  return {
    getMediaStreamId(
      options?: GetMediaStreamIdOptions,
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
  GetMediaStreamIdOptions,
  TabCaptureApi,
  TabCaptureStatusChangedInfo,
} from '../../types/tab-capture.ts';
