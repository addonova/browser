import type { BrowserAdapter } from '../../adapters/types.ts';
import type { RuntimeApi } from '../../types/runtime.ts';
import { composeApi } from '../helpers.ts';
import { createRuntimeEvents } from './events.ts';
import { createRuntimeMethods } from './methods.ts';
import { createRuntimeProperties } from './properties.ts';

export function createRuntimeApi(adapter: BrowserAdapter): RuntimeApi {
  return composeApi(
    createRuntimeProperties(adapter),
    createRuntimeMethods(adapter),
    createRuntimeEvents(adapter),
  );
}

export { createRuntimeEvents } from './events.ts';
export { createRuntimeMethods } from './methods.ts';
export { createRuntimeProperties } from './properties.ts';

export type {
  ConnectInfo,
  ContextFilter,
  ContextType,
  DirectoryEntry,
  ExtensionContext,
  ExtensionContextFilter,
  ExtensionContextType,
  ExtensionLoadDetails,
  InstallDetails,
  Manifest,
  MessageOptions,
  MessageSender,
  OnInstalledReason,
  OnLoadedReason,
  OnRestartRequiredReason,
  PlatformArch,
  PlatformInfo,
  PlatformNaclArch,
  PlatformOs,
  Port,
  RequestUpdateCheckResult,
  RequestUpdateCheckStatus,
  RuntimeApi,
  RuntimeLastError,
  SendResponse,
  UpdateAvailableDetails,
} from '../../types/runtime.ts';
