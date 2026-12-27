import type { BrowserEvent } from '../shared/events.ts';

export type HistoryTransitionType =
  | 'link'
  | 'typed'
  | 'auto_bookmark'
  | 'auto_subframe'
  | 'manual_subframe'
  | 'generated'
  | 'auto_toplevel'
  | 'form_submit'
  | 'reload'
  | 'keyword'
  | 'keyword_generated'
  | (string & {});

export interface HistoryItem {
  readonly id: string;
  readonly lastVisitTime?: number;
  readonly title?: string;
  readonly typedCount?: number;
  readonly url?: string;
  readonly visitCount?: number;
}

export interface UrlDetails {
  readonly url: string;
}

export interface HistoryDeleteRange {
  readonly endTime: number;
  readonly startTime: number;
}

export interface HistorySearchQuery {
  readonly endTime?: number;
  readonly maxResults?: number;
  readonly startTime?: number;
  readonly text: string;
}

export interface VisitItem {
  readonly id: string;
  readonly isLocal?: boolean;
  readonly referringVisitId: string;
  readonly transition: HistoryTransitionType;
  readonly visitId: string;
  readonly visitTime?: number;
}

export interface HistoryVisitRemoved {
  readonly allHistory: boolean;
  readonly urls?: readonly string[];
}

export interface HistoryApi {
  addUrl(details: UrlDetails): Promise<void>;
  deleteAll(): Promise<void>;
  deleteRange(range: HistoryDeleteRange): Promise<void>;
  deleteUrl(details: UrlDetails): Promise<void>;
  getVisits(details: UrlDetails): Promise<VisitItem[]>;
  search(query: HistorySearchQuery): Promise<HistoryItem[]>;
  readonly onVisited: BrowserEvent<(result: HistoryItem) => void>;
  readonly onVisitRemoved: BrowserEvent<
    (removed: HistoryVisitRemoved) => void
  >;
}
