import type { BrowserEvent } from '../shared/events.ts';

export type DangerType =
  | 'file'
  | 'url'
  | 'content'
  | 'uncommon'
  | 'host'
  | 'unwanted'
  | 'safe'
  | 'accepted'
  | (string & {});

export type FilenameConflictAction =
  | 'uniquify'
  | 'overwrite'
  | 'prompt'
  | (string & {});

export type HttpMethod = 'GET' | 'POST' | (string & {});

export type InterruptReason =
  | 'FILE_FAILED'
  | 'FILE_ACCESS_DENIED'
  | 'FILE_NO_SPACE'
  | 'FILE_NAME_TOO_LONG'
  | 'FILE_TOO_LARGE'
  | 'FILE_VIRUS_INFECTED'
  | 'FILE_TRANSIENT_ERROR'
  | 'FILE_BLOCKED'
  | 'FILE_SECURITY_CHECK_FAILED'
  | 'FILE_TOO_SHORT'
  | 'FILE_HASH_MISMATCH'
  | 'FILE_SAME_AS_SOURCE'
  | 'NETWORK_FAILED'
  | 'NETWORK_TIMEOUT'
  | 'NETWORK_DISCONNECTED'
  | 'NETWORK_SERVER_DOWN'
  | 'NETWORK_INVALID_REQUEST'
  | 'SERVER_FAILED'
  | 'SERVER_NO_RANGE'
  | 'SERVER_BAD_CONTENT'
  | 'SERVER_UNAUTHORIZED'
  | 'SERVER_CERT_PROBLEM'
  | 'SERVER_FORBIDDEN'
  | 'SERVER_UNREACHABLE'
  | 'SERVER_CONTENT_LENGTH_MISMATCH'
  | 'SERVER_CROSS_ORIGIN_REDIRECT'
  | 'USER_CANCELED'
  | 'USER_SHUTDOWN'
  | 'CRASH'
  | (string & {});

export type State = 'in_progress' | 'interrupted' | 'complete' | (string & {});

export interface BooleanDelta {
  readonly current?: boolean;
  readonly previous?: boolean;
}

export interface DoubleDelta {
  readonly current?: number;
  readonly previous?: number;
}

export interface StringDelta {
  readonly current?: string;
  readonly previous?: string;
}

export interface DownloadHeader {
  readonly name: string;
  readonly value: string;
}

export interface DownloadOptions {
  readonly url: string;
  readonly filename?: string;
  readonly conflictAction?: FilenameConflictAction;
  readonly saveAs?: boolean;
  readonly method?: HttpMethod;
  readonly headers?: readonly DownloadHeader[];
  readonly body?: string;
  readonly allowHttpErrors?: boolean;
  readonly background?: boolean;
  readonly [key: string]: unknown;
}

export interface DownloadQuery {
  readonly id?: number;
  readonly url?: string;
  readonly filename?: string;
  readonly state?: State;
  readonly limit?: number;
  readonly orderBy?: readonly string[];
  readonly bytesReceived?: number;
  readonly danger?: DangerType;
  readonly endTime?: string;
  readonly endedAfter?: string;
  readonly endedBefore?: string;
  readonly error?: InterruptReason;
  readonly exists?: boolean;
  readonly fileSize?: number;
  readonly filenameRegex?: string;
  readonly finalUrl?: string;
  readonly finalUrlRegex?: string;
  readonly mime?: string;
  readonly paused?: boolean;
  readonly query?: readonly string[];
  readonly startTime?: string;
  readonly startedAfter?: string;
  readonly startedBefore?: string;
  readonly totalBytes?: number;
  readonly totalBytesGreater?: number;
  readonly totalBytesLess?: number;
  readonly urlRegex?: string;
  readonly since?: number;
  readonly [key: string]: unknown;
}

export interface DownloadItem {
  readonly id: number;
  readonly url: string;
  readonly filename: string;
  readonly state: State;
  readonly byExtensionId?: string;
  readonly byExtensionName?: string;
  readonly bytesReceived?: number;
  readonly canResume?: boolean;
  readonly danger?: DangerType;
  readonly endTime?: string;
  readonly error?: InterruptReason;
  readonly estimatedEndTime?: string;
  readonly exists?: boolean;
  readonly fileSize?: number;
  readonly finalUrl?: string;
  readonly incognito?: boolean;
  readonly mime?: string;
  readonly paused?: boolean;
  readonly referrer?: string;
  readonly startTime?: string;
  readonly totalBytes?: number;
  readonly [key: string]: unknown;
}

export interface DownloadDelta {
  readonly id: number;
  readonly canResume?: BooleanDelta;
  readonly danger?: StringDelta;
  readonly endTime?: StringDelta;
  readonly error?: StringDelta;
  readonly exists?: BooleanDelta;
  readonly fileSize?: DoubleDelta;
  readonly filename?: StringDelta;
  readonly finalUrl?: StringDelta;
  readonly mime?: StringDelta;
  readonly paused?: BooleanDelta;
  readonly startTime?: StringDelta;
  readonly state?: StringDelta;
  readonly totalBytes?: DoubleDelta;
  readonly url?: StringDelta;
}

export interface FilenameSuggestion {
  readonly filename?: string;
  readonly conflictAction?: FilenameConflictAction;
}

export interface GetFileIconOptions {
  readonly size?: number;
}

export interface UiOptions {
  readonly enabled: boolean;
}

export interface DownloadsApi {
  acceptDanger(downloadId: number): Promise<void>;
  download(options: DownloadOptions): Promise<number>;
  cancel(downloadId: number): Promise<void>;
  erase(query: DownloadQuery): Promise<number[] | number>;
  getFileIcon(
    downloadId: number,
    options?: GetFileIconOptions,
  ): Promise<string | undefined>;
  open(downloadId: number): void | Promise<void>;
  pause(downloadId: number): Promise<void>;
  removeFile(downloadId: number): Promise<void>;
  resume(downloadId: number): Promise<void>;
  search(query?: DownloadQuery): Promise<DownloadItem[]>;
  setShelfEnabled(enabled: boolean): void;
  setUiOptions(options: UiOptions): Promise<void>;
  show(downloadId: number): void | Promise<void>;
  showDefaultFolder(): void | Promise<void>;
  readonly onChanged: BrowserEvent<
    (item: DownloadItem, delta: Record<string, unknown>) => void
  >;
  readonly onCreated: BrowserEvent<(downloadItem: DownloadItem) => void>;
  readonly onDeterminingFilename: BrowserEvent<
    (
      downloadItem: DownloadItem,
      suggest: (suggestion?: FilenameSuggestion) => void,
    ) => void | boolean
  >;
  readonly onErased: BrowserEvent<(downloadId: number) => void>;
}
