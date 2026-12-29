import { describe, expect, it } from '@guchho/test';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const apiRoot = fileURLToPath(new URL('../../src/api', import.meta.url));

function namespaceDirs(): string[] {
  return readdirSync(apiRoot)
    .filter((entry) => statSync(path.join(apiRoot, entry)).isDirectory())
    .sort();
}

function pascalCase(value: string): string {
  return value
    .split('-')
    .map((segment) => segment[0]!.toUpperCase() + segment.slice(1))
    .join('');
}

describe('API module layout', () => {
  it('exports a factory and public types from every namespace index', () => {
    for (const directory of namespaceDirs()) {
      const index = readFileSync(
        path.join(apiRoot, directory, 'index.ts'),
        'utf8',
      );

      expect(index).toContain(
        `export function create${pascalCase(directory)}Api(`,
      );
      expect(index).toContain('export type {');
    }
  });

  it('keeps native globals out of API submodule files', () => {
    for (const directory of namespaceDirs()) {
      const folder = path.join(apiRoot, directory);

      for (const file of readdirSync(folder)) {
        if (!file.endsWith('.ts')) continue;
        const content = readFileSync(path.join(folder, file), 'utf8');

        expect(content).not.toMatch(/\bchrome\./);
        expect(content).not.toMatch(/\bbrowser\./);
      }
    }
  });
});
