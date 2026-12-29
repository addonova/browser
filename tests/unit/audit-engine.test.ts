import { describe, expect, it } from '@guchho/test';

import {
  DEFAULT_BYPASS_ALLOWLIST,
  PERMISSION_DEFINITIONS,
  auditExtension,
  auditSourceBypasses,
  isAllowedBypassPath,
} from '../../src/audit/index.ts';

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

describe('source bypass audit', () => {
  it('allows explicitly allowlisted native namespace files', () => {
    expect(isAllowedBypassPath('src/api/native-namespaces.ts')).toBe(true);
    expect(isAllowedBypassPath('src/testing/fake-browser.ts')).toBe(true);
    expect(isAllowedBypassPath('src/api/runtime/index.ts')).toBe(false);

    const result = auditSourceBypasses([
      {
        path: 'src/api/native-namespaces.ts',
        content: 'const api = chrome.tabs;',
      },
    ]);

    expect(result.ok).toBe(true);
    expect(result.findings).toEqual([]);
    expect(result.allowedFiles).toEqual(['src/api/native-namespaces.ts']);
  });

  it('flags direct global references outside the allowlist', () => {
    const result = auditSourceBypasses([
      {
        path: 'src/i18n/index.ts',
        content: 'const api = chrome.i18n;\nconst alt = browser["storage"];',
      },
    ]);

    expect(result.ok).toBe(false);
    expect(result.findings).toEqual([
      expect.objectContaining({
        code: 'DIRECT_GLOBAL_BYPASS',
        api: 'chrome',
        namespace: 'i18n',
      }),
      expect.objectContaining({
        code: 'DIRECT_GLOBAL_BYPASS',
        api: 'browser',
        namespace: 'storage',
      }),
    ]);
  });

  it('ignores comments and strings when scanning source files', () => {
    const result = auditSourceBypasses([
      {
        path: 'src/api/runtime/index.ts',
        content: '// chrome.tabs.query()\nconst name = "browser.storage";',
      },
    ]);

    expect(result.ok).toBe(true);
    expect(result.findings).toEqual([]);
  });

  it('keeps the bypass allowlist limited to native namespace adapters', () => {
    expect(DEFAULT_BYPASS_ALLOWLIST).toEqual([
      'src/api/native-namespaces.ts',
      'src/testing/fake-browser.ts',
    ]);
  });

  it('defines unique permissions and namespaces for every audited API', () => {
    const permissions = PERMISSION_DEFINITIONS.map((item) => item.permission);
    const namespaces = PERMISSION_DEFINITIONS.flatMap((item) => [
      ...item.namespaces,
    ]);

    expect(new Set(permissions).size).toBe(permissions.length);
    expect(new Set(namespaces).size).toBe(namespaces.length);
    expect(namespaces).toContain('offscreen');
    expect(namespaces).toContain('tabCapture');
  });
});
