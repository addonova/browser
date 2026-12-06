import { describe, expect, it } from '@guchho/test';

import { maskNonCode, scanNamespaces } from '../../src/audit/index.ts';

describe('audit source scanner', () => {
  it('finds namespaced references for both globals', () => {
    const scan = scanNamespaces(
      'chrome.tabs.query(); browser.storage.local.get();',
    );

    expect([...scan.chrome]).toEqual(['tabs']);
    expect([...scan.browser]).toEqual(['storage']);
  });

  it('ignores references inside comments', () => {
    const scan = scanNamespaces(
      '// chrome.tabs\n/* browser.storage */\nconst value = 1;',
    );

    expect(scan.chrome.size).toBe(0);
    expect(scan.browser.size).toBe(0);
  });

  it('ignores references inside string literals', () => {
    const scan = scanNamespaces(
      'const a = "chrome.tabs"; const b = \'browser.storage\';',
    );

    expect(scan.chrome.size).toBe(0);
    expect(scan.browser.size).toBe(0);
  });

  it('ignores references inside raw template text', () => {
    const scan = scanNamespaces('const value = `chrome.tabs browser.storage`;');

    expect(scan.chrome.size).toBe(0);
    expect(scan.browser.size).toBe(0);
  });

  it('finds references inside template expressions', () => {
    const scan = scanNamespaces(
      'const value = `${chrome.tabs.getCurrent()}`;',
    );

    expect([...scan.chrome]).toEqual(['tabs']);
  });

  it('ignores references inside regular expressions', () => {
    const scan = scanNamespaces('const pattern = /chrome\\.tabs/;');

    expect(scan.chrome.size).toBe(0);
  });

  it('does not treat division as a regular expression', () => {
    const scan = scanNamespaces(
      'const ratio = total / count; chrome.tabs.query();',
    );

    expect([...scan.chrome]).toEqual(['tabs']);
  });

  it('collects string literals for dynamic usage checks', () => {
    const scan = scanNamespaces('const name = "storage";');

    expect([...scan.strings]).toEqual(['storage']);
  });

  it('records bracket references without counting them as static', () => {
    const scan = scanNamespaces('chrome["tabs"].query();');

    expect(scan.chrome.size).toBe(0);
    expect(scan.bracket).toEqual([
      { api: 'chrome', namespace: 'tabs' },
    ]);
  });

  it('masks comments and strings while keeping code', () => {
    const masked = maskNonCode(
      '// chrome.tabs\nconst x = "browser.storage";',
    ).masked;

    expect(masked).not.toContain('chrome.tabs');
    expect(masked).not.toContain('browser.storage');

    const codeMasked = maskNonCode('chrome.tabs.query();').masked;

    expect(codeMasked).toContain('chrome.tabs.query');
  });
});
