import type { BrowserAdapter } from '../adapters/types.ts';
import { withNativeNamespace } from './native-namespace.ts';

export function withTabsNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'tabs',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.tabs
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.tabs
        : undefined,
  );
}

export function withAlarmsNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'alarms',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.alarms
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.alarms
        : undefined,
  );
}

export function withContextMenusNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'contextMenus',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.contextMenus
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.contextMenus
        : undefined,
  );
}

export function withNotificationsNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'notifications',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.notifications
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.notifications
        : undefined,
  );
}

export function withBookmarksNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'bookmarks',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.bookmarks
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.bookmarks
        : undefined,
  );
}

export function withCookiesNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'cookies',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.cookies
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.cookies
        : undefined,
  );
}

export function withDownloadsNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'downloads',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.downloads
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.downloads
        : undefined,
  );
}

export function withScriptingNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'scripting',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.scripting
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.scripting
        : undefined,
  );
}

export function withSessionsNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'sessions',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.sessions
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.sessions
        : undefined,
  );
}

export function withWebNavigationNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'webNavigation',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.webNavigation
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.webNavigation
        : undefined,
  );
}

export function withWebRequestNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'webRequest',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.webRequest
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.webRequest
        : undefined,
  );
}
