import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  DownloadItem,
  DownloadOptions,
  DownloadQuery,
  DownloadsApi,
  GetFileIconOptions,
  UiOptions,
} from '../../types/downloads.ts';
import { callAsync, callSync } from '../helpers.ts';

export type DownloadMethods = Pick<
  DownloadsApi,
  | 'acceptDanger'
  | 'cancel'
  | 'download'
  | 'erase'
  | 'getFileIcon'
  | 'open'
  | 'pause'
  | 'removeFile'
  | 'resume'
  | 'search'
  | 'setShelfEnabled'
  | 'setUiOptions'
  | 'show'
  | 'showDefaultFolder'
>;

export function createDownloadMethods(
  adapter: BrowserAdapter,
): DownloadMethods {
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
  };
}
