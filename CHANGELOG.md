# Changelog

All notable changes to `@addonova/browser` are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.3.2] - 2026-12-07

### Changed

- Promise-based adapters now normalize rejected calls into `BrowserApiError`,
  matching the callback and synchronous error paths.
- `isPermissionError` no longer treats generic "access" errors as permission
  failures.

### Fixed

- Message handlers that throw synchronously now serialize the failure instead
  of escaping the `runtime.onMessage` listener.
- `formatMessage` performs a single substitution pass so replacement values
  containing `$1`-style tokens are no longer substituted again.
- Content-script invalidation now runs and clears every callback even when one
  throws, reporting the failure instead of aborting cleanup.
- Auto-mounted content UIs no longer retry indefinitely when mounting fails,
  which previously looped on the UI's own DOM mutations and could exhaust
  memory. `autoMount({ once: true })` also stops as soon as the mount succeeds.
- Storage item watchers and auto-mounted content UIs now report asynchronous
  failures instead of swallowing them silently.

## [0.3.1] - 2026-12-05

### Added

- Permission static analysis audit at `@addonova/browser/audit`. It scans
  bundled extension code together with a manifest and reports undeclared,
  unused, and host-restricted permissions, plus API usage hidden behind
  dynamic resolution (the pattern that made extension stores treat the
  `storage` permission as unused).
- `npm run audit` self-check that bundles the permission API fixture for every
  target and runs the audit against each generated bundle.

### Changed

- Every permission-mapped API now emits a static per-target namespace literal
  when the adapter uses the global extension API: `chrome.<api>` for the
  Chromium-family targets and `browser.<api>` for Firefox. Calls keep using the
  dynamic adapter path for injected adapters and runtime builds without a
  compile target, so behavior is unchanged.
- The `./audit` package subpath and matching TypeScript path mapping are now
  exported.

### Fixed

- Storage methods now reference the native `chrome.storage` (callback) or
  `browser.storage` (promise) namespace directly when the adapter uses the
  global extension API. This keeps the generated Chrome bundles statically
  analyzable so extension stores can detect that the `storage` permission is
  used. Injected adapters and builds without a compile target keep using the
  dynamic adapter path, so existing behavior is unchanged.

## [0.3.0] - 2026-12-03

### Added

- Window lifecycle events: the `windows` API now exposes `onCreated`,
  `onRemoved`, and `onFocusChanged`, with matching event support in the
  in-memory fake browser.

### Changed

- Accessing an event for an unsupported API now returns an inert event object
  instead of throwing immediately; calling `addListener` throws the
  `BROWSER_UNSUPPORTED_API` error. This keeps event references stable while
  still surfacing unsupported APIs.
- Content-script UI tests now use a local lightweight DOM harness instead of
  `happy-dom`, removing the `happy-dom` dev dependency.

### Fixed

- Marked `dist/testing/setup.js` as side-effectful so bundlers do not remove the
  automatic fake-browser setup.
- Corrected the documented baseline version and made README documentation links
  resolve from npm.

## [0.2.2] - 2026-12-01

### Added

- Public `opera` and `naver` target exports and compile-target values, with
  runtime detection for Opera (`OPR/`) and Naver Whale (`Whale/`) before the
  generic Chrome branch.
- Support for the `__ADDONOVA_MANIFEST_VERSION__` build define, allowing
  manifest-specific action logic to be selected and tree-shaken.

### Fixed

- Fixed `@addonova/browser/opera` and `@addonova/browser/naver` entries using the
  Chromium adapter; both are MV3-only build targets.
- Action resolution no longer falls back to `browserAction` or `pageAction` in
  MV3; fixed-manifest builds use only the matching action surface.

## [0.2.1] - 2026-11-14

### Fixed

- Browser API methods are now invoked with their owning namespace as the
  receiver, fixing `Illegal invocation` errors from callback-based storage
  methods in Chrome.
- Fixed-target entry points no longer retain compile-target detection, so
  browser-specific bundles no longer include `BROWSER_TARGETS` and
  `build/target` when only `getBrowserInfo()` is used.

## [0.2.0] - 2026-11-13

### Added

- Typed storage items through `storage.defineItem()`, with fallbacks, lazy
  initialization, versioned migrations, metadata, and change watchers.
- Type-safe extension messaging with `defineExtensionMessaging()` and
  `defineProxyService()` for exposing async services across extension contexts.
- Content-script helpers: `createContentScriptContext()`, `injectScript()`, and
  auto-invalidating timers, animation frames, and event listeners.
- Content-script UI helpers: `createIntegratedUi()`, `createShadowRootUi()`,
  `createIframeUi()`, and `autoMount()`.
- i18n helpers: `createI18nHelper()`, `formatMessage()`, `i18nHelper`, and `t`.
- An in-memory fake browser API with events, storage, tabs, permissions,
  scripting, i18n, and notifications.
- A Guchho Test setup entry point: `@addonova/browser/testing/setup`.
- Pure factories `createExtensionMessaging()`, `createProxyServices()`, and
  `createInjectScript()` for custom runtimes, with tree-shakeable bound
  utilities in every browser entry point.
- A Playwright end-to-end testing guide.

## [0.1.0]

### Added

- Initial public package structure for Chrome, Chromium, Edge, and Firefox.
- Runtime, storage, tabs, windows, action, alarms, commands, context menus,
  notifications, permissions, scripting, bookmarks, cookies, downloads,
  sessions, web navigation, web request, and i18n namespaces.
- Runtime browser detection, feature detection, typed errors, and native event
  passthrough.
- Browser-specific entry points for Chrome, Chromium, Edge, and Firefox.
- Build-time target selection and verified tree-shaking tests using Guchho.
- Compatibility matrix, build-integration guide, examples, and package
  documentation.

### Notes

- Chrome and Chromium legacy MV2 are outside current support scope. Edge legacy
  MV2 is conditional. Firefox supports MV2 and MV3.
- Blocking `webRequest` helpers and `tabs.executeScript` are intentionally not
  exposed.
- Publishing requires explicit maintainer authorization.
