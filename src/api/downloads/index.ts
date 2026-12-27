import type { BrowserAdapter } from '../../adapters/types.ts';
import type { BrowserEvent } from '../../shared/events.ts';
import type {
  DownloadItem,
  DownloadOptions,
  DownloadQuery,
  DownloadsApi,
  FilenameSuggestion,
  GetFileIconOptions,
  UiOptions,
} from '../../types/downloads.ts';
import {
  callAsync,
  callSync,
  requireEvent,
} from '../helpers.ts';
import { withDownloadsNativeNamespace } from '../native-namespaces.ts';

export function createDownloadsApi(
  adapter: BrowserAdapter,
): DownloadsApi {
  adapter = withDownloadsNativeNamespace(adapter);

  return {
    acceptDanger(downloadId: number): Promise<void> {
      return callAsync<void>(
        adapter,
        ['downloads', 'acceptDanger'],
        downloadId,
      );
    },
    download(options: DownloadOptions): Promise<number> {
      return callAsync<number>(
        adapter,
        ['downloads', 'download'],
        options,
      );
    },
    cancel(downloadId: number): Promise<void> {
      return callAsync<void>(
        adapter,
        ['downloads', 'cancel'],
        downloadId,
      );
    },
    erase(query: DownloadQuery): Promise<number[] | number> {
      return callAsync<number[] | number>(
        adapter,
        ['downloads', 'erase'],
        query,
      );
    },
    getFileIcon(
      downloadId: number,
      options?: GetFileIconOptions,
    ): Promise<string | undefined> {
      return options === undefined
        ? callAsync<string | undefined>(
            adapter,
            ['downloads', 'getFileIcon'],
            downloadId,
          )
        : callAsync<string | undefined>(
            adapter,
            ['downloads', 'getFileIcon'],
            downloadId,
            options,
          );
    },
    open(downloadId: number): void | Promise<void> {
      return callSync<void | Promise<void>>(
        adapter,
        ['downloads', 'open'],
        downloadId,
      );
    },
    pause(downloadId: number): Promise<void> {
      return callAsync<void>(
        adapter,
        ['downloads', 'pause'],
        downloadId,
      );
    },
    removeFile(downloadId: number): Promise<void> {
      return callAsync<void>(
        adapter,
        ['downloads', 'removeFile'],
        downloadId,
      );
    },
    resume(downloadId: number): Promise<void> {
      return callAsync<void>(
        adapter,
        ['downloads', 'resume'],
        downloadId,
      );
    },
    search(query?: DownloadQuery): Promise<DownloadItem[]> {
      return query === undefined
        ? callAsync<DownloadItem[]>(
            adapter,
            ['downloads', 'search'],
          )
        : callAsync<DownloadItem[]>(
            adapter,
            ['downloads', 'search'],
            query,
          );
    },
    setShelfEnabled(enabled: boolean): void {
      return callSync<void>(
        adapter,
        ['downloads', 'setShelfEnabled'],
        enabled,
      );
    },
    setUiOptions(options: UiOptions): Promise<void> {
      return callAsync<void>(
        adapter,
        ['downloads', 'setUiOptions'],
        options,
      );
    },
    show(downloadId: number): void | Promise<void> {
      return callSync<void | Promise<void>>(
        adapter,
        ['downloads', 'show'],
        downloadId,
      );
    },
    showDefaultFolder(): void | Promise<void> {
      return callSync<void | Promise<void>>(
        adapter,
        ['downloads', 'showDefaultFolder'],
      );
    },
    get onChanged() {
      return requireEvent<
        DownloadsApi['onChanged']
      >(adapter, ['downloads', 'onChanged']);
    },
    get onCreated() {
      return requireEvent<
        DownloadsApi['onCreated']
      >(adapter, ['downloads', 'onCreated']);
    },
    get onDeterminingFilename() {
      return requireEvent<
        BrowserEvent<
          (
            downloadItem: DownloadItem,
            suggest: (suggestion?: FilenameSuggestion) => void,
          ) => void | boolean
        >
      >(adapter, ['downloads', 'onDeterminingFilename']);
    },
    get onErased() {
      return requireEvent<
        DownloadsApi['onErased']
      >(adapter, ['downloads', 'onErased']);
    },
  };
}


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
