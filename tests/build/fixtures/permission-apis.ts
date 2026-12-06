import {
  alarms,
  bookmarks,
  contextMenus,
  cookies,
  downloads,
  notifications,
  scripting,
  sessions,
  storage,
  tabs,
  webNavigation,
  webRequest,
} from '@addonova/browser';

export const apis = [
  alarms,
  bookmarks,
  contextMenus,
  cookies,
  downloads,
  notifications,
  scripting,
  sessions,
  storage,
  tabs,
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
