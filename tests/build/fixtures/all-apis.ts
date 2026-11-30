import {
  action,
  alarms,
  bookmarks,
  commands,
  contextMenus,
  cookies,
  downloads,
  i18n,
  notifications,
  permissions,
  runtime,
  scripting,
  sessions,
  storage,
  tabs,
  webNavigation,
  webRequest,
  windows,
} from '@addonova/browser';

export const apis = [
  action,
  alarms,
  bookmarks,
  commands,
  contextMenus,
  cookies,
  downloads,
  i18n,
  notifications,
  permissions,
  runtime,
  scripting,
  sessions,
  storage,
  tabs,
  webNavigation,
  webRequest,
  windows,
] as const;

export async function run(): Promise<number> {
  return apis.length;
}
