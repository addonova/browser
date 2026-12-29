import type { BrowserAdapter } from '../../adapters/types.ts';
import type { WebRequestApi } from '../../types/web-request.ts';
import { composeApi } from '../helpers.ts';
import { withWebRequestNativeNamespace } from '../native-namespaces.ts';
import { createWebRequestConstants } from './constants.ts';
import { createWebRequestEvents } from './events.ts';
import { createWebRequestMethods } from './methods.ts';

export function createWebRequestApi(adapter: BrowserAdapter): WebRequestApi {
  const nativeAdapter = withWebRequestNativeNamespace(adapter);

  return composeApi(
    createWebRequestMethods(nativeAdapter),
    createWebRequestConstants(nativeAdapter),
    createWebRequestEvents(nativeAdapter),
  );
}

export { createWebRequestConstants } from './constants.ts';
export { createWebRequestEvents } from './events.ts';
export { createWebRequestMethods } from './methods.ts';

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
