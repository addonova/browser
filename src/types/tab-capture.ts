import type { BrowserEvent } from '../shared/events.ts';

export type TabCaptureState =
  | 'pending'
  | 'active'
  | 'stopped'
  | 'error'
  | (string & {});

export interface CaptureInfo {
  readonly fullscreen: boolean;
  readonly status: TabCaptureState;
  readonly tabId: number;
  readonly [key: string]: unknown;
}

export type TabCaptureStatusChangedInfo = CaptureInfo;

export interface MediaStreamConstraint {
  readonly mandatory: Readonly<Record<string, unknown>>;
  readonly optional?: Readonly<Record<string, unknown>>;
}

export interface CaptureOptions {
  readonly audio?: boolean;
  readonly audioConstraints?: MediaStreamConstraint;
  readonly video?: boolean;
  readonly videoConstraints?: MediaStreamConstraint;
  readonly [key: string]: unknown;
}

export interface GetMediaStreamIdOptions {
  readonly targetTabId?: number;
  readonly consumerTabId?: number;
}

export type GetMediaStreamOptions = GetMediaStreamIdOptions;

export interface TabCaptureApi {
  capture(options: CaptureOptions): Promise<MediaStream>;
  getCapturedTabs(): Promise<CaptureInfo[]>;
  getMediaStreamId(options?: GetMediaStreamOptions): Promise<string>;
  readonly onStatusChanged: BrowserEvent<(info: CaptureInfo) => void>;
}
