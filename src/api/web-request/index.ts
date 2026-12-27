import type { BrowserAdapter } from '../../adapters/types.ts';
import type { WebRequestApi } from '../../types/web-request.ts';
import {
  callAsync,
  readNamespaceConstant,
  requireEvent,
} from '../helpers.ts';
import { withWebRequestNativeNamespace } from '../native-namespaces.ts';

export function createWebRequestApi(
  adapter: BrowserAdapter,
): WebRequestApi {
  adapter = withWebRequestNativeNamespace(adapter);
  const target = ['webRequest'] as const;

  return {
    handlerBehaviorChanged(): Promise<void> {
      return callAsync<void>(adapter, ['webRequest', 'handlerBehaviorChanged']);
    },
    get MAX_HANDLER_BEHAVIOR_CHANGED_CALLS_PER_10_MINUTES() {
      return readNamespaceConstant<number>(adapter, [
        ...target,
        'MAX_HANDLER_BEHAVIOR_CHANGED_CALLS_PER_10_MINUTES',
      ]);
    },
    get onBeforeRequest() {
      return requireEvent<
        WebRequestApi['onBeforeRequest']
      >(adapter, ['webRequest', 'onBeforeRequest']);
    },
    get onBeforeSendHeaders() {
      return requireEvent<
        WebRequestApi['onBeforeSendHeaders']
      >(adapter, ['webRequest', 'onBeforeSendHeaders']);
    },
    get onSendHeaders() {
      return requireEvent<
        WebRequestApi['onSendHeaders']
      >(adapter, ['webRequest', 'onSendHeaders']);
    },
    get onHeadersReceived() {
      return requireEvent<
        WebRequestApi['onHeadersReceived']
      >(adapter, ['webRequest', 'onHeadersReceived']);
    },
    get onResponseStarted() {
      return requireEvent<
        WebRequestApi['onResponseStarted']
      >(adapter, ['webRequest', 'onResponseStarted']);
    },
    get onCompleted() {
      return requireEvent<
        WebRequestApi['onCompleted']
      >(adapter, ['webRequest', 'onCompleted']);
    },
    get onErrorOccurred() {
      return requireEvent<
        WebRequestApi['onErrorOccurred']
      >(adapter, ['webRequest', 'onErrorOccurred']);
    },
    get onBeforeRedirect() {
      return requireEvent<WebRequestApi['onBeforeRedirect']>(adapter, [
        'webRequest',
        'onBeforeRedirect',
      ]);
    },
    get onAuthRequired() {
      return requireEvent<WebRequestApi['onAuthRequired']>(adapter, [
        'webRequest',
        'onAuthRequired',
      ]);
    },
    get onActionIgnored() {
      return requireEvent<WebRequestApi['onActionIgnored']>(adapter, [
        'webRequest',
        'onActionIgnored',
      ]);
    },
  };
}

export type {
  BlockingResponse,
  ExtraInfoSpec,
  FormData,
  FormDataItem,
  HttpHeader,
  HttpHeaders,
  IgnoredActionType,
  OnActionIgnoredDetails,
  OnAuthRequiredDetails,
  OnAuthRequiredOptions,
  OnBeforeRedirectDetails,
  OnBeforeRedirectOptions,
  OnBeforeRequestDetails,
  OnBeforeRequestOptions,
  OnBeforeSendHeadersDetails,
  OnBeforeSendHeadersOptions,
  OnCompletedDetails,
  OnCompletedOptions,
  OnErrorOccurredDetails,
  OnErrorOccurredOptions,
  OnHeadersReceivedDetails,
  OnHeadersReceivedOptions,
  OnResponseStartedDetails,
  OnResponseStartedOptions,
  OnSendHeadersDetails,
  OnSendHeadersOptions,
  RequestFilter,
  ResourceType,
  SecurityInfo,
  UploadData,
  WebRequestApi,
  WebRequestDetails,
} from '../../types/web-request.ts';
