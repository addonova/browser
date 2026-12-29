import type { BrowserAdapter } from '../../adapters/types.ts';
import type { ManagementApi } from '../../types/management.ts';
import { composeApi } from '../helpers.ts';
import { withManagementNativeNamespace } from '../native-namespaces.ts';
import { createManagementEvents } from './events.ts';
import { createManagementMethods } from './methods.ts';

export function createManagementApi(adapter: BrowserAdapter): ManagementApi {
  const nativeAdapter = withManagementNativeNamespace(adapter);

  return composeApi(
    createManagementMethods(nativeAdapter),
    createManagementEvents(nativeAdapter),
  );
}

export { createManagementEvents } from './events.ts';
export { createManagementMethods } from './methods.ts';

export type {
  ExtensionDisabledReason,
  ExtensionInfo,
  ExtensionInstallType,
  ExtensionType,
  GetSelfResult,
  IconInfo,
  LaunchType,
  ManagementApi,
  UninstallOptions,
} from '../../types/management.ts';
