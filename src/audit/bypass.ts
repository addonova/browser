import {
  scanNamespaces,
  type ExtensionApi,
} from './scan.ts';

export type BypassFindingCode = 'DIRECT_GLOBAL_BYPASS';

export interface BypassFinding {
  readonly code: BypassFindingCode;
  readonly severity: 'error';
  readonly message: string;
  readonly file: string;
  readonly api: ExtensionApi;
  readonly namespace: string;
}

export interface SourceFile {
  readonly path: string;
  readonly content: string;
}

export interface BypassOptions {
  readonly allowlist?: readonly string[];
}

export interface BypassResult {
  readonly ok: boolean;
  readonly findings: readonly BypassFinding[];
  readonly filesScanned: number;
  readonly allowedFiles: readonly string[];
}

export const DEFAULT_BYPASS_ALLOWLIST: readonly string[] = [
  'src/api/native-namespaces.ts',
  'src/api/storage/native.ts',
  'src/testing/fake-browser.ts',
];

function normalizePath(value: string): string {
  return value.replace(/\\/g, '/').replace(/^\.\//, '');
}

export function isAllowedBypassPath(
  file: string,
  allowlist: readonly string[] = DEFAULT_BYPASS_ALLOWLIST,
): boolean {
  const normalized = normalizePath(file);

  return allowlist.some((entry) => {
    const normalizedEntry = normalizePath(entry);

    if (normalizedEntry.endsWith('/')) {
      return normalized.startsWith(normalizedEntry);
    }

    return normalized === normalizedEntry;
  });
}

export function auditSourceBypasses(
  sources: readonly SourceFile[],
  options: BypassOptions = {},
): BypassResult {
  const allowlist = options.allowlist ?? DEFAULT_BYPASS_ALLOWLIST;
  const findings: BypassFinding[] = [];
  const allowedFiles: string[] = [];
  let filesScanned = 0;

  for (const source of sources) {
    filesScanned += 1;

    if (isAllowedBypassPath(source.path, allowlist)) {
      allowedFiles.push(normalizePath(source.path));
      continue;
    }

    const scan = scanNamespaces(source.content);
    const add = (api: ExtensionApi, namespace: string, bracket: boolean): void => {
      const reference = bracket
        ? `${api}["${namespace}"]`
        : `${api}.${namespace}`;

      findings.push({
        code: 'DIRECT_GLOBAL_BYPASS',
        severity: 'error',
        message:
          `Direct ${reference} reference in "${normalizePath(source.path)}" ` +
          'bypasses the shared adapter. Use resolveAdapter() or a namespace factory instead.',
        file: normalizePath(source.path),
        api,
        namespace,
      });
    };

    for (const namespace of scan.chrome) {
      add('chrome', namespace, false);
    }

    for (const namespace of scan.browser) {
      add('browser', namespace, false);
    }

    for (const reference of scan.bracket) {
      add(reference.api, reference.namespace, true);
    }
  }

  return {
    ok: findings.length === 0,
    findings,
    filesScanned,
    allowedFiles: allowedFiles.sort(),
  };
}
