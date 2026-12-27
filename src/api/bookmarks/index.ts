import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  BookmarkCreateDetails,
  BookmarkMoveDestination,
  BookmarkSearchQuery,
  BookmarksApi,
  BookmarkTreeNode,
  BookmarkUpdateChanges,
} from '../../types/bookmarks.ts';
import {
  callAsync,
  readNamespaceConstant,
  requireEvent,
} from '../helpers.ts';
import { withBookmarksNativeNamespace } from '../native-namespaces.ts';

export function createBookmarksApi(
  adapter: BrowserAdapter,
): BookmarksApi {
  adapter = withBookmarksNativeNamespace(adapter);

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
    get onCreated() {
      return requireEvent<
        BookmarksApi['onCreated']
      >(adapter, ['bookmarks', 'onCreated']);
    },
    get onRemoved() {
      return requireEvent<
        BookmarksApi['onRemoved']
      >(adapter, ['bookmarks', 'onRemoved']);
    },
    get onChanged() {
      return requireEvent<
        BookmarksApi['onChanged']
      >(adapter, ['bookmarks', 'onChanged']);
    },
    get onMoved() {
      return requireEvent<
        BookmarksApi['onMoved']
      >(adapter, ['bookmarks', 'onMoved']);
    },
    get onChildrenReordered() {
      return requireEvent<
        BookmarksApi['onChildrenReordered']
      >(adapter, ['bookmarks', 'onChildrenReordered']);
    },
    get onImportBegan() {
      return requireEvent<
        BookmarksApi['onImportBegan']
      >(adapter, ['bookmarks', 'onImportBegan']);
    },
    get onImportEnded() {
      return requireEvent<
        BookmarksApi['onImportEnded']
      >(adapter, ['bookmarks', 'onImportEnded']);
    },
  };
}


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
