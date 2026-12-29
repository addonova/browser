import {
  alarms,
  bookmarks,
  browsingData,
  contextMenus,
  cookies,
  declarativeNetRequest,
  dns,
  downloads,
  history,
  identity,
  idle,
  management,
  notifications,
  offscreen,
  privacy,
  proxy,
  publicSuffix,
  scripting,
  search,
  sessions,
  sidePanel,
  storage,
  tabCapture,
  tabGroups,
  tabs,
  topSites,
  userScripts,
  webNavigation,
  webRequest,
} from '@addonova/browser';

export const apis = [
  alarms,
  bookmarks,
  browsingData,
  contextMenus,
  cookies,
  declarativeNetRequest,
  dns,
  downloads,
  history,
  identity,
  idle,
  management,
  notifications,
  offscreen,
  privacy,
  proxy,
  publicSuffix,
  scripting,
  search,
  sessions,
  sidePanel,
  storage,
  tabCapture,
  tabGroups,
  tabs,
  topSites,
  userScripts,
  webNavigation,
  webRequest,
] as const;

export async function run(): Promise<number> {
  return apis.length;
}

export async function queryTabs(): Promise<number> {
  const openTabs = await tabs.query({ active: true });
  return openTabs.length;
}

export async function useOffscreen(): Promise<void> {
  await offscreen.createDocument({
    url: 'offscreen.html',
    reasons: [offscreen.Reason.USER_MEDIA],
    justification: 'Permission audit fixture',
  });
  await offscreen.hasDocument();
  await offscreen.closeDocument();
}

export async function useTabCapture(): Promise<string> {
  return tabCapture.getMediaStreamId({ targetTabId: 1 });
}
