import type { ManifestVersion } from '../shared/capabilities.ts';

export interface ManifestLike {
  readonly manifest_version?: number;
  readonly permissions?: readonly string[];
  readonly optional_permissions?: readonly string[];
  readonly host_permissions?: readonly string[];
  readonly optional_host_permissions?: readonly string[];
}

export interface NormalizedManifest {
  readonly manifestVersion: ManifestVersion;
  readonly permissions: readonly string[];
  readonly optionalPermissions: readonly string[];
  readonly hostPermissions: readonly string[];
  readonly optionalHostPermissions: readonly string[];
  readonly hasActiveTab: boolean;
  readonly hasHostAccess: boolean;
}

const HOST_PATTERN = /^[a-z*]+:\/\//i;

export function isHostPermission(value: string): boolean {
  return (
    value === '<all_urls>' ||
    value === '*' ||
    HOST_PATTERN.test(value)
  );
}

function unique(values: readonly string[]): readonly string[] {
  return [...new Set(values)];
}

export function normalizeManifest(
  manifest: ManifestLike,
): NormalizedManifest {
  const manifestVersion: ManifestVersion =
    manifest.manifest_version === 2 ? 2 : 3;

  const declared = manifest.permissions ?? [];
  const apiPermissions: string[] = [];
  const legacyHosts: string[] = [];

  for (const permission of declared) {
    if (isHostPermission(permission)) {
      legacyHosts.push(permission);
    } else {
      apiPermissions.push(permission);
    }
  }

  const permissions = unique(apiPermissions);
  const optionalPermissions = unique(manifest.optional_permissions ?? []);
  const hostPermissions = unique([
    ...legacyHosts,
    ...(manifest.host_permissions ?? []),
  ]);
  const optionalHostPermissions = unique(
    manifest.optional_host_permissions ?? [],
  );
  const hasActiveTab =
    permissions.includes('activeTab') ||
    optionalPermissions.includes('activeTab');

  return {
    manifestVersion,
    permissions,
    optionalPermissions,
    hostPermissions,
    optionalHostPermissions,
    hasActiveTab,
    hasHostAccess: hostPermissions.length > 0 || hasActiveTab,
  };
}
