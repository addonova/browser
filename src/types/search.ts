export type SearchDisposition =
  | 'CURRENT_TAB'
  | 'NEW_TAB'
  | 'NEW_WINDOW'
  | (string & {});

export interface SearchQueryInfo {
  readonly disposition?: SearchDisposition;
  readonly tabId?: number;
  readonly text: string;
}

export interface SearchApi {
  query(queryInfo: SearchQueryInfo): Promise<void>;
}
