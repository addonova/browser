export type ColorArray = readonly [number, number, number, number];

export type CssOrigin = 'author' | 'user';

export type DocumentLifecycle =
  | 'prerender'
  | 'active'
  | 'cached'
  | 'pending_deletion';

export type ExecutionWorld = 'ISOLATED' | 'MAIN' | 'USER_SCRIPT';

export type FrameType = 'outermost_frame' | 'fenced_frame' | 'sub_frame';

export type ImageFormat = 'jpeg' | 'png';

export type ImageDataType = ImageData;

export type RunAt = 'document_start' | 'document_end' | 'document_idle';

export interface ImageDetails {
  readonly format?: ImageFormat;
  readonly quality?: number;
}

export interface InjectDetails {
  readonly allFrames?: boolean;
  readonly code?: string;
  readonly cssOrigin?: CssOrigin;
  readonly file?: string;
  readonly frameId?: number;
  readonly matchAboutBlank?: boolean;
  readonly runAt?: RunAt;
}

export interface DeleteInjectionDetails {
  readonly allFrames?: boolean;
  readonly code?: string;
  readonly cssOrigin?: CssOrigin;
  readonly file?: string;
  readonly frameId?: number;
  readonly matchAboutBlank?: boolean;
}
