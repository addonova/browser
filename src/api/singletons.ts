import { createActionApi } from './action/index.ts';
import { createBrowsingDataApi } from './browsing-data/index.ts';
import { createDeclarativeNetRequestApi } from './declarative-net-request/index.ts';
import { createDnsApi } from './dns/index.ts';
import { createDomApi } from './dom/index.ts';
import { createExtensionApi } from './extension/index.ts';
import { createPrivacyApi } from './privacy/index.ts';
import { createProxyApi } from './proxy/index.ts';
import { createPublicSuffixApi } from './public-suffix/index.ts';
import { createHistoryApi } from './history/index.ts';
import { createIdleApi } from './idle/index.ts';
import { createIdentityApi } from './identity/index.ts';
import { createOmniboxApi } from './omnibox/index.ts';
import { createSearchApi } from './search/index.ts';
import { createSidePanelApi } from './side-panel/index.ts';
import { createTabGroupsApi } from './tab-groups/index.ts';
import { createTopSitesApi } from './top-sites/index.ts';
import { createUserScriptsApi } from './user-scripts/index.ts';
import { createAlarmsApi } from './alarms/index.ts';
import { createBookmarksApi } from './bookmarks/index.ts';
import { createCommandsApi } from './commands/index.ts';
import { createContextMenusApi } from './context-menus/index.ts';
import { createCookiesApi } from './cookies/index.ts';
import { createDownloadsApi } from './downloads/index.ts';
import { createI18nApi } from './i18n/index.ts';
import { createNotificationsApi } from './notifications/index.ts';
import { createPermissionsApi } from './permissions/index.ts';
import { createRuntimeApi } from './runtime/index.ts';
import { createScriptingApi } from './scripting/index.ts';
import { createSessionsApi } from './sessions/index.ts';
import { createStorageApi } from './storage/index.ts';
import { createTabsApi } from './tabs/index.ts';
import { createWebNavigationApi } from './web-navigation/index.ts';
import { createWebRequestApi } from './web-request/index.ts';
import { createWindowsApi } from './windows/index.ts';
import { resolveAdapter } from '../browser/resolve.ts';
import { createLazyAdapter } from './lazy-adapter.ts';
import { createManagementApi } from './management/index.ts';
import { createOffscreenApi } from './offscreen/index.ts';
import { createTabCaptureApi } from './tab-capture/index.ts';

const adapter = createLazyAdapter(resolveAdapter);

export const runtime = /*#__PURE__*/ createRuntimeApi(adapter);
export const storage = /*#__PURE__*/ createStorageApi(adapter);
export const tabs = /*#__PURE__*/ createTabsApi(adapter);
export const windows = /*#__PURE__*/ createWindowsApi(adapter);
export const action = /*#__PURE__*/ createActionApi(adapter);
export const alarms = /*#__PURE__*/ createAlarmsApi(adapter);
export const commands = /*#__PURE__*/ createCommandsApi(adapter);
export const contextMenus = /*#__PURE__*/ createContextMenusApi(adapter);
export const cookies = /*#__PURE__*/ createCookiesApi(adapter);
export const downloads = /*#__PURE__*/ createDownloadsApi(adapter);
export const i18n = /*#__PURE__*/ createI18nApi(adapter);
export const notifications = /*#__PURE__*/ createNotificationsApi(adapter);
export const permissions = /*#__PURE__*/ createPermissionsApi(adapter);
export const scripting = /*#__PURE__*/ createScriptingApi(adapter);
export const sessions = /*#__PURE__*/ createSessionsApi(adapter);
export const webNavigation = /*#__PURE__*/ createWebNavigationApi(adapter);
export const webRequest = /*#__PURE__*/ createWebRequestApi(adapter);
export const bookmarks = /*#__PURE__*/ createBookmarksApi(adapter);
export const management = /*#__PURE__*/ createManagementApi(adapter);
export const offscreen = /*#__PURE__*/ createOffscreenApi(adapter);
export const tabCapture = /*#__PURE__*/ createTabCaptureApi(adapter);
export const browsingData = /*#__PURE__*/ createBrowsingDataApi(adapter);
export const declarativeNetRequest =
  /*#__PURE__*/ createDeclarativeNetRequestApi(adapter);
export const history = /*#__PURE__*/ createHistoryApi(adapter);
export const idle = /*#__PURE__*/ createIdleApi(adapter);
export const identity = /*#__PURE__*/ createIdentityApi(adapter);
export const omnibox = /*#__PURE__*/ createOmniboxApi(adapter);
export const search = /*#__PURE__*/ createSearchApi(adapter);
export const sidePanel = /*#__PURE__*/ createSidePanelApi(adapter);
export const tabGroups = /*#__PURE__*/ createTabGroupsApi(adapter);
export const topSites = /*#__PURE__*/ createTopSitesApi(adapter);
export const userScripts = /*#__PURE__*/ createUserScriptsApi(adapter);
export const dns = /*#__PURE__*/ createDnsApi(adapter);
export const dom = /*#__PURE__*/ createDomApi(adapter);
export const extension = /*#__PURE__*/ createExtensionApi(adapter);
export const privacy = /*#__PURE__*/ createPrivacyApi(adapter);
export const proxy = /*#__PURE__*/ createProxyApi(adapter);
export const publicSuffix = /*#__PURE__*/ createPublicSuffixApi(adapter);

export const browser = {
  runtime,
  storage,
  tabs,
  windows,
  action,
  alarms,
  bookmarks,
  commands,
  contextMenus,
  cookies,
  downloads,
  notifications,
  permissions,
  scripting,
  sessions,
  webNavigation,
  webRequest,
  i18n,
  management,
  offscreen,
  tabCapture,
  browsingData,
  declarativeNetRequest,
  history,
  idle,
  identity,
  omnibox,
  search,
  sidePanel,
  tabGroups,
  topSites,
  userScripts,
  dns,
  dom,
  extension,
  privacy,
  proxy,
  publicSuffix,
} as const;

export type Browser = typeof browser;
