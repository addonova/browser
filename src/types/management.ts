export interface GetSelfResult {
  readonly id?: string;
  readonly installType?: string;
  readonly name?: string;
  readonly version?: string;
  readonly description?: string;
  readonly isEnabled?: boolean;
  readonly mayDisable?: boolean;
  readonly updateUrl?: string;
  readonly homepageUrl?: string;
  readonly offlineEnabled?: boolean;
  readonly optionsUrl?: string;
  readonly permissions?: readonly string[];
}

export interface ManagementApi {
  getSelf(): Promise<GetSelfResult>;
}
