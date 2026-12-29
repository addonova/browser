import { build, stop } from 'guchho';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import {
  PERMISSION_DEFINITIONS,
  auditExtension,
  auditSourceBypasses,
  getPermissionSupport,
} from '../dist/audit/index.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const fixtures = path.join(root, 'tests/build/fixtures');
const dist = path.join(root, 'dist');

const TARGETS = [
  'chrome',
  'chromium',
  'edge',
  'firefox',
  'opera',
  'naver',
  'runtime',
];

const NAMESPACES = PERMISSION_DEFINITIONS.flatMap(
  (definition) => [...definition.namespaces],
);

function manifestFor(target) {
  return {
    manifest_version: 3,
    permissions:
      target === 'runtime'
        ? NAMESPACES
        : NAMESPACES.filter(
            (permission) =>
              getPermissionSupport(target, 3, permission) === 'supported',
          ),
    host_permissions: ['https://*/*'],
  };
}

async function bundle(target) {
  const entry =
    target === 'runtime'
      ? path.join(dist, 'index.js')
      : path.join(dist, 'entries', `${target}.js`);

  return build({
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
    ...(target === 'runtime'
      ? {}
      : { define: { __ADDONOVA_BROWSER__: JSON.stringify(target) } }),
    alias: { '@addonova/browser': entry },
    logLevel: 'silent',
  });
}

function text(result) {
  const file = result.outputFiles?.[0];

  if (file === undefined) {
    throw new Error('The build produced no output file.');
  }

  return file.text;
}

function sourceFiles(directory) {
  return readdirSync(directory).flatMap((entry) => {
    const fullPath = path.join(directory, entry);

    if (statSync(fullPath).isDirectory()) {
      return sourceFiles(fullPath);
    }

    return fullPath.endsWith('.ts') ? [fullPath] : [];
  });
}

let failed = false;

const sourceAudit = auditSourceBypasses(
  sourceFiles(path.join(root, 'src')).map((file) => ({
    path: path.relative(root, file).replace(/\\/g, '/'),
    content: readFileSync(file, 'utf8'),
  })),
);

if (sourceAudit.ok) {
  console.log(`[source] ok (${sourceAudit.findings.length} findings)`);
} else {
  failed = true;
  console.error('[source] failed');

  for (const finding of sourceAudit.findings) {
    console.error(
      `  - ${finding.severity} ${finding.code}: ${finding.message}`,
    );
  }
}

try {
  for (const target of TARGETS) {
    const output = text(await bundle(target));
    const expectedApi = target === 'firefox' ? 'browser' : 'chrome';
    const missing = NAMESPACES.filter((namespace) => {
      if (
        target !== 'runtime' &&
        getPermissionSupport(target, 3, namespace) !== 'supported'
      ) {
        return false;
      }

      return (
        !output.includes(`${expectedApi}.${namespace}`) ||
        (target === 'runtime' && !output.includes(`browser.${namespace}`))
      );
    });

    const audit = auditExtension({
      target: target === 'runtime' ? 'chrome' : target,
      manifest: manifestFor(target),
      code: output,
    });

    if (audit.ok && missing.length === 0) {
      console.log(`[${target}] ok (${audit.findings.length} findings)`);
      continue;
    }

    failed = true;
    console.error(`[${target}] failed`);

    for (const namespace of missing) {
      console.error(
        `  - error MISSING_STATIC_NAMESPACE: ${expectedApi}.${namespace}`,
      );
    }

    for (const finding of audit.findings) {
      console.error(
        `  - ${finding.severity} ${finding.code}: ${finding.message}`,
      );
    }
  }
} finally {
  await stop();
}

if (failed) {
  process.exitCode = 1;
}
