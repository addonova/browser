export {
  PERMISSION_DEFINITIONS,
  getNamespacePermission,
  getPermissionDefinition,
  getPermissionSupport,
} from './permissions.ts';
export type {
  PermissionDefinition,
  PermissionSupport,
} from './permissions.ts';

export {
  isHostPermission,
  normalizeManifest,
} from './manifest.ts';
export type {
  ManifestLike,
  NormalizedManifest,
} from './manifest.ts';

export {
  maskNonCode,
  scanNamespaces,
} from './scan.ts';
export type {
  BracketReference,
  CodeScan,
  ExtensionApi,
  MaskedSource,
} from './scan.ts';

export { auditExtension } from './engine.ts';
export type {
  AuditFinding,
  AuditFindingCode,
  AuditOptions,
  AuditResult,
  AuditSeverity,
} from './engine.ts';
