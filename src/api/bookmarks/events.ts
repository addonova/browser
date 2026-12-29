import type { BrowserAdapter } from '../../adapters/types.ts';
import type { BookmarksApi } from '../../types/bookmarks.ts';
import { defineEventGetters } from '../helpers.ts';

export type BookmarkEvents = Pick<
  BookmarksApi,
  | 'onChildrenReordered'
  | 'onChanged'
  | 'onCreated'
  | 'onImportBegan'
  | 'onImportEnded'
  | 'onMoved'
  | 'onRemoved'
>;

export function createBookmarkEvents(
  adapter: BrowserAdapter,
): BookmarkEvents {
  return defineEventGetters<BookmarksApi, keyof BookmarkEvents>(
    adapter,
    ['bookmarks'],
    [
      'onCreated',
      'onRemoved',
      'onChanged',
      'onMoved',
      'onChildrenReordered',
      'onImportBegan',
      'onImportEnded',
    ],
  );
}
