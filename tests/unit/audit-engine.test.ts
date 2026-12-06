import { describe, expect, it } from '@guchho/test';

import { auditExtension } from '../../src/audit/index.ts';

describe('permission audit engine', () => {
  it('accepts a declared permission with a static target reference', () => {
    const result = auditExtension({
      target: 'chrome',
      manifest: { manifest_version: 3, permissions: ['storage'] },
      code: 'chrome.storage.local.get();',
    });

    expect(result.ok).toBe(true);
    expect(result.findings).toEqual([]);
    expect(result.referencedNamespaces).toEqual(['storage']);
  });

  it('flags dynamic usage when only the other global is referenced', () => {
    const result = auditExtension({
      target: 'chrome',
      manifest: { manifest_version: 3, permissions: ['storage'] },
      code: 'browser.storage.local.get();',
    });

    expect(result.ok).toBe(false);
    expect(result.findings).toEqual([
      expect.objectContaining({ code: 'DYNAMIC_PERMISSION_USAGE' }),
    ]);
  });

  it('flags non-literal bracket access', () => {
    const result = auditExtension({
      target: 'chrome',
      manifest: { manifest_version: 3, permissions: ['storage'] },
      code: 'chrome["storage"].local.get();',
    });

    expect(result.ok).toBe(false);
    expect(result.findings).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ code: 'DYNAMIC_PERMISSION_USAGE' }),
        expect.objectContaining({
          code: 'NON_LITERAL_PERMISSION_ACCESS',
        }),
      ]),
    );
  });

  it('warns about an unused permission', () => {
    const result = auditExtension({
      target: 'chrome',
      manifest: { manifest_version: 3, permissions: ['storage'] },
      code: 'const value = 1;',
    });

    expect(result.ok).toBe(true);
    expect(result.findings).toEqual([
      expect.objectContaining({
        code: 'UNUSED_PERMISSION',
        severity: 'warning',
      }),
    ]);
  });

  it('flags a referenced API whose permission is not declared', () => {
    const result = auditExtension({
      target: 'chrome',
      manifest: { manifest_version: 3, permissions: [] },
      code: 'chrome.tabs.query();',
    });

    expect(result.ok).toBe(false);
    expect(result.findings).toEqual([
      expect.objectContaining({
        code: 'UNDECLARED_PERMISSION',
        permission: 'tabs',
      }),
    ]);
  });

  it('warns when a host permission is required but missing', () => {
    const result = auditExtension({
      target: 'chrome',
      manifest: { manifest_version: 3, permissions: ['cookies'] },
      code: 'chrome.cookies.get();',
    });

    expect(result.ok).toBe(true);
    expect(result.findings).toEqual([
      expect.objectContaining({
        code: 'MISSING_HOST_PERMISSION',
        permission: 'cookies',
      }),
    ]);
  });

  it('accepts host access for host-requiring APIs', () => {
    const result = auditExtension({
      target: 'chrome',
      manifest: {
        manifest_version: 3,
        permissions: ['cookies'],
        host_permissions: ['https://*/*'],
      },
      code: 'chrome.cookies.get();',
    });

    expect(result.ok).toBe(true);
    expect(result.findings).toEqual([]);
  });

  it('warns about scripting on Chromium MV2', () => {
    const result = auditExtension({
      target: 'chromium',
      manifest: {
        manifest_version: 2,
        permissions: ['scripting', 'https://*/*'],
      },
      code: 'chrome.scripting.executeScript();',
    });

    expect(result.ok).toBe(true);
    expect(result.findings).toEqual([
      expect.objectContaining({
        code: 'UNSUPPORTED_PERMISSION',
        permission: 'scripting',
      }),
    ]);
  });

  it('uses the browser global for Firefox', () => {
    const result = auditExtension({
      target: 'firefox',
      manifest: { manifest_version: 3, permissions: ['tabs'] },
      code: 'browser.tabs.query();',
    });

    expect(result.ok).toBe(true);
    expect(result.findings).toEqual([]);
  });

  it('flags chrome-only references on Firefox', () => {
    const result = auditExtension({
      target: 'firefox',
      manifest: { manifest_version: 3, permissions: ['tabs'] },
      code: 'chrome.tabs.query();',
    });

    expect(result.ok).toBe(false);
    expect(result.findings).toEqual([
      expect.objectContaining({ code: 'DYNAMIC_PERMISSION_USAGE' }),
    ]);
  });
});
