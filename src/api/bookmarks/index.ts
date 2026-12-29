import type { BrowserAdapter } from '../../adapters/types.ts';
import type { BookmarksApi } from '../../types/bookmarks.ts';
import { composeApi } from '../helpers.ts';
import { withBookmarksNativeNamespace } from '../native-namespaces.ts';
import { createBookmarkConstants } from './constants.ts';
import { createBookmarkEvents } from './events.ts';
import { createBookmarkTree } from './tree.ts';

export function createBookmarksApi(
  adapter: BrowserAdapter,
): BookmarksApi {
  const nativeAdapter = withBookmarksNativeNamespace(adapter);

  return composeApi(
    createBookmarkTree(nativeAdapter),
    createBookmarkConstants(nativeAdapter),
    createBookmarkEvents(nativeAdapter),
  );
}

export { createBookmarkConstants } from './constants.ts';
export { createBookmarkEvents } from './events.ts';
export { createBookmarkTree } from './tree.ts';

export type {
  BookmarkChangeInfo,
  BookmarkCreateDetails,
  BookmarkMoveDestination,
  BookmarkMoveInfo,
  BookmarkReorderInfo,
  BookmarkRemoveInfo,
  BookmarkSearchQuery,
  BookmarksApi,
  BookmarkTreeNode,
  BookmarkUpdateChanges,
  FolderType,
} from '../../types/bookmarks.ts';
