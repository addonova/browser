import { afterAll, afterEach, beforeEach, describe, expect, it } from '@guchho/test';
import { build, stop } from 'guchho';
import type { BuildOptions, BuildResult } from 'guchho';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../../', import.meta.url));
const fixtures = path.join(root, 'tests/build/fixtures');
const dist = path.join(root, 'dist');

type Target = 'chrome' | 'firefox' | 'runtime';

const DEFINES: Record<Target, Record<string, string> | undefined> = {
  chrome: { __ADDONOVA_BROWSER__: '"chrome"' },
  firefox: { __ADDONOVA_BROWSER__: '"firefox"' },
  runtime: undefined,
};

async function bundle(target: Target): Promise<BuildResult> {
  const entry =
    target === 'runtime'
      ? path.join(dist, 'index.js')
      : path.join(dist, 'entries', `${target}.js`);
  const define = DEFINES[target];

  const options: BuildOptions = {
    absWorkingDir: root,
    entrypoints: [path.join(fixtures, 'storage-native.ts')],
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
    storage: {
      local: {
        get: (
          _keys: unknown,
          callback: (values: Record<string, unknown>) => void,
        ) => {
          callback({ key: 'value' });
        },
      },
    },
  };
}

function installBrowser(): void {
  (globalThis as Record<string, unknown>).browser = {
    runtime: {
      id: 'build-test',
      getManifest: () => ({ manifest_version: 3 }),
    },
    storage: {
      local: {
        get: () => Promise.resolve({ key: 'value' }),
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

describe('storage bundle references', () => {
  it('emits chrome.storage for a Chrome build', async () => {
    const result = await bundle('chrome');
    const output = text(result);

    expect(output).toContain('chrome.storage');
    expect(output).not.toContain('browser.storage');
    expect(output).not.toContain('__ADDONOVA_BROWSER__');

    installChrome();

    const module = await execute(result);
    const run = module.run as () => Promise<Record<string, unknown>>;

    await expect(run()).resolves.toEqual({ key: 'value' });
  });

  it('emits browser.storage for a Firefox build', async () => {
    const result = await bundle('firefox');
    const output = text(result);

    expect(output).toContain('browser.storage');
    expect(output).not.toContain('chrome.storage');
    expect(output).not.toContain('__ADDONOVA_BROWSER__');

    installBrowser();

    const module = await execute(result);
    const run = module.run as () => Promise<Record<string, unknown>>;

    await expect(run()).resolves.toEqual({ key: 'value' });
  });

  it('keeps both references when no build target is defined', async () => {
    const result = await bundle('runtime');
    const output = text(result);

    expect(output).toContain('chrome.storage');
    expect(output).toContain('browser.storage');

    installChrome();

    const module = await execute(result);
    const run = module.run as () => Promise<Record<string, unknown>>;

    await expect(run()).resolves.toEqual({ key: 'value' });
  });
});
