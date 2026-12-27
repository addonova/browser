import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  Frame,
  GetAllFramesDetails,
  GetFrameDetails,
  GetFrameResult,
  WebNavigationApi,
} from '../../types/web-navigation.ts';
import { callAsync, requireEvent } from '../helpers.ts';
import { withWebNavigationNativeNamespace } from '../native-namespaces.ts';

export function createWebNavigationApi(
  adapter: BrowserAdapter,
): WebNavigationApi {
  adapter = withWebNavigationNativeNamespace(adapter);

  return {
    getAllFrames(
      details: GetAllFramesDetails,
    ): Promise<Frame[] | null | undefined> {
      return callAsync<Frame[] | null | undefined>(
        adapter,
        ['webNavigation', 'getAllFrames'],
        details,
      );
    },
    getFrame(
      details: GetFrameDetails,
    ): Promise<GetFrameResult | null | undefined> {
      return callAsync<GetFrameResult | null | undefined>(
        adapter,
        ['webNavigation', 'getFrame'],
        details,
      );
    },
    get onBeforeNavigate() {
      return requireEvent<
        WebNavigationApi['onBeforeNavigate']
      >(adapter, ['webNavigation', 'onBeforeNavigate']);
    },
    get onCommitted() {
      return requireEvent<WebNavigationApi['onCommitted']>(adapter, [
        'webNavigation',
        'onCommitted',
      ]);
    },
    get onDOMContentLoaded() {
      return requireEvent<WebNavigationApi['onDOMContentLoaded']>(adapter, [
        'webNavigation',
        'onDOMContentLoaded',
      ]);
    },
    get onCompleted() {
      return requireEvent<WebNavigationApi['onCompleted']>(adapter, [
        'webNavigation',
        'onCompleted',
      ]);
    },
    get onErrorOccurred() {
      return requireEvent<WebNavigationApi['onErrorOccurred']>(adapter, [
        'webNavigation',
        'onErrorOccurred',
      ]);
    },
    get onCreatedNavigationTarget() {
      return requireEvent<WebNavigationApi['onCreatedNavigationTarget']>(
        adapter,
        ['webNavigation', 'onCreatedNavigationTarget'],
      );
    },
    get onReferenceFragmentUpdated() {
      return requireEvent<WebNavigationApi['onReferenceFragmentUpdated']>(
        adapter,
        ['webNavigation', 'onReferenceFragmentUpdated'],
      );
    },
    get onHistoryStateUpdated() {
      return requireEvent<WebNavigationApi['onHistoryStateUpdated']>(
        adapter,
        ['webNavigation', 'onHistoryStateUpdated'],
      );
    },
    get onTabReplaced() {
      return requireEvent<WebNavigationApi['onTabReplaced']>(adapter, [
        'webNavigation',
        'onTabReplaced',
      ]);
    },
  };
}

export type {
  DocumentLifecycle,
  EventUrlFilter,
  Frame,
  FrameType,
  GetAllFramesDetails,
  GetFrameDetails,
  GetFrameResult,
  NavigationDetails,
  NavigationErrorDetails,
  NavigationFilter,
  OnBeforeNavigateDetails,
  OnCommittedDetails,
  OnCompletedDetails,
  OnCreatedNavigationTargetDetails,
  OnTabReplacedDetails,
  TransitionQualifier,
  TransitionType,
  UrlFilter,
  WebNavigationApi,
} from '../../types/web-navigation.ts';
