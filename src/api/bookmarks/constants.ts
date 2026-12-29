import type { BrowserAdapter } from '../../adapters/types.ts';
import type { BookmarksApi } from '../../types/bookmarks.ts';
import { readNamespaceConstant } from '../helpers.ts';

export type BookmarkConstants = Pick<
  BookmarksApi,
  | 'MAX_SUSTAINED_WRITE_OPERATIONS_PER_MINUTE'
  | 'MAX_WRITE_OPERATIONS_PER_HOUR'
  | 'ROOT_NODE_ID'
>;

export function createBookmarkConstants(
  adapter: BrowserAdapter,
): BookmarkConstants {
  return {
    get MAX_SUSTAINED_WRITE_OPERATIONS_PER_MINUTE(): number | undefined {
      return readNamespaceConstant<number>(adapter, [
        'bookmarks',
        'MAX_SUSTAINED_WRITE_OPERATIONS_PER_MINUTE',
      ]);
    },
    get MAX_WRITE_OPERATIONS_PER_HOUR(): number | undefined {
      return readNamespaceConstant<number>(adapter, [
        'bookmarks',
        'MAX_WRITE_OPERATIONS_PER_HOUR',
      ]);
    },
    get ROOT_NODE_ID(): string | undefined {
      return readNamespaceConstant<string>(adapter, [
        'bookmarks',
        'ROOT_NODE_ID',
      ]);
    },
  };
}
