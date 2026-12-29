import type { BrowserAdapter } from '../../adapters/types.ts';
import type { DownloadsApi } from '../../types/downloads.ts';
import { composeApi } from '../helpers.ts';
import { withDownloadsNativeNamespace } from '../native-namespaces.ts';
import { createDownloadEvents } from './events.ts';
import { createDownloadMethods } from './methods.ts';

export function createDownloadsApi(
  adapter: BrowserAdapter,
): DownloadsApi {
  const nativeAdapter = withDownloadsNativeNamespace(adapter);

  return composeApi(
    createDownloadMethods(nativeAdapter),
    createDownloadEvents(nativeAdapter),
  );
}

export { createDownloadEvents } from './events.ts';
export { createDownloadMethods } from './methods.ts';

export type {
  BooleanDelta,
  DangerType,
  DoubleDelta,
  DownloadDelta,
  DownloadHeader,
  DownloadItem,
  DownloadOptions,
  DownloadQuery,
  DownloadsApi,
  FilenameConflictAction,
  FilenameSuggestion,
  GetFileIconOptions,
  HttpMethod,
  InterruptReason,
  State,
  StringDelta,
  UiOptions,
} from '../../types/downloads.ts';
