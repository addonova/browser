import type {
  BrowserTarget,
  ManifestVersion,
} from '../shared/capabilities.ts';
import {
  getNamespacePermission,
  getPermissionDefinition,
  getPermissionSupport,
} from './permissions.ts';
import {
  normalizeManifest,
  type ManifestLike,
} from './manifest.ts';
import {
  scanNamespaces,
  type CodeScan,
  type ExtensionApi,
} from './scan.ts';

export type AuditSeverity = 'error' | 'warning' | 'info';

export type AuditFindingCode =
  | 'DYNAMIC_PERMISSION_USAGE'
  | 'UNUSED_PERMISSION'
  | 'UNDECLARED_PERMISSION'
  | 'MISSING_HOST_PERMISSION'
  | 'UNSUPPORTED_PERMISSION'
  | 'NON_LITERAL_PERMISSION_ACCESS';

export interface AuditFinding {
  readonly code: AuditFindingCode;
  readonly severity: AuditSeverity;
  readonly message: string;
  readonly target: BrowserTarget;
  readonly permission?: string;
  readonly namespace?: string;
}

export interface AuditOptions {
  readonly target: BrowserTarget;
  readonly manifest: ManifestLike;
  readonly code: string | readonly string[];
}

export interface AuditResult {
  readonly target: BrowserTarget;
  readonly manifestVersion: ManifestVersion;
  readonly ok: boolean;
  readonly findings: readonly AuditFinding[];
  readonly declaredPermissions: readonly string[];
  readonly referencedNamespaces: readonly string[];
}

function expectedApi(target: BrowserTarget): ExtensionApi {
  return target === 'firefox' ? 'browser' : 'chrome';
}

function collectNamespaces(references: readonly ReadonlySet<string>[]): Set<string> {
  const namespaces = new Set<string>();

  for (const reference of references) {
    for (const namespace of reference) {
      namespaces.add(namespace);
    }
  }

  return namespaces;
}

function bracketNamespaces(
  scan: CodeScan,
  api?: ExtensionApi,
): Set<string> {
  return new Set(
    scan.bracket
      .filter((reference) => api === undefined || reference.api === api)
      .map((reference) => reference.namespace),
  );
}

export function auditExtension(options: AuditOptions): AuditResult {
  const { target } = options;
  const manifest = normalizeManifest(options.manifest);
  const scan = scanNamespaces(options.code);
  const api = expectedApi(target);
  const otherApi: ExtensionApi = api === 'chrome' ? 'browser' : 'chrome';

  const staticTarget = api === 'chrome' ? scan.chrome : scan.browser;
  const staticOther = otherApi === 'chrome' ? scan.chrome : scan.browser;
  const bracketAny = bracketNamespaces(scan);
  const anyReferenced = collectNamespaces([
    scan.chrome,
    scan.browser,
    bracketAny,
  ]);

  const declared = [
    ...manifest.permissions,
    ...manifest.optionalPermissions,
  ];
  const declaredSet = new Set(declared);
  const findings: AuditFinding[] = [];
  const seen = new Set<string>();

  const add = (finding: AuditFinding): void => {
    const key = [
      finding.code,
      finding.permission ?? '',
      finding.namespace ?? '',
    ].join(':');

    if (seen.has(key)) {
      return;
    }

    seen.add(key);
    findings.push(finding);
  };

  for (const permission of declared) {
    const definition = getPermissionDefinition(permission);

    if (definition === undefined) {
      continue;
    }

    if (
      getPermissionSupport(target, manifest.manifestVersion, permission) ===
      'unsupported'
    ) {
      add({
        code: 'UNSUPPORTED_PERMISSION',
        severity: 'warning',
        message:
          `Permission "${permission}" is not supported on "${target}" ` +
          `with manifest version ${manifest.manifestVersion}.`,
        target,
        permission,
      });
    }

    if (definition.requiresHost === true) {
      const hostAccess =
        manifest.hostPermissions.length > 0 ||
        (definition.activeTabSatisfies === true && manifest.hasActiveTab);

      if (!hostAccess) {
        add({
          code: 'MISSING_HOST_PERMISSION',
          severity: 'warning',
          message:
            `Permission "${permission}" requires host access, but no ` +
            'host permissions or activeTab were declared.',
          target,
          permission,
        });
      }
    }

    const namespace = definition.namespaces[0];

    if (namespace === undefined) {
      continue;
    }

    const staticallyFound = definition.namespaces.some((value) =>
      staticTarget.has(value),
    );

    if (staticallyFound) {
      continue;
    }

    const bracketFound = definition.namespaces.some((value) =>
      bracketAny.has(value),
    );
    const stringFound = definition.namespaces.some((value) =>
      scan.strings.has(value),
    );
    const otherFound = definition.namespaces.some((value) =>
      staticOther.has(value),
    );

    if (bracketFound || stringFound || otherFound) {
      add({
        code: 'DYNAMIC_PERMISSION_USAGE',
        severity: 'error',
        message:
          `Permission "${permission}" is declared but no static ` +
          `"${api}.${namespace}" reference was found. ` +
          'Dynamic resolution can hide API usage from store review.',
        target,
        permission,
        namespace,
      });
      continue;
    }

    add({
      code: 'UNUSED_PERMISSION',
      severity: 'warning',
      message:
        `Permission "${permission}" is declared but no ` +
        `"${namespace}" API reference was found. Remove it ` +
        'or reference the API statically.',
      target,
      permission,
      namespace,
    });
  }

  for (const reference of scan.bracket) {
    const definition = getNamespacePermission(reference.namespace);

    if (definition === undefined) {
      continue;
    }

    add({
      code: 'NON_LITERAL_PERMISSION_ACCESS',
      severity: 'warning',
      message:
        `"${reference.api}[\\"${reference.namespace}\\"]" is not a static ` +
        `namespace reference. Use "${reference.api}.${reference.namespace}" ` +
        'so stores can detect the permission.',
      target,
      permission: definition.permission,
      namespace: reference.namespace,
    });
  }

  for (const namespace of anyReferenced) {
    const definition = getNamespacePermission(namespace);

    if (
      definition === undefined ||
      declaredSet.has(definition.permission) ||
      (definition.aliases ?? []).some((alias) => declaredSet.has(alias))
    ) {
      continue;
    }

    add({
      code: 'UNDECLARED_PERMISSION',
      severity: 'error',
      message:
        `"${namespace}" is referenced but its permission ` +
        `"${definition.permission}" is not declared.`,
      target,
      permission: definition.permission,
      namespace,
    });
  }

  return {
    target,
    manifestVersion: manifest.manifestVersion,
    ok: findings.every((finding) => finding.severity !== 'error'),
    findings,
    declaredPermissions: [...declaredSet].sort(),
    referencedNamespaces: [...anyReferenced].sort(),
  };
}
