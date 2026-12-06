import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from '@guchho/test';

const packagePath = fileURLToPath(new URL('../../package.json', import.meta.url));
const tsconfigPath = fileURLToPath(
  new URL('../../tsconfig.json', import.meta.url),
);

interface PackageJson {
  readonly exports: Record<string, { readonly types: string; readonly import: string }>;
  readonly sideEffects?: boolean | readonly string[];
}

interface TsConfig {
  readonly compilerOptions: {
    readonly paths?: Record<string, readonly string[]>;
  };
}

describe('browser package configuration', () => {
  it('exports the opera and naver subpaths', () => {
    const packageJson = JSON.parse(
      readFileSync(packagePath, 'utf8'),
    ) as PackageJson;

    expect(packageJson.exports['./opera']).toEqual({
      types: './dist/entries/opera.d.ts',
      import: './dist/entries/opera.js',
    });
    expect(packageJson.exports['./naver']).toEqual({
      types: './dist/entries/naver.d.ts',
      import: './dist/entries/naver.js',
    });
  });

  it('exports the audit subpath', () => {
    const packageJson = JSON.parse(
      readFileSync(packagePath, 'utf8'),
    ) as PackageJson;

    expect(packageJson.exports['./audit']).toEqual({
      types: './dist/audit/index.d.ts',
      import: './dist/audit/index.js',
    });
  });

  it('maps the audit subpath in TypeScript paths', () => {
    const tsconfig = JSON.parse(readFileSync(tsconfigPath, 'utf8')) as TsConfig;

    expect(tsconfig.compilerOptions.paths?.['@addonova/browser/audit']).toEqual(
      ['./src/audit/index.ts'],
    );
  });

  it('marks the side-effectful test setup entry for bundlers', () => {
    const packageJson = JSON.parse(
      readFileSync(packagePath, 'utf8'),
    ) as PackageJson;

    expect(packageJson.sideEffects).toEqual(['dist/testing/setup.js']);
  });

  it('maps the opera and naver subpaths in TypeScript paths', () => {
    const tsconfig = JSON.parse(readFileSync(tsconfigPath, 'utf8')) as TsConfig;

    expect(tsconfig.compilerOptions.paths?.['@addonova/browser/opera']).toEqual(
      ['./src/entries/opera.ts'],
    );
    expect(tsconfig.compilerOptions.paths?.['@addonova/browser/naver']).toEqual(
      ['./src/entries/naver.ts'],
    );
  });
});
