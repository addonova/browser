import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  BookmarkCreateDetails,
  BookmarkMoveDestination,
  BookmarkSearchQuery,
  BookmarksApi,
  BookmarkTreeNode,
  BookmarkUpdateChanges,
} from '../../types/bookmarks.ts';
import { callAsync } from '../helpers.ts';

export type BookmarkTree = Omit<
  BookmarksApi,
  | `on${string}`
  | 'MAX_SUSTAINED_WRITE_OPERATIONS_PER_MINUTE'
  | 'MAX_WRITE_OPERATIONS_PER_HOUR'
  | 'ROOT_NODE_ID'
>;

export function createBookmarkTree(adapter: BrowserAdapter): BookmarkTree {
  return {
    getTree(): Promise<BookmarkTreeNode[]> {
      return callAsync<BookmarkTreeNode[]>(
        adapter,
        ['bookmarks', 'getTree'],
      );
    },
    getChildren(id: string): Promise<BookmarkTreeNode[]> {
      return callAsync<BookmarkTreeNode[]>(
        adapter,
        ['bookmarks', 'getChildren'],
        id,
      );
    },
    getRecent(numberOfItems: number): Promise<BookmarkTreeNode[]> {
      return callAsync<BookmarkTreeNode[]>(
        adapter,
        ['bookmarks', 'getRecent'],
        numberOfItems,
      );
    },
    getSubTree(id: string): Promise<BookmarkTreeNode[]> {
      return callAsync<BookmarkTreeNode[]>(
        adapter,
        ['bookmarks', 'getSubTree'],
        id,
      );
    },
    search(
      query: string | BookmarkSearchQuery,
    ): Promise<BookmarkTreeNode[]> {
      return callAsync<BookmarkTreeNode[]>(
        adapter,
        ['bookmarks', 'search'],
        query,
      );
    },
    get(
      idOrIdList: string | readonly string[],
    ): Promise<BookmarkTreeNode[]> {
      return callAsync<BookmarkTreeNode[]>(
        adapter,
        ['bookmarks', 'get'],
        idOrIdList,
      );
    },
    create(details: BookmarkCreateDetails): Promise<BookmarkTreeNode> {
      return callAsync<BookmarkTreeNode>(
        adapter,
        ['bookmarks', 'create'],
        details,
      );
    },
    update(
      id: string,
      changes: BookmarkUpdateChanges,
    ): Promise<BookmarkTreeNode> {
      return callAsync<BookmarkTreeNode>(
        adapter,
        ['bookmarks', 'update'],
        id,
        changes,
      );
    },
    move(
      id: string,
      destination: BookmarkMoveDestination,
    ): Promise<BookmarkTreeNode> {
      return callAsync<BookmarkTreeNode>(
        adapter,
        ['bookmarks', 'move'],
        id,
        destination,
      );
    },
    remove(id: string): Promise<void> {
      return callAsync<void>(
        adapter,
        ['bookmarks', 'remove'],
        id,
      );
    },
    removeTree(id: string): Promise<void> {
      return callAsync<void>(
        adapter,
        ['bookmarks', 'removeTree'],
        id,
      );
    },
  };
}
