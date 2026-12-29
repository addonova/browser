# Integration Testing

Automated checks cover the package API, build-time selection, and package
contents. Real-browser smoke tests are manual because they require browser
binaries and a profile with unpacked-extension support.

## Automated checks

Run from the repository root:

```sh
npm run typecheck
npm run build
npm test
```

Validate the publishable package:

```sh
npm pack
TARBALL="$(npm pack --json | node -e "process.stdout.write(JSON.parse(require('fs').readFileSync(0,'utf8'))[0].filename)")"
npx publint "./$TARBALL"
npx @arethetypeswrong/cli "./$TARBALL" --profile esm-only
```

Or run `npm pack` once and pass the generated `addonova-browser-<version>.tgz`
filename to `publint`/`attw`.

The package is ESM-only. The `node16-cjs` and `node10` resolutions are ignored
by the `esm-only` profile; `node16` from ESM and bundler resolution must pass.

## Playwright end-to-end tests

For automated Chromium coverage, load the Addonova build output in a persistent
Playwright context. The setup, fixtures, and common pitfalls are documented in
[`playwright-e2e.md`](playwright-e2e.md).

## Manual browser matrix

| Browser | Entry | Manifest | Status |
| --- | --- | --- | --- |
| Chrome | `@addonova/browser/chrome` | MV3 service worker | Documented, not run here |
| Chromium | Use the root entry or `@addonova/browser/chromium` | MV3 service worker | Documented, not run here |
| Edge | `@addonova/browser/edge` | MV3 service worker | Documented, not run here |
| Firefox | `@addonova/browser/firefox` | MV3 event page | Documented, not run here |
| Opera | `@addonova/browser/opera` | MV3 service worker | Documented, not run here |
| Naver Whale | `@addonova/browser/naver` | MV3 service worker | Documented, not run here |
| Firefox MV2 | `@addonova/browser/firefox` | MV2 background script | Documented, not run here |

## Smoke-test procedure

For each applicable artifact:

1. Load the artifact as an unpacked extension.
2. Open the extension's service worker or background console and confirm there
   are no import, adapter, or permission errors.
3. Confirm the action badge changes to `ON`.
4. Click the toolbar action and confirm the badge count increments.
5. Inspect extension storage and confirm `installedReason`, `installedAt`, and
   `clicks` are written. The Edge and Firefox adapters also write `browser` and
   `engine`.
6. In Firefox, confirm the background console logs `Click count changed:` after
   a click.
7. Reload the extension and confirm storage values persist.
8. Restart the browser and confirm the event listener is registered again.

## Expected differences

- Chrome, Chromium, Edge, Opera, and Naver targets use MV3 service workers.
- Opera and Naver are MV3-only build targets; no runtime MV2 smoke test is
  defined for them.
- Firefox MV3 uses `background.scripts` and an event page.
- Firefox MV2 uses `background.scripts`, `browser_action`, and
  `browser_specific_settings`.
- `browserInfo.name` reflects the fixed build target when using a target
  subpath; the root entry reports the detected runtime target.
- Permissions are declared in the manifests and are never granted
  automatically by the library.
