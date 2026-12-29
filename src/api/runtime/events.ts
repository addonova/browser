import type { BrowserAdapter } from '../../adapters/types.ts';
import type { RuntimeApi } from '../../types/runtime.ts';
import { defineEventGetters } from '../helpers.ts';

export type RuntimeEvents = Pick<
  RuntimeApi,
  | 'onBrowserUpdateAvailable'
  | 'onConnect'
  | 'onConnectExternal'
  | 'onConnectNative'
  | 'onEnabled'
  | 'onExtensionLoaded'
  | 'onInstalled'
  | 'onMessage'
  | 'onMessageExternal'
  | 'onRestartRequired'
  | 'onStartup'
  | 'onSuspend'
  | 'onSuspendCanceled'
  | 'onUpdateAvailable'
  | 'onUserScriptConnect'
  | 'onUserScriptMessage'
>;

export function createRuntimeEvents(adapter: BrowserAdapter): RuntimeEvents {
  return defineEventGetters<RuntimeApi, keyof RuntimeEvents>(
    adapter,
    ['runtime'],
    [
      'onBrowserUpdateAvailable',
      'onConnect',
      'onConnectExternal',
      'onConnectNative',
      'onEnabled',
      'onExtensionLoaded',
      'onMessage',
      'onMessageExternal',
      'onInstalled',
      'onRestartRequired',
      'onStartup',
      'onSuspend',
      'onSuspendCanceled',
      'onUpdateAvailable',
      'onUserScriptConnect',
      'onUserScriptMessage',
    ],
  );
}
