export interface DataTypeSet {
  readonly appcache?: boolean;
  readonly cache?: boolean;
  readonly cacheStorage?: boolean;
  readonly cookies?: boolean;
  readonly downloads?: boolean;
  readonly fileSystems?: boolean;
  readonly formData?: boolean;
  readonly history?: boolean;
  readonly indexedDB?: boolean;
  readonly localStorage?: boolean;
  readonly passwords?: boolean;
  readonly pluginData?: boolean;
  readonly serverBoundCertificates?: boolean;
  readonly serviceWorkers?: boolean;
  readonly webSQL?: boolean;
}

export interface OriginTypes {
  readonly extension?: boolean;
  readonly protectedWeb?: boolean;
  readonly unprotectedWeb?: boolean;
}

export interface RemovalOptions {
  readonly excludeOrigins?: readonly string[];
  readonly originTypes?: OriginTypes;
  readonly origins?: readonly string[];
  readonly since?: number;
}

export interface BrowsingDataSettingsResult {
  readonly dataToRemove: DataTypeSet;
  readonly dataToRemoveOptions?: readonly string[];
  readonly options: RemovalOptions;
  readonly [key: string]: unknown;
}

export interface BrowsingDataApi {
  remove(
    options: RemovalOptions,
    dataToRemove: DataTypeSet,
  ): Promise<void>;
  removeAppcache(options: RemovalOptions): Promise<void>;
  removeCache(options: RemovalOptions): Promise<void>;
  removeCacheStorage(options: RemovalOptions): Promise<void>;
  removeCookies(options: RemovalOptions): Promise<void>;
  removeDownloads(options: RemovalOptions): Promise<void>;
  removeFileSystems(options: RemovalOptions): Promise<void>;
  removeFormData(options: RemovalOptions): Promise<void>;
  removeHistory(options: RemovalOptions): Promise<void>;
  removeIndexedDB(options: RemovalOptions): Promise<void>;
  removeLocalStorage(options: RemovalOptions): Promise<void>;
  removePasswords(options: RemovalOptions): Promise<void>;
  removePluginData(options: RemovalOptions): Promise<void>;
  removeServiceWorkers(options: RemovalOptions): Promise<void>;
  removeWebSQL(options: RemovalOptions): Promise<void>;
  settings(): Promise<BrowsingDataSettingsResult>;
}
