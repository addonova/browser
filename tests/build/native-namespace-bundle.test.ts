import { afterAll, afterEach, beforeEach, describe, expect, it } from '@guchho/test';
import { build, stop } from 'guchho';
import type { BuildOptions, BuildResult } from 'guchho';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { auditExtension } from '../../src/audit/index.ts';
import type { ManifestLike } from '../../src/audit/index.ts';

const root = fileURLToPath(new URL('../../', import.meta.url));
const fixtures = path.join(root, 'tests/build/fixtures');
const dist = path.join(root, 'dist');

type Target = 'chrome' | 'firefox' | 'runtime';

const DEFINES: Record<Target, Record<string, string> | undefined> = {
  chrome: { __ADDONOVA_BROWSER__: '"chrome"' },
  firefox: { __ADDONOVA_BROWSER__: '"firefox"' },
  runtime: undefined,
};

const NAMESPACES = [
  'storage',
  'tabs',
  'alarms',
  'contextMenus',
  'notifications',
  'bookmarks',
  'cookies',
  'downloads',
  'scripting',
  'sessions',
  'webNavigation',
  'webRequest',
] as const;

const PERMISSIONS = [...NAMESPACES];

const MANIFEST: ManifestLike = {
  manifest_version: 3,
  permissions: PERMISSIONS,
  host_permissions: ['https://*/*'],
};

async function bundle(target: Target): Promise<BuildResult> {
  const entry =
    target === 'runtime'
      ? path.join(dist, 'index.js')
      : path.join(dist, 'entries', `${target}.js`);
  const define = DEFINES[target];

  const options: BuildOptions = {
    absWorkingDir: root,
    entrypoints: [path.join(fixtures, 'permission-apis.ts')],
    outdir: path.join(root, 'dist/build-test'),
    format: 'esm',
    platform: 'browser',
    bundle: true,
    splitting: false,
    treeShaking: true,
    write: false,
    minify: true,
    alias: { '@addonova/browser': entry },
    logLevel: 'silent',
    ...(define === undefined ? {} : { define }),
  };

  return build(options);
}

function text(result: BuildResult): string {
  const files = result.outputFiles as
    | Array<{ readonly text: string }>
    | undefined;
  const file = files?.[0];

  if (file === undefined) {
    throw new Error('The build produced no output file.');
  }

  return file.text;
}

let counter = 0;

async function execute(
  result: BuildResult,
): Promise<Record<string, unknown>> {
  counter += 1;
  const url = `data:text/javascript;base64,${Buffer.from(text(result)).toString('base64')}#${counter}`;

  return import(url) as Promise<Record<string, unknown>>;
}

function installChrome(): void {
  (globalThis as Record<string, unknown>).chrome = {
    runtime: {
      id: 'build-test',
      getManifest: () => ({ manifest_version: 3 }),
    },
    tabs: {
      query: (_info: unknown, callback: (tabs: unknown[]) => void) => {
        callback([{ id: 1 }]);
      },
    },
  };
}

function removeGlobals(): void {
  delete (globalThis as Record<string, unknown>).chrome;
  delete (globalThis as Record<string, unknown>).browser;
}

beforeEach(() => {
  removeGlobals();
});

afterEach(() => {
  removeGlobals();
});

afterAll(async () => {
  await stop();
});

describe('permission API bundle references', () => {
  it('emits chrome namespace literals for a Chrome build', async () => {
    const result = await bundle('chrome');
    const output = text(result);

    for (const namespace of NAMESPACES) {
      expect(output).toContain(`chrome.${namespace}`);
      expect(output).not.toContain(`browser.${namespace}`);
    }

    expect(output).not.toContain('__ADDONOVA_BROWSER__');
  });

  it('emits browser namespace literals for a Firefox build', async () => {
    const result = await bundle('firefox');
    const output = text(result);

    for (const namespace of NAMESPACES) {
      expect(output).toContain(`browser.${namespace}`);
      expect(output).not.toContain(`chrome.${namespace}`);
    }

    expect(output).not.toContain('__ADDONOVA_BROWSER__');
  });

  it('keeps both references when no build target is defined', async () => {
    const result = await bundle('runtime');
    const output = text(result);

    for (const namespace of NAMESPACES) {
      expect(output).toContain(`chrome.${namespace}`);
      expect(output).toContain(`browser.${namespace}`);
    }
  });

  it('executes calls through the resolved static namespace', async () => {
    const result = await bundle('chrome');

    installChrome();

    const module = await execute(result);
    const queryTabs = module.queryTabs as () => Promise<number>;

    await expect(queryTabs()).resolves.toBe(1);
  });

  it('passes the permission audit for every target', async () => {
    for (const target of ['chrome', 'firefox'] as const) {
      const result = await bundle(target);
      const audit = auditExtension({
        target,
        manifest: MANIFEST,
        code: text(result),
      });

      expect(audit.findings).toEqual([]);
      expect(audit.ok).toBe(true);
    }
  });
});
