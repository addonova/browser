import type {
  BrowserEvent,
  FilteredRequestEvent,
} from '../shared/events.ts';
import type { DocumentLifecycle, FrameType } from './web-navigation.ts';

export type ResourceType =
  | 'main_frame'
  | 'sub_frame'
  | 'stylesheet'
  | 'script'
  | 'image'
  | 'font'
  | 'object'
  | 'xmlhttprequest'
  | 'ping'
  | 'csp_report'
  | 'media'
  | 'websocket'
  | 'webtransport'
  | 'webbundle'
  | 'other';

export type IgnoredActionType =
  | 'redirect'
  | 'request_headers'
  | 'response_headers'
  | 'auth_credentials';

export type ExtraInfoSpec =
  | 'requestBody'
  | 'blocking'
  | 'asyncBlocking'
  | 'requestHeaders'
  | 'responseHeaders'
  | 'extraHeaders'
  | 'securityInfo'
  | 'securityInfoRawDer';

export interface RequestFilter {
  readonly urls: readonly string[];
  readonly types?: readonly (ResourceType | (string & {}))[];
  readonly tabId?: number;
  readonly windowId?: number;
}

export interface HttpHeader {
  readonly name: string;
  readonly value?: string;
  readonly binaryValue?: readonly number[];
}

export type HttpHeaders = readonly HttpHeader[];
export type FormDataItem = string | ArrayBuffer | File;
export type FormData = Readonly<Record<string, readonly FormDataItem[]>>;

export interface UploadData {
  readonly bytes?: ArrayBuffer;
  readonly file?: string;
}

export interface BlockingResponse {
  readonly cancel?: boolean;
  readonly redirectUrl?: string;
  readonly requestHeaders?: HttpHeaders;
  readonly responseHeaders?: HttpHeaders;
  readonly authCredentials?: {
    readonly username: string;
    readonly password: string;
  };
}

export interface SecurityInfo {
  readonly state: 'secure' | 'broken' | 'insecure' | (string & {});
  readonly certificates?: readonly {
    readonly fingerprint?: { readonly sha256?: string };
    readonly rawDER?: ArrayBuffer;
  }[];
}

export interface OnBeforeRequestOptions {
  readonly requestBody?: boolean;
}

export interface OnBeforeSendHeadersOptions {
  readonly requestHeaders?: boolean;
}

export interface OnSendHeadersOptions {
  readonly requestHeaders?: boolean;
  readonly extraHeaders?: boolean;
}

export interface OnHeadersReceivedOptions {
  readonly responseHeaders?: boolean;
}

export interface OnResponseStartedOptions {
  readonly responseHeaders?: boolean;
}

export interface OnBeforeRedirectOptions {
  readonly responseHeaders?: boolean;
}

export interface OnCompletedOptions {
  readonly responseHeaders?: boolean;
}

export interface OnErrorOccurredOptions {
  readonly extraHeaders?: boolean;
}

export interface OnAuthRequiredOptions {
  readonly responseHeaders?: boolean;
}

export interface WebRequestDetails {
  readonly requestId: string;
  readonly url: string;
  readonly method: string;
  readonly tabId: number;
  readonly type: ResourceType | (string & {});
  readonly timeStamp: number;
  readonly frameId?: number;
  readonly parentFrameId?: number;
  readonly documentId?: string;
  readonly parentDocumentId?: string;
  readonly documentLifecycle?: DocumentLifecycle;
  readonly frameType?: FrameType;
  readonly documentUrl?: string;
  readonly initiator?: string;
  readonly error?: string;
  readonly fromCache?: boolean;
  readonly ip?: string;
  readonly responseHeaders?: HttpHeaders;
  readonly requestHeaders?: HttpHeaders;
  readonly statusCode?: number;
  readonly statusLine?: string;
  readonly [key: string]: unknown;
}

export interface OnBeforeRequestDetails extends WebRequestDetails {
  readonly requestBody?: {
    readonly error?: string;
    readonly formData?: FormData;
    readonly raw?: readonly UploadData[];
  };
}

export interface OnBeforeSendHeadersDetails extends WebRequestDetails {
  readonly requestHeaders?: HttpHeaders;
}

export interface OnSendHeadersDetails extends WebRequestDetails {
  readonly requestHeaders?: HttpHeaders;
}

export interface OnHeadersReceivedDetails extends WebRequestDetails {
  readonly responseHeaders?: HttpHeaders;
  readonly statusCode?: number;
  readonly statusLine?: string;
  readonly securityInfo?: SecurityInfo;
}

export interface OnResponseStartedDetails extends WebRequestDetails {
  readonly fromCache?: boolean;
  readonly ip?: string;
  readonly responseHeaders?: HttpHeaders;
  readonly statusCode?: number;
  readonly statusLine?: string;
}

export interface OnBeforeRedirectDetails extends WebRequestDetails {
  readonly redirectUrl: string;
  readonly statusCode: number;
  readonly statusLine?: string;
  readonly fromCache?: boolean;
  readonly ip?: string;
  readonly responseHeaders?: HttpHeaders;
}

export interface OnAuthRequiredDetails extends WebRequestDetails {
  readonly challenger?: { readonly host: string; readonly port: number };
  readonly challengeType?: 'basic' | 'digest';
  readonly realm?: string;
  readonly scheme?: string;
  readonly isProxy?: boolean;
  readonly statusCode?: number;
  readonly statusLine?: string;
  readonly responseHeaders?: HttpHeaders;
}

export interface OnCompletedDetails extends WebRequestDetails {
  readonly fromCache?: boolean;
  readonly ip?: string;
  readonly responseHeaders?: HttpHeaders;
  readonly statusCode?: number;
  readonly statusLine?: string;
}

export interface OnErrorOccurredDetails extends WebRequestDetails {
  readonly error: string;
  readonly fromCache?: boolean;
  readonly ip?: string;
}

export interface OnActionIgnoredDetails {
  readonly requestId: string;
  readonly action: IgnoredActionType;
}

type BlockingListener<TDetails> = (
  details: TDetails,
) => BlockingResponse | Promise<BlockingResponse> | void;

type AuthRequiredListener = (
  details: OnAuthRequiredDetails,
  asyncCallback?: (response: BlockingResponse) => void,
) => BlockingResponse | void;

export interface WebRequestApi {
  handlerBehaviorChanged(): Promise<void>;
  readonly onBeforeRequest: FilteredRequestEvent<
    BlockingListener<OnBeforeRequestDetails>,
    RequestFilter,
    ExtraInfoSpec | OnBeforeRequestOptions
  >;
  readonly onBeforeSendHeaders: FilteredRequestEvent<
    BlockingListener<OnBeforeSendHeadersDetails>,
    RequestFilter,
    ExtraInfoSpec | OnBeforeSendHeadersOptions
  >;
  readonly onSendHeaders: FilteredRequestEvent<
    (details: OnSendHeadersDetails) => void,
    RequestFilter,
    ExtraInfoSpec | OnSendHeadersOptions
  >;
  readonly onHeadersReceived: FilteredRequestEvent<
    BlockingListener<OnHeadersReceivedDetails>,
    RequestFilter,
    ExtraInfoSpec | OnHeadersReceivedOptions
  >;
  readonly onResponseStarted: FilteredRequestEvent<
    (details: OnResponseStartedDetails) => void,
    RequestFilter,
    ExtraInfoSpec | OnResponseStartedOptions
  >;
  readonly onBeforeRedirect: FilteredRequestEvent<
    (details: OnBeforeRedirectDetails) => void,
    RequestFilter,
    ExtraInfoSpec | OnBeforeRedirectOptions
  >;
  readonly onAuthRequired: FilteredRequestEvent<
    AuthRequiredListener,
    RequestFilter,
    ExtraInfoSpec | OnAuthRequiredOptions
  >;
  readonly onCompleted: FilteredRequestEvent<
    (details: OnCompletedDetails) => void,
    RequestFilter,
    ExtraInfoSpec | OnCompletedOptions
  >;
  readonly onErrorOccurred: FilteredRequestEvent<
    (details: OnErrorOccurredDetails) => void,
    RequestFilter,
    ExtraInfoSpec | OnErrorOccurredOptions
  >;
  readonly onActionIgnored: BrowserEvent<
    (details: OnActionIgnoredDetails) => void
  >;
  readonly MAX_HANDLER_BEHAVIOR_CHANGED_CALLS_PER_10_MINUTES?:
    | number
    | undefined;
}
