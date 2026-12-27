export interface MostVisitedURL {
  readonly title: string;
  readonly url: string;
}

export interface TopSitesApi {
  get(): Promise<MostVisitedURL[]>;
}
