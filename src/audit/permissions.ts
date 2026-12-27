import type {
  BrowserTarget,
  ManifestVersion,
} from '../shared/capabilities.ts';

export type PermissionSupport = 'supported' | 'conditional' | 'unsupported';

export interface PermissionDefinition {
  readonly permission: string;
  readonly namespaces: readonly string[];
  readonly aliases?: readonly string[];
  readonly requiresHost?: boolean;
  readonly activeTabSatisfies?: boolean;
}

export const PERMISSION_DEFINITIONS: readonly PermissionDefinition[] = [
  { permission: 'storage', namespaces: ['storage'] },
  { permission: 'tabs', namespaces: ['tabs'] },
  { permission: 'alarms', namespaces: ['alarms'] },
  { permission: 'contextMenus', namespaces: ['contextMenus'] },
  { permission: 'notifications', namespaces: ['notifications'] },
  { permission: 'bookmarks', namespaces: ['bookmarks'] },
  {
    permission: 'cookies',
    namespaces: ['cookies'],
    requiresHost: true,
  },
  { permission: 'downloads', namespaces: ['downloads'] },
  {
    permission: 'scripting',
    namespaces: ['scripting'],
    requiresHost: true,
    activeTabSatisfies: true,
  },
  { permission: 'sessions', namespaces: ['sessions'] },
  {
    permission: 'webNavigation',
    namespaces: ['webNavigation'],
    requiresHost: true,
  },
  {
    permission: 'webRequest',
    namespaces: ['webRequest'],
    requiresHost: true,
  },
  { permission: 'management', namespaces: ['management'] },
  { permission: 'offscreen', namespaces: ['offscreen'] },
  { permission: 'tabCapture', namespaces: ['tabCapture'] },
  { permission: 'browsingData', namespaces: ['browsingData'] },
  { permission: 'history', namespaces: ['history'] },
  { permission: 'idle', namespaces: ['idle'] },
  { permission: 'identity', namespaces: ['identity'] },
  { permission: 'search', namespaces: ['search'] },
  { permission: 'sidePanel', namespaces: ['sidePanel'] },
  { permission: 'tabGroups', namespaces: ['tabGroups'] },
  { permission: 'topSites', namespaces: ['topSites'] },
  {
    permission: 'declarativeNetRequest',
    namespaces: ['declarativeNetRequest'],
    aliases: ['declarativeNetRequestWithHostAccess'],
  },
  { permission: 'declarativeNetRequestFeedback', namespaces: [] },
  {
    permission: 'userScripts',
    namespaces: ['userScripts'],
    requiresHost: true,
  },
  { permission: 'dns', namespaces: ['dns'] },
  { permission: 'privacy', namespaces: ['privacy'] },
  { permission: 'proxy', namespaces: ['proxy'] },
  { permission: 'publicSuffix', namespaces: ['publicSuffix'] },
];

const BY_PERMISSION: ReadonlyMap<string, PermissionDefinition> = new Map(
  PERMISSION_DEFINITIONS.map((definition) => [
    definition.permission,
    definition,
  ]),
);

const BY_NAMESPACE: ReadonlyMap<string, PermissionDefinition> = new Map(
  PERMISSION_DEFINITIONS.flatMap((definition) =>
    definition.namespaces.map(
      (namespace) => [namespace, definition] as const,
    ),
  ),
);

export function getPermissionDefinition(
  permission: string,
): PermissionDefinition | undefined {
  return BY_PERMISSION.get(permission);
}

export function getNamespacePermission(
  namespace: string,
): PermissionDefinition | undefined {
  return BY_NAMESPACE.get(namespace);
}

export function getPermissionSupport(
  target: BrowserTarget,
  manifestVersion: ManifestVersion,
  permission: string,
): PermissionSupport {
  if (
    permission === 'scripting' &&
    manifestVersion === 2 &&
    target !== 'firefox'
  ) {
    return 'unsupported';
  }

  if (
    target === 'firefox' &&
    (permission === 'management' ||
      permission === 'offscreen' ||
      permission === 'tabCapture')
  ) {
    return 'unsupported';
  }

  return 'supported';
}
