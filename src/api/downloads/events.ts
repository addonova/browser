import type { BrowserAdapter } from '../../adapters/types.ts';
import type { DownloadsApi } from '../../types/downloads.ts';
import { defineEventGetters } from '../helpers.ts';

export type DownloadEvents = Pick<
  DownloadsApi,
  'onChanged' | 'onCreated' | 'onDeterminingFilename' | 'onErased'
>;

export function createDownloadEvents(adapter: BrowserAdapter): DownloadEvents {
  return defineEventGetters<DownloadsApi, keyof DownloadEvents>(
    adapter,
    ['downloads'],
    ['onChanged', 'onCreated', 'onDeterminingFilename', 'onErased'],
  );
}
