import type { BrowserEvent } from '../shared/events.ts';

export type ExtensionDisabledReason =
  | 'unknown'
  | 'permissions_increase'
  | (string & {});

export type ExtensionInstallType =
  | 'admin'
  | 'development'
  | 'normal'
  | 'sideload'
  | (string & {});

export type ExtensionType =
  | 'app'
  | 'extension'
  | 'theme'
  | 'user_script'
  | 'hosted_app'
  | 'packaged_app'
  | 'legacy_packaged_app'
  | (string & {});

export type LaunchType =
  | 'OPEN_AS_REGULAR_TAB'
  | 'OPEN_AS_FULLSCREEN'
  | 'OPEN_AS_PINNED_TAB'
  | 'OPEN_AS_WINDOW'
  | (string & {});

export interface IconInfo {
  readonly size: number;
  readonly url: string;
}

export interface UninstallOptions {
  readonly showConfirmDialog?: boolean;
}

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
  readonly [key: string]: unknown;
}

export interface ExtensionInfo extends GetSelfResult {
  readonly id: string;
  readonly name: string;
  readonly shortName?: string;
  readonly version: string;
  readonly versionName?: string;
  readonly description: string;
  readonly iconUrl?: string;
  readonly defaultLocale?: string;
  readonly installType: ExtensionInstallType;
  readonly isEnabled: boolean;
  readonly mayDisable: boolean;
  readonly mayEnable?: boolean;
  readonly disabledReason?: ExtensionDisabledReason;
  readonly offlineEnabled?: boolean;
  readonly type?: ExtensionType;
  readonly availableLaunchTypes?: readonly LaunchType[];
  readonly launchType?: LaunchType;
  readonly isApp?: boolean;
  readonly hostPermissions?: readonly string[];
  readonly icons?: readonly IconInfo[];
}

export interface ManagementApi {
  createAppShortcut(id: string): Promise<void>;
  generateAppForLink(url: string, title: string): Promise<ExtensionInfo>;
  get(id: string): Promise<ExtensionInfo>;
  getAll(): Promise<ExtensionInfo[]>;
  getPermissionWarningsById(id: string): Promise<string[]>;
  getPermissionWarningsByManifest(
    manifestStr: string | Record<string, unknown>,
  ): Promise<string[]>;
  getSelf(): Promise<GetSelfResult>;
  installReplacementWebApp(): Promise<void>;
  launchApp(id: string): Promise<void>;
  setEnabled(id: string, enabled: boolean): Promise<void>;
  setLaunchType(id: string, launchType: LaunchType): Promise<void>;
  uninstall(id: string): Promise<void>;
  uninstallSelf(options?: UninstallOptions): Promise<void>;
  readonly onDisabled: BrowserEvent<(info: ExtensionInfo) => void>;
  readonly onEnabled: BrowserEvent<(info: ExtensionInfo) => void>;
  readonly onInstalled: BrowserEvent<(info: ExtensionInfo) => void>;
  readonly onUninstalled: BrowserEvent<(id: string) => void>;
}
