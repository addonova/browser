import type { BrowserAdapter } from '../../adapters/types.ts';
import type { WebRequestApi } from '../../types/web-request.ts';
import { defineEventGetters } from '../helpers.ts';

export type WebRequestEvents = Pick<
  WebRequestApi,
  | 'onActionIgnored'
  | 'onAuthRequired'
  | 'onBeforeRedirect'
  | 'onBeforeRequest'
  | 'onBeforeSendHeaders'
  | 'onCompleted'
  | 'onErrorOccurred'
  | 'onHeadersReceived'
  | 'onResponseStarted'
  | 'onSendHeaders'
>;

export function createWebRequestEvents(
  adapter: BrowserAdapter,
): WebRequestEvents {
  return defineEventGetters<WebRequestApi, keyof WebRequestEvents>(
    adapter,
    ['webRequest'],
    [
      'onBeforeRequest',
      'onBeforeSendHeaders',
      'onSendHeaders',
      'onHeadersReceived',
      'onResponseStarted',
      'onCompleted',
      'onErrorOccurred',
      'onBeforeRedirect',
      'onAuthRequired',
      'onActionIgnored',
    ],
  );
}
