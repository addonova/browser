import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from '@guchho/test';

const packagePath = fileURLToPath(new URL('../../package.json', import.meta.url));
const tsconfigPath = fileURLToPath(
  new URL('../../tsconfig.json', import.meta.url),
);

interface PackageJson {
  readonly exports: Record<string, { readonly types: string; readonly import: string }>;
}

interface TsConfig {
  readonly compilerOptions: {
    readonly paths?: Record<string, readonly string[]>;
  };
}

describe('chrome-slim package configuration', () => {
  it('exports the chrome-slim subpath', () => {
    const packageJson = JSON.parse(
      readFileSync(packagePath, 'utf8'),
    ) as PackageJson;

    expect(packageJson.exports['./chrome-slim']).toEqual({
      types: './dist/entries/chrome-slim.d.ts',
      import: './dist/entries/chrome-slim.js',
    });
  });

  it('maps the chrome-slim subpath in TypeScript paths', () => {
    const tsconfig = JSON.parse(readFileSync(tsconfigPath, 'utf8')) as TsConfig;

    expect(tsconfig.compilerOptions.paths?.['@addonova/browser/chrome-slim']).toEqual(
      ['./src/entries/chrome-slim.ts'],
    );
  });
});
