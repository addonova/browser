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

export function withManagementNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'management',
    () =>
      typeof __ADDONOVA_BROWSER__ === 'undefined' &&
      typeof browser !== 'undefined'
        ? browser.management
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.management
        : undefined,
  );
}

export function withOffscreenNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'offscreen',
    () =>
      typeof __ADDONOVA_BROWSER__ === 'undefined' &&
      typeof browser !== 'undefined'
        ? browser.offscreen
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.offscreen
        : undefined,
  );
}

export function withTabCaptureNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'tabCapture',
    () =>
      typeof __ADDONOVA_BROWSER__ === 'undefined' &&
      typeof browser !== 'undefined'
        ? browser.tabCapture
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.tabCapture
        : undefined,
  );
}

export function withBrowsingDataNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'browsingData',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.browsingData
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.browsingData
        : undefined,
  );
}

export function withHistoryNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'history',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.history
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.history
        : undefined,
  );
}

export function withIdleNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'idle',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.idle
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.idle
        : undefined,
  );
}

export function withIdentityNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'identity',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.identity
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.identity
        : undefined,
  );
}

export function withSearchNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'search',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.search
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.search
        : undefined,
  );
}

export function withSidePanelNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'sidePanel',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.sidePanel
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.sidePanel
        : undefined,
  );
}

export function withTabGroupsNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'tabGroups',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.tabGroups
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.tabGroups
        : undefined,
  );
}

export function withTopSitesNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'topSites',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.topSites
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.topSites
        : undefined,
  );
}

export function withDeclarativeNetRequestNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'declarativeNetRequest',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.declarativeNetRequest
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.declarativeNetRequest
        : undefined,
  );
}

export function withUserScriptsNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'userScripts',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.userScripts
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.userScripts
        : undefined,
  );
}

export function withDnsNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'dns',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.dns
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.dns
        : undefined,
  );
}

export function withPrivacyNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'privacy',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.privacy
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.privacy
        : undefined,
  );
}

export function withProxyNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'proxy',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.proxy
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.proxy
        : undefined,
  );
}

export function withPublicSuffixNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'publicSuffix',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.publicSuffix
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.publicSuffix
        : undefined,
  );
}

export function withStorageNativeNamespace(
  adapter: BrowserAdapter,
): BrowserAdapter {
  return withNativeNamespace(
    adapter,
    'storage',
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ === 'firefox') &&
      typeof browser !== 'undefined'
        ? browser.storage
        : undefined,
    () =>
      (typeof __ADDONOVA_BROWSER__ === 'undefined' ||
        __ADDONOVA_BROWSER__ !== 'firefox') &&
      typeof chrome !== 'undefined'
        ? chrome.storage
        : undefined,
  );
}
