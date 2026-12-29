import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  ExtensionInfo,
  GetSelfResult,
  LaunchType,
  ManagementApi,
  UninstallOptions,
} from '../../types/management.ts';
import { callAsync } from '../helpers.ts';

export type ManagementMethods = Pick<
  ManagementApi,
  | 'createAppShortcut'
  | 'generateAppForLink'
  | 'get'
  | 'getAll'
  | 'getPermissionWarningsById'
  | 'getPermissionWarningsByManifest'
  | 'getSelf'
  | 'installReplacementWebApp'
  | 'launchApp'
  | 'setEnabled'
  | 'setLaunchType'
  | 'uninstall'
  | 'uninstallSelf'
>;

export function createManagementMethods(
  adapter: BrowserAdapter,
): ManagementMethods {
  return {
    createAppShortcut(id: string): Promise<void> {
      return callAsync<void>(adapter, ['management', 'createAppShortcut'], id);
    },
    generateAppForLink(
      url: string,
      title: string,
    ): Promise<ExtensionInfo> {
      return callAsync<ExtensionInfo>(
        adapter,
        ['management', 'generateAppForLink'],
        url,
        title,
      );
    },
    get(id: string): Promise<ExtensionInfo> {
      return callAsync<ExtensionInfo>(adapter, ['management', 'get'], id);
    },
    getAll(): Promise<ExtensionInfo[]> {
      return callAsync<ExtensionInfo[]>(adapter, ['management', 'getAll']);
    },
    getPermissionWarningsById(id: string): Promise<string[]> {
      return callAsync<string[]>(
        adapter,
        ['management', 'getPermissionWarningsById'],
        id,
      );
    },
    getPermissionWarningsByManifest(
      manifestStr: string | Record<string, unknown>,
    ): Promise<string[]> {
      return callAsync<string[]>(
        adapter,
        ['management', 'getPermissionWarningsByManifest'],
        manifestStr,
      );
    },
    getSelf(): Promise<GetSelfResult> {
      return callAsync<GetSelfResult>(adapter, ['management', 'getSelf']);
    },
    installReplacementWebApp(): Promise<void> {
      return callAsync<void>(
        adapter,
        ['management', 'installReplacementWebApp'],
      );
    },
    launchApp(id: string): Promise<void> {
      return callAsync<void>(adapter, ['management', 'launchApp'], id);
    },
    setEnabled(id: string, enabled: boolean): Promise<void> {
      return callAsync<void>(
        adapter,
        ['management', 'setEnabled'],
        id,
        enabled,
      );
    },
    setLaunchType(id: string, launchType: LaunchType): Promise<void> {
      return callAsync<void>(
        adapter,
        ['management', 'setLaunchType'],
        id,
        launchType,
      );
    },
    uninstall(id: string): Promise<void> {
      return callAsync<void>(adapter, ['management', 'uninstall'], id);
    },
    uninstallSelf(options?: UninstallOptions): Promise<void> {
      return options === undefined
        ? callAsync<void>(adapter, ['management', 'uninstallSelf'])
        : callAsync<void>(
            adapter,
            ['management', 'uninstallSelf'],
            options,
          );
    },
  };
}
