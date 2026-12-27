import type {
  BrowserEvent,
  FilteredBrowserEvent,
} from '../shared/events.ts';

export type TransitionQualifier =
  | 'client_redirect'
  | 'server_redirect'
  | 'forward_back'
  | 'from_address_bar';

export type TransitionType =
  | 'link'
  | 'typed'
  | 'auto_bookmark'
  | 'auto_subframe'
  | 'manual_subframe'
  | 'generated'
  | 'start_page'
  | 'form_submit'
  | 'reload'
  | 'keyword'
  | 'keyword_generated'
  | 'autoreload';

export type DocumentLifecycle =
  | 'pending_initialization'
  | 'prerender'
  | 'active'
  | 'cached'
  | 'pending_deletion'
  | (string & {});

export type FrameType =
  | 'outermost_frame'
  | 'fenced_frame'
  | 'sub_frame'
  | (string & {});

export interface UrlFilter {
  readonly hostContains?: string;
  readonly hostEquals?: string;
  readonly hostPrefix?: string;
  readonly hostSuffix?: string;
  readonly pathContains?: string;
  readonly pathEquals?: string;
  readonly pathPrefix?: string;
  readonly pathSuffix?: string;
  readonly queryContains?: string;
  readonly queryEquals?: string;
  readonly queryPrefix?: string;
  readonly querySuffix?: string;
  readonly urlContains?: string;
  readonly urlEquals?: string;
  readonly urlMatches?: string;
  readonly originAndPathMatches?: string;
  readonly urlPrefix?: string;
  readonly urlSuffix?: string;
  readonly schemes?: readonly string[];
  readonly ports?: readonly (number | readonly number[])[];
  readonly predecessorHostContains?: string;
  readonly predecessorHostEquals?: string;
  readonly predecessorHostPrefix?: string;
  readonly predecessorHostSuffix?: string;
  readonly predecessorUrlContains?: string;
  readonly predecessorUrlEquals?: string;
  readonly predecessorUrlMatches?: string;
  readonly predecessorOriginAndPathMatches?: string;
  readonly predecessorUrlPrefix?: string;
  readonly predecessorUrlSuffix?: string;
  readonly predecessorPathContains?: string;
  readonly predecessorPathEquals?: string;
  readonly predecessorPathPrefix?: string;
  readonly predecessorPathSuffix?: string;
  readonly predecessorQueryContains?: string;
  readonly predecessorQueryEquals?: string;
  readonly predecessorQueryPrefix?: string;
  readonly predecessorQuerySuffix?: string;
  readonly predecessorSchemes?: readonly string[];
  readonly predecessorPorts?: readonly (number | readonly number[])[];
  [key: string]: unknown;
}

export interface NavigationFilter {
  readonly url?: readonly UrlFilter[];
  [key: string]: unknown;
}

export type EventUrlFilter = UrlFilter | NavigationFilter;

export interface NavigationDetails {
  readonly tabId: number;
  readonly frameId: number;
  readonly parentFrameId?: number;
  readonly parentDocumentId?: string;
  readonly documentId?: string;
  readonly documentLifecycle?: DocumentLifecycle;
  readonly frameType?: FrameType;
  readonly url: string;
  readonly processId?: number;
  readonly timeStamp: number;
  readonly [key: string]: unknown;
}

export interface OnBeforeNavigateDetails extends NavigationDetails {
  readonly parentFrameId: number;
  readonly documentLifecycle?: DocumentLifecycle;
  readonly frameType?: FrameType;
}

export interface OnCommittedDetails extends NavigationDetails {
  readonly documentId?: string;
  readonly documentLifecycle?: DocumentLifecycle;
  readonly frameType?: FrameType;
  readonly transitionType: TransitionType | (string & {});
  readonly transitionQualifiers?: readonly (
    | TransitionQualifier
    | (string & {})
  )[];
}

export interface OnCompletedDetails extends NavigationDetails {
  readonly documentId?: string;
  readonly documentLifecycle?: DocumentLifecycle;
  readonly frameType?: FrameType;
  readonly httpStatusCode?: number;
}

export interface NavigationErrorDetails extends NavigationDetails {
  readonly error: string;
}

export interface OnCreatedNavigationTargetDetails {
  readonly tabId: number;
  readonly sourceTabId: number;
  readonly sourceProcessId?: number;
  readonly sourceFrameId: number;
  readonly url: string;
  readonly timeStamp: number;
  readonly windowId?: number;
  [key: string]: unknown;
}

export interface OnTabReplacedDetails {
  readonly replacedTabId: number;
  readonly tabId: number;
  readonly timeStamp: number;
}

export interface GetAllFramesDetails {
  readonly tabId: number;
}

export interface GetFrameDetails {
  readonly tabId?: number;
  readonly frameId?: number;
  readonly processId?: number;
  readonly documentId?: string;
}

export interface GetFrameResult {
  readonly url?: string;
  readonly error?: string;
  readonly errorOccurred?: boolean;
  readonly parentFrameId?: number;
  readonly documentId?: string;
  readonly parentDocumentId?: string;
  readonly documentLifecycle?: DocumentLifecycle;
  readonly frameType?: FrameType;
  readonly processId?: number;
  [key: string]: unknown;
}

export interface Frame {
  readonly frameId: number;
  readonly parentFrameId: number;
  readonly url: string;
  readonly error?: string;
  readonly errorOccurred?: boolean;
  readonly documentId?: string;
  readonly parentDocumentId?: string;
  readonly documentLifecycle?: DocumentLifecycle;
  readonly frameType?: FrameType;
  readonly processId?: number;
}

export interface WebNavigationApi {
  getAllFrames(
    details: GetAllFramesDetails,
  ): Promise<Frame[] | null | undefined>;
  getFrame(
    details: GetFrameDetails,
  ): Promise<GetFrameResult | null | undefined>;
  readonly onBeforeNavigate: FilteredBrowserEvent<
    (details: OnBeforeNavigateDetails) => void,
    EventUrlFilter
  >;
  readonly onCommitted: FilteredBrowserEvent<
    (details: OnCommittedDetails) => void,
    EventUrlFilter
  >;
  readonly onDOMContentLoaded: FilteredBrowserEvent<
    (details: NavigationDetails) => void,
    EventUrlFilter
  >;
  readonly onCompleted: FilteredBrowserEvent<
    (details: OnCompletedDetails) => void,
    EventUrlFilter
  >;
  readonly onErrorOccurred: FilteredBrowserEvent<
    (details: NavigationErrorDetails) => void,
    EventUrlFilter
  >;
  readonly onCreatedNavigationTarget: FilteredBrowserEvent<
    (details: OnCreatedNavigationTargetDetails) => void,
    EventUrlFilter
  >;
  readonly onReferenceFragmentUpdated: FilteredBrowserEvent<
    (details: OnCommittedDetails) => void,
    EventUrlFilter
  >;
  readonly onHistoryStateUpdated: FilteredBrowserEvent<
    (details: OnCommittedDetails) => void,
    EventUrlFilter
  >;
  readonly onTabReplaced: BrowserEvent<
    (details: OnTabReplacedDetails) => void
  >;
}
