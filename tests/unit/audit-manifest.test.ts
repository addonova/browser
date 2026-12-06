import { describe, expect, it } from '@guchho/test';

import {
  isHostPermission,
  normalizeManifest,
} from '../../src/audit/index.ts';

describe('audit manifest normalization', () => {
  it('splits host patterns from MV2 permissions', () => {
    const manifest = normalizeManifest({
      manifest_version: 2,
      permissions: [
        'storage',
        'bookmarks',
        'https://*.example.com/*',
        '<all_urls>',
      ],
    });

    expect(manifest.manifestVersion).toBe(2);
    expect(manifest.permissions).toEqual(['storage', 'bookmarks']);
    expect(manifest.hostPermissions).toEqual([
      'https://*.example.com/*',
      '<all_urls>',
    ]);
    expect(manifest.hasHostAccess).toBe(true);
  });

  it('reads MV3 host, optional, and optional host permissions', () => {
    const manifest = normalizeManifest({
      manifest_version: 3,
      permissions: ['storage'],
      host_permissions: ['https://*/*'],
      optional_permissions: ['tabs'],
      optional_host_permissions: ['https://optional.example/*'],
    });

    expect(manifest.manifestVersion).toBe(3);
    expect(manifest.permissions).toEqual(['storage']);
    expect(manifest.optionalPermissions).toEqual(['tabs']);
    expect(manifest.hostPermissions).toEqual(['https://*/*']);
    expect(manifest.optionalHostPermissions).toEqual([
      'https://optional.example/*',
    ]);
  });

  it('treats activeTab as host access', () => {
    const manifest = normalizeManifest({
      manifest_version: 3,
      permissions: ['activeTab'],
    });

    expect(manifest.hasActiveTab).toBe(true);
    expect(manifest.hasHostAccess).toBe(true);
  });

  it('detects host permission patterns', () => {
    expect(isHostPermission('<all_urls>')).toBe(true);
    expect(isHostPermission('*://*/*')).toBe(true);
    expect(isHostPermission('https://example.com/*')).toBe(true);
    expect(isHostPermission('file:///*')).toBe(true);
    expect(isHostPermission('storage')).toBe(false);
    expect(isHostPermission('contextMenus')).toBe(false);
  });
});
