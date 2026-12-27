import { build, stop } from 'guchho';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { auditExtension, auditSourceBypasses } from '../dist/audit/index.js';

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
];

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
];

const MANIFEST = {
  manifest_version: 3,
  permissions: NAMESPACES,
  host_permissions: ['https://*/*'],
};

async function bundle(target) {
  const entry = path.join(dist, 'entries', `${target}.js`);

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
    define: { __ADDONOVA_BROWSER__: JSON.stringify(target) },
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
    const result = await bundle(target);
    const audit = auditExtension({
      target,
      manifest: MANIFEST,
      code: text(result),
    });

    if (audit.ok) {
      console.log(`[${target}] ok (${audit.findings.length} findings)`);
      continue;
    }

    failed = true;
    console.error(`[${target}] failed`);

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
