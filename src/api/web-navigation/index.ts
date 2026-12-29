import type { BrowserAdapter } from '../../adapters/types.ts';
import type { WebNavigationApi } from '../../types/web-navigation.ts';
import { composeApi } from '../helpers.ts';
import { withWebNavigationNativeNamespace } from '../native-namespaces.ts';
import { createWebNavigationEvents } from './events.ts';
import { createWebNavigationMethods } from './methods.ts';

export function createWebNavigationApi(
  adapter: BrowserAdapter,
): WebNavigationApi {
  const nativeAdapter = withWebNavigationNativeNamespace(adapter);

  return composeApi(
    createWebNavigationMethods(nativeAdapter),
    createWebNavigationEvents(nativeAdapter),
  );
}

export { createWebNavigationEvents } from './events.ts';
export { createWebNavigationMethods } from './methods.ts';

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
