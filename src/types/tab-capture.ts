import type { BrowserEvent } from '../shared/events.ts';

export interface GetMediaStreamIdOptions {
  readonly targetTabId?: number;
  readonly consumerTabId?: number;
}

export interface TabCaptureStatusChangedInfo {
  readonly status: 'active' | 'inactive';
  readonly tabId: number;
  readonly fullscreen?: boolean | number;
}

export interface TabCaptureApi {
  getMediaStreamId(options?: GetMediaStreamIdOptions): Promise<string>;
  readonly onStatusChanged: BrowserEvent<
    (info: TabCaptureStatusChangedInfo) => void
  >;
}
