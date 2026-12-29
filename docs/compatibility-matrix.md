# Compatibility Matrix

Status: current verified matrix for `@addonova/browser` 0.4.1, including the
Opera and Naver targets and the Phase 1–2 API completions.

Verification date: 2026-12-27; original 0.2.2 baseline verified on 2026-11-09.
0.4.1 note (2026-12-29): internal `src/api/<ns>/` modularization only (thin
factory barrels + cohesive submodules, shared internal getter/composition
helpers). No namespace, method, permission, manifest, export, or runtime
behavior changes; the verified compatibility surface is unchanged.

Scope: the API surface implemented by this package. A row describes what the
library delegates to, not every API exposed by every browser. The library never
emulates a missing native API and never grants permissions automatically.

## Legend

- **Yes**: the native API is present for that browser and manifest version; the
  library delegates to it. Required permissions may still make a call fail.
- **Cond**: native support depends on browser version, manifest mode, runtime
  state, permission, or a documented constraint. The library exposes the
  method; callers must feature-detect or handle a typed failure.
- **No**: the native API is absent for that browser/manifest version. The
  library access fails with `BROWSER_UNSUPPORTED_API`.
- **N/A**: that browser/manifest combination is outside the current support
  scope, or no longer loadable in current stable releases.
- **Omitted**: intentionally not part of the library surface, even where the
  native API exists.

Current stable Chrome and Chromium no longer load general-purpose MV2
extensions, so their legacy MV2 columns are `N/A`. Chrome disabled MV2 on all
channels with Chrome 138, removed the enterprise policy in Chrome 139, and
removed the remaining MV2 extensions from the Chrome Web Store on 2026-08-31.
Older browser versions may still run some MV2 code, but that combination is
not tested or supported. Edge MV2 is still in a deprecation transition as of
the verification date, so the Edge legacy MV2 column is `Cond`, not removed.
Firefox continues to support MV2 and MV3. Opera and Naver Whale are
Chromium-family targets and MV3-only at the Addonova build level, so their
legacy MV2 columns are `N/A` and no runtime MV2 support is defined for them.

## MV3 matrix

| Library surface | Chrome MV3 | Chromium MV3 | Edge MV3 | Firefox MV3 | Opera MV3 | Naver MV3 |
| --- | --- | --- | --- | --- | --- | --- |
| `runtime.id`, `getManifest`, `getURL`, `sendMessage`, `connect` | Yes | Yes | Yes | Yes | Yes | Yes |
| `runtime.onMessage`, `onInstalled`, `onStartup` | Yes | Yes | Yes | Yes | Yes | Yes |
| `runtime.onSuspend` | Yes | Yes | Yes | Yes (Firefox 100+; fires with event pages from 106) | Yes | Yes |
| `storage.local`, `storage.sync`, area `get`/`set`/`remove`/`clear` | Yes | Yes | Yes | Yes | Yes | Yes |
| `storage.session`, area `get`/`set`/`remove`/`clear` | Cond (Chrome 102+) | Cond | Cond | Cond (Firefox 115+) | Cond | Cond |
| `storage.managed` `get` | Cond (policy-provisioned) | Cond | Cond | Cond (policy-provisioned; no schema enforcement) | Cond | Cond |
| `storage.managed` `set`/`remove`/`clear` | Cond (read-only; writes fail) | Cond | Cond | Cond (read-only; writes fail) | Cond | Cond |
| `storage.*.getBytesInUse` | Yes | Yes | Yes | Cond (area/version-dependent) | Yes | Yes |
| `storage.onChanged` | Yes | Yes | Yes | Yes | Yes | Yes |
| `tabs.query`, `get`, `create`, `update`, `remove`, `reload`, `sendMessage` | Yes | Yes | Yes | Yes | Yes | Yes |
| `tabs.onCreated`, `onUpdated`, `onRemoved`, `onActivated` | Yes | Yes | Yes | Yes | Yes | Yes |
| `tabs.executeScript`, `tabs.insertCSS`, `tabs.removeCSS` | Omitted | Omitted | Omitted | Omitted | Omitted | Omitted |
| `windows.getCurrent`, `create`, `update`, `remove`, `getAll` | Yes | Yes | Yes | Yes | Yes | Yes |
| `action.setBadgeText`, `setBadgeBackgroundColor`, `setTitle`, `setIcon`, `onClicked` | Yes | Yes | Yes | Yes (Firefox 109+) | Yes | Yes |
| `action.openPopup` | Cond (Chrome 127+) | Cond | Cond | Cond (109+; user gesture before 149) | Cond | Cond |
| `alarms.create`, `get`, `getAll`, `clear`, `clearAll`, `onAlarm` | Yes | Yes | Yes | Yes | Yes | Yes |
| `commands.getAll`, `onCommand` | Yes | Yes | Yes | Yes | Yes | Yes |
| `contextMenus.create`, `update`, `remove`, `removeAll`, `onClicked` | Yes | Yes | Yes | Yes | Yes | Yes |
| `notifications.create`, `clear`, `getAll`, `onClicked`, `onClosed` | Yes | Yes | Yes | Yes | Yes | Yes |
| `notifications.update` | Yes | Yes | Yes | No | Yes | Yes |
| `notifications.onButtonClicked` | Yes | Yes | Yes | No | Yes | Yes |
| `permissions.contains`, `getAll`, `remove`, `onAdded`, `onRemoved` | Yes | Yes | Yes | Yes | Yes | Yes |
| `permissions.request` | Cond (user gesture) | Cond | Cond | Cond (user gesture) | Cond | Cond |
| `scripting.executeScript`, `insertCSS`, `removeCSS` | Yes | Yes | Yes | Yes | Yes | Yes |
| `bookmarks.getTree`, `search`, `get`, `create`, `update`, `remove`, `removeTree` | Yes | Yes | Yes | Yes | Yes | Yes |
| `bookmarks.onCreated`, `onRemoved`, `onChanged`, `onMoved` | Yes | Yes | Yes | Yes | Yes | Yes |
| `cookies.get`, `getAll`, `set`, `remove`, `onChanged` | Yes | Yes | Yes | Yes | Yes | Yes |
| `downloads.download`, `cancel`, `search`, `onChanged` | Yes | Yes | Yes | Yes | Yes | Yes |
| `sessions.getRecentlyClosed`, `restore`, `onChanged` | Yes | Yes | Yes | Yes | Yes | Yes |
| `webNavigation` event passthrough | Yes | Yes | Yes | Yes | Yes | Yes |
| `webRequest` event passthrough | Cond (observational; no blocking) | Cond | Cond | Yes (blocking native support is not surfaced) | Cond | Cond |
| `webRequest` blocking helpers | Omitted | Omitted | Omitted | Omitted | Omitted | Omitted |
| `i18n.getMessage`, `getUILanguage`, `detectLanguage` | Yes | Yes | Yes | Yes | Yes | Yes |
| `runtime.getContexts`, `getPlatformInfo`, `getVersion` (Chrome 143+), `getPackageDirectoryEntry`, `openOptionsPage`, `reload`, `requestUpdateCheck`, `restart`, `restartAfterDelay` | Cond | Cond | Cond | Cond (feature-dependent) | Cond | Cond |
| `runtime.connectNative`, `sendNativeMessage`, `onConnect`, `onConnectExternal`, `onConnectNative`, `onMessageExternal`, `onUpdateAvailable`, `onUserScriptConnect`, `onUserScriptMessage` | Cond | Cond | Cond | Cond (`nativeMessaging`, event subset) | Cond | Cond |
| `runtime.onEnabled` (Chrome 155+), `onExtensionLoaded` (Chrome 157+), `onBrowserUpdateAvailable` (deprecated) | Cond | Cond | Cond | No | Cond | Cond |
| `storage.*.getKeys` (Chrome 130+), `setAccessLevel`, area `onChanged` | Cond | Cond | Cond | Cond (area/version-dependent) | Cond | Cond |
| `tabs.captureVisibleTab`, `connect`, `detectLanguage`, `discard`, `duplicate`, `getCurrent`, `getZoom`, `getZoomSettings`, `goBack`, `goForward`, `group`, `highlight`, `move`, `setZoom`, `setZoomSettings`, `ungroup`, `unsplit` (155+), `createSplit` (155+) | Cond | Cond | Cond | Cond (method subset) | Cond | Cond |
| `tabs.onAttached`, `onDetached`, `onHighlighted`, `onMoved`, `onReplaced`, `onZoomChange` | Yes | Yes | Yes | Cond (event subset) | Yes | Yes |
| `action.disable`, `enable`, `getBadgeBackgroundColor`, `getBadgeText`, `getBadgeTextColor`, `getPopup`, `getTitle`, `getUserSettings`, `isEnabled`, `setBadgeTextColor`, `setPopup`, `onUserSettingsChanged` | Cond | Cond | Cond | Cond (109+; method subset) | Cond | Cond |
| `webNavigation.getFrame`, `getAllFrames`, `onTabReplaced`, typed filters | Yes | Yes | Yes | Yes | Yes | Yes |
| `webRequest.handlerBehaviorChanged`, `MAX_HANDLER_BEHAVIOR_CHANGED_CALLS_PER_10_MINUTES`, typed filters/`extraInfoSpec` | Cond (observational) | Cond | Cond | Cond (blocking not surfaced) | Cond | Cond |
| `management` (12 methods, 4 events) | Yes | Yes | Cond | No | Cond | Cond |
| `offscreen` (Chrome 109+ MV3) | Cond | Cond | Cond | No | Cond | Cond |
| `tabCapture.capture`, `getCapturedTabs` (Chrome 116+) | Cond | Cond | Cond | No | Cond | Cond |
| `declarativeNetRequest` static/dynamic/session rules, `getMatchedRules`, `onRuleMatchedDebug` | Cond (Chrome 84+) | Cond | Cond | Cond (Firefox 101+) | Cond | Cond |
| `history`, `browsingData`, `idle`, `topSites` | Yes | Yes | Yes | Yes | Yes | Yes |
| `omnibox`, `search`, `identity`, `sidePanel` | Cond | Cond | Cond | No | Cond | Cond |
| `tabGroups` (Chrome 89+, Firefox 138+) | Cond | Cond | Cond | Cond (Firefox 138+) | Cond | Cond |
| `userScripts` (Chrome 120+ MV3; Firefox MV3) | Cond | Cond | Cond | Cond | Cond | Cond |
| `dns.resolve` | Cond (Chrome Dev channel only) | Cond | Cond | Yes | Cond | Cond |
| `dom.openOrClosedShadowRoot` (Chrome 88+) | Cond | Cond | Cond | Yes | Cond | Cond |
| `extension` utility methods and events | Yes | Yes | Yes | Yes (Firefox adds legacy members) | Yes | Yes |
| `privacy` ChromeSetting groups | Yes | Yes | Yes | No | Yes | Yes |
| `proxy.settings` ChromeSetting and `onProxyError` | Yes | Yes | Yes | No (use native `browser.proxy`) | Yes | Yes |
| `publicSuffix.getDomain`, `getKnownSuffix`, `isKnownSuffix` (Chrome 153+) | Cond | Cond | Cond | Yes | Cond | Cond |
| `events`, `extensionTypes`, `types` | N/A | N/A | N/A | N/A | N/A | N/A |

`events`, `extensionTypes`, and `types` are type-only shared declarations with
no runtime namespace.

Opera and Naver use the generic Chromium-family columns; Chrome-specific
version notes are not asserted for those targets.

## Legacy MV2 matrix

| Library surface | Chrome legacy MV2 | Chromium legacy MV2 | Edge legacy MV2 | Firefox MV2 | Opera legacy MV2 (not a build target) | Naver legacy MV2 (not a build target) |
| --- | --- | --- | --- | --- | --- | --- |
| `runtime` methods/events | N/A | N/A | Cond | Yes | N/A | N/A |
| `runtime.onSuspend` | N/A | N/A | Cond | Yes (100+; event pages from 106) | N/A | N/A |
| `storage` areas and `onChanged` | N/A | N/A | Cond | Yes | N/A | N/A |
| `storage.session` | N/A | N/A | Cond | Cond (Firefox 115+) | N/A | N/A |
| `storage.*.getBytesInUse` | N/A | N/A | Cond | Cond (area/version-dependent) | N/A | N/A |
| `tabs` methods/events | N/A | N/A | Cond | Yes | N/A | N/A |
| `tabs.executeScript`, `insertCSS`, `removeCSS` | N/A | N/A | Cond (native, but omitted) | Cond (native, but omitted) | N/A | N/A |
| `windows` methods | N/A | N/A | Cond | Yes | N/A | N/A |
| `action` methods/`onClicked` | N/A | N/A | Cond (via `browserAction`/`pageAction`) | Yes (via `browserAction`/`pageAction`) | N/A | N/A |
| `action.openPopup` | N/A | N/A | Cond | Cond (57+; user gesture before 149) | N/A | N/A |
| `alarms`, `commands`, `contextMenus` | N/A | N/A | Cond | Yes | N/A | N/A |
| `notifications` core methods/events | N/A | N/A | Cond | Yes | N/A | N/A |
| `notifications.update`, `onButtonClicked` | N/A | N/A | Cond | No | N/A | N/A |
| `permissions` methods/events | N/A | N/A | Cond | Yes | N/A | N/A |
| `permissions.request` | N/A | N/A | Cond | Cond (user gesture) | N/A | N/A |
| `scripting.executeScript`, `insertCSS`, `removeCSS` | N/A | N/A | No | Cond (Firefox 102+) | N/A | N/A |
| `bookmarks`, `cookies`, `downloads`, `sessions`, `webNavigation` | N/A | N/A | Cond | Yes | N/A | N/A |
| `webRequest` event passthrough | N/A | N/A | Cond | Yes | N/A | N/A |
| `webRequest` blocking helpers | N/A | N/A | Cond (native, but omitted) | Cond (native, but omitted) | N/A | N/A |
| `i18n` | N/A | N/A | Cond | Yes | N/A | N/A |
| `declarativeNetRequest` | N/A | N/A | Cond | Cond (Firefox 101+) | N/A | N/A |
| `history`, `browsingData`, `idle`, `topSites`, `omnibox`, `tabGroups`, `userScripts`, `dns`, `dom`, `extension`, `publicSuffix` | N/A | N/A | Cond | Cond (version-gated) | N/A | N/A |
| `identity`, `search`, `sidePanel`, `privacy`, `proxy` | N/A | N/A | Cond | No (Chrome-shaped surface unavailable) | N/A | N/A |

## Module notes

### Runtime

- Runtime detection checks Edge, Opera (`OPR/`), and Naver Whale (`Whale/`)
  before the generic Chrome branch; each resolves to the Chromium adapter.
- `runtime.onSuspend` exists in Chromium and Firefox. In Firefox it was added in
  Firefox 100 but does not fire until Firefox 106, when event pages are
  available. It is not a portable shutdown hook; do not rely on it for critical
  persistence.
- Firefox `getManifest()` may return `null` for missing values and may omit
  unsupported keys. Treat the manifest as browser-shaped structural data.
- Callback-based Chromium-family methods, including Opera and Naver, are
  wrapped in Promises. Firefox methods stay native-Promise based.

### Storage

- `storage.session` is documented for Chrome MV3 (Chrome 102+) and is available
  in Firefox 115+. Other Chromium-family MV3 targets expose it conditionally
  through the Chromium adapter. It is not a general Chromium MV2 facility.
- `storage.managed` is read-only in practice. The library exposes the same
  `StorageArea` shape, but native writes are rejected.
- Firefox `getBytesInUse()` support is area/version-dependent: `sync` from 78,
  `session` from 131, and `local`/`managed` from 144. Callers must handle a
  typed unsupported/permission failure.
- Firefox does not support `storage.managed` schema enforcement or an
  area-specific `onChanged`; the library's top-level `storage.onChanged` is the
  portable event.

### Action

- MV3 uses `action` and never falls back to `browserAction` or `pageAction`,
  including fixed-manifest builds. MV2 prefers `browserAction`, then `action`,
  then `pageAction`. `ActionApi.area` exposes the resolved native namespace or
  `null`.
- Without a build define, the runtime `getManifest()` value selects that path.
  Defining `__ADDONOVA_MANIFEST_VERSION__` as `2` or `3` fixes it at build time
  and lets bundlers remove the unused action branch.
- Firefox MV3 `action` is available from Firefox 109. Firefox MV2 uses
  `browserAction`/`pageAction`.
- `openPopup()` is version-gated in Chrome (Chrome 127+) and conditional in the
  other Chromium-family targets; it requires a user gesture in Firefox before
  Firefox 149. The library does not synthesize a popup when `openPopup` is
  missing.

### Notifications

- Firefox does not provide `notifications.update()` or
  `notifications.onButtonClicked`; these calls fail with
  `BROWSER_UNSUPPORTED_API`.
- Firefox supports only the `basic` notification type in practice. The
  structural `NotificationOptions` type accepts more, but the browser may
  ignore unsupported fields.

### Scripting and tabs

- `scripting.executeScript`, `insertCSS`, and `removeCSS` are exposed through
  the native `scripting` namespace. Chromium-family MV3 targets (Chrome,
  Chromium, Edge, Opera, and Naver) and Firefox MV3 support it.
- Firefox 102+ also exposes `browser.scripting` in MV2, so this module can work
  in Firefox MV2. Chrome, Chromium, and Edge MV2 do not have `scripting`;
  Opera and Naver have no MV2 build target.
- `tabs.executeScript`, `tabs.insertCSS`, and `tabs.removeCSS` are intentionally
  not exposed or emulated. There is no automatic `tabs.executeScript` fallback.
  MV2 callers must use the native `scripting` API where available, or raw
  browser APIs outside this package.
- Manifest-declared content scripts are not generated or injected by this
  library. It only calls `scripting` when the caller asks it to.

### WebRequest

- Only event passthrough is exposed: `onBeforeRequest`, `onBeforeSendHeaders`,
  `onSendHeaders`, `onHeadersReceived`, `onResponseStarted`, `onCompleted`, and
  `onErrorOccurred`.
- Blocking APIs (`handlerBehaviorChanged`, `filterResponseData`,
  `getSecurityInfo`) and blocking return values are intentionally omitted.
- Chromium-family MV3 `webRequest` is observational; `webRequestBlocking` is
  not available to most extensions. Firefox MV3 supports blocking natively, but
  this package does not surface it. Use `declarativeNetRequest` on Chromium
  when blocking is required.

### Permissions

- `permissions.request()` is not a grant: it asks the user. It requires a user
  gesture and optional permissions declared in the manifest. A request can
  return `false` or reject.
- No module requests or grants permissions on import or construction.

### Tabs, Windows, Cookies, Sessions, and Downloads

- `tabs` access to sensitive fields such as `url`, `title`, and `favIconUrl`
  requires the `tabs` permission or host access.
- `windows` may need `tabs` to populate tab details.
- Cookie partition keys are Chromium-oriented. Firefox container/private
  browsing behavior differs.
- Firefox sessions may omit `url`, `title`, and `favIconUrl` from recently
  closed tab entries.
- Download item fields are a structural subset; use native docs for
  browser-specific fields.

### I18n

- `_locales` data is required for `getMessage()`.
- `getMessage()` and `getUILanguage()` are synchronous; `detectLanguage()` is
  asynchronous.

### Phase 1–2 additions and shared declarations

- `runtime` adds 13 methods, 15 events, `getContexts()`, `lastError` getter,
  Chrome 143+ `getVersion`, 155+ `onEnabled`, and 157+ `onExtensionLoaded`.
  `nativeMessaging` is required for `connectNative`, `sendNativeMessage`, and
  `onConnectNative`. Firefox lacks several Chromium lifecycle events; missing
  events fail with `BROWSER_UNSUPPORTED_API`.
- `storage` adds `getKeys` (Chrome 130+), `setAccessLevel`, area `onChanged`,
  and official quota constants. Firefox quota and area support remain
  version-dependent.
- `tabs` adds 18 methods, 6 events, 4 constants, and official typing for
  zoom/split-view/group fields (`createSplit`/`unsplit` are Chrome 155+).
  Firefox exposes a subset; `tabs.executeScript`, `insertCSS`, and `removeCSS`
  remain intentionally omitted.
- `action` adds 11 methods, `onUserSettingsChanged`, and official
  `UserSettings`/`ColorArray` types. Firefox MV3 `action` is 109+.
- `webNavigation` adds `getAllFrames`, `getFrame`, `onTabReplaced`, full typed
  event details, and `events.UrlFilter` filters.
- `webRequest` adds `handlerBehaviorChanged`,
  `MAX_HANDLER_BEHAVIOR_CHANGED_CALLS_PER_10_MINUTES`, typed event details,
  `filter`, and `extraInfoSpec` forwarding. Blocking response helpers and
  blocking return values remain intentionally omitted.
- `management`, `offscreen`, and `tabCapture` are Chromium-family surfaces.
  `offscreen` is Chrome 109+ MV3; `tabCapture.getCapturedTabs` is Chrome 116+.
  Firefox has no equivalent `chrome.management`/`offscreen`/`tabCapture`
  namespace in this package.
- `declarativeNetRequest` supports static rulesets via the
  `declarative_net_request` manifest key, dynamic/session rules,
  `getMatchedRules`, and `onRuleMatchedDebug` with
  `declarativeNetRequestFeedback`. Firefox adds
  `MAX_NUMBER_OF_DISABLED_STATIC_RULES` and
  `MAX_NUMBER_OF_DYNAMIC_AND_SESSION_RULES`.
- `history`, `browsingData`, `idle`, and `topSites` are cross-browser; Firefox
  may ignore unsupported `browsingData` data types and `topSites` fields.
- `omnibox`, `search`, `identity`, and `sidePanel` are Chromium-shaped surfaces.
  `omnibox` uses the `omnibox.keyword` manifest key; `sidePanel` is Chrome
  114+ MV3 and Firefox uses `sidebarAction` instead.
- `tabGroups` is Chrome 89+ and Firefox 138+ with the `tabGroups` permission;
  `tabs.group`/`ungroup` create and remove groups.
- `userScripts` requires `userScripts` plus host permissions. Chrome 120+ MV3
  needs user scripts enabled ("Allow User Scripts" in Chrome 138+, developer
  mode earlier); Firefox MV3 supports `worldId`/`includeGlobs` and
  `register()` returns `Promise<void>` in both engines.
- `dns.resolve()` is Chrome Dev-channel only with `{ address?, resultCode }`;
  Firefox returns a `DNSRecord` and accepts optional resolve flags.
- `dom.openOrClosedShadowRoot()` is Chrome 88+ and returns
  `ShadowRoot | null` (typed as an opaque object); Firefox supports it natively.
- `extension` exposes utility methods and optional Firefox legacy members
  (`lastError`, `getExtensionTabs`, `getURL`, `sendRequest`, `onRequest`,
  `onRequestExternal`); prefer `runtime` messaging.
- `privacy` and `proxy` use `types.ChromeSetting` in Chromium. Firefox does
  not provide these ChromeSetting endpoints; for Firefox proxy configuration
  use native `browser.proxy` or `browserSettings.proxyConfig`.
- `publicSuffix` is Chrome 153+ and Firefox-supported with synchronous
  `getDomain`, `getKnownSuffix`, and `isKnownSuffix`.
- `events`, `extensionTypes`, and `types` are shared type-only foundations:
  canonical `UrlFilter`, `Rule`, `Event`, `ChromeSetting`, `LevelOfControl`,
  and official injection/image/run-at declarations.

## Manifest guidance

The library does not generate or modify manifests. These are the shapes the
supported targets expect.

### MV3

- Chrome, Chromium, Edge, Opera, and Naver background: `background.service_worker`.
- Firefox MV3 background: `background.scripts` (event pages). Firefox does not
  support `background.service_worker`.
- Action key: `action` for Chrome, Chromium, Edge, Firefox, Opera, and Naver MV3.
- Host access: `host_permissions` for required hosts,
  `optional_host_permissions` for runtime-requested hosts, and `activeTab` for
  user-initiated temporary access.
- Register event listeners at the top level of the service worker or event
  page. Do not register them after asynchronous initialization.
- Firefox MV3 can use `browser_specific_settings.gecko`; Chrome and Chromium
  may use `minimum_chrome_version`.

### MV2

- Firefox MV2 uses `browser_action` or `page_action`, not `action`.
- Firefox MV2 background: `background.scripts` or `background.page`, with
  `persistent: false` for event pages where supported.
- Host permissions belong in `permissions` in MV2.
- `scripting` is available in Firefox MV2 (102+) but not in Chrome, Chromium,
  or Edge MV2. Opera and Naver have no MV2 build target.
- `tabs.executeScript` exists natively in MV2 but is intentionally omitted
  from this package.
- `browser_specific_settings.gecko.id` is required for a stable Firefox add-on
  ID. Chrome and Chromium legacy MV2 remain outside current support scope.
  Opera and Naver are MV3-only build targets.
- Edge MV2 remains in a deprecation transition. As of the verification date,
  Microsoft documents warnings and staged disablement, with enterprise
  deprecation in early 2027; do not treat Edge MV2 as a long-term target.

## Permission mapping

| Module | Manifest requirement |
| --- | --- |
| `runtime` | None for the exposed methods |
| `storage` | `storage` |
| `tabs` | `tabs` for sensitive fields; host permissions for page access |
| `windows` | Usually none; `tabs` to populate tab details |
| `action` | `action` key in MV3; `browser_action`/`page_action` in MV2 |
| `alarms` | `alarms` |
| `commands` | `commands` manifest key |
| `contextMenus` | `contextMenus` |
| `notifications` | `notifications` |
| `permissions` | Optional permissions must be declared |
| `scripting` | `scripting` plus host permissions or `activeTab` |
| `bookmarks` | `bookmarks` |
| `cookies` | `cookies` plus host permissions |
| `downloads` | `downloads` |
| `sessions` | `sessions` |
| `webNavigation` | `webNavigation` |
| `webRequest` | `webRequest` plus host permissions |
| `i18n` | None at runtime; `_locales` resources |
| `management` | `management` (except `getPermissionWarningsByManifest`, `uninstallSelf`) |
| `offscreen` | `offscreen` |
| `tabCapture` | `tabCapture` |
| `declarativeNetRequest` | `declarativeNetRequest` or `declarativeNetRequestWithHostAccess`; `declarativeNetRequestFeedback` for matched-rule debug |
| `history` | `history` |
| `browsingData` | `browsingData` |
| `idle` | `idle` |
| `omnibox` | `omnibox.keyword` manifest key |
| `search` | `search` |
| `topSites` | `topSites` |
| `identity` | `identity` (`identity.email` for `getProfileUserInfo`) |
| `sidePanel` | `sidePanel` |
| `tabGroups` | `tabGroups` |
| `userScripts` | `userScripts` plus host permissions or `activeTab` |
| `dns` | `dns` |
| `dom` | None |
| `extension` | None |
| `privacy` | `privacy` |
| `proxy` | `proxy` |
| `publicSuffix` | `publicSuffix` |

Permissions are never auto-granted. Static host permissions are granted at
install time subject to browser policy; optional permissions require
`permissions.request()` from an allowed user gesture.

## Verification sources

Data was cross-checked against MDN browser-compat-data and the official
browser documentation on 2026-11-09:

- MDN browser-compat-data, `webextensions/api/*` and
  `webextensions/manifest/*`:
  `https://github.com/mdn/browser-compat-data`
- MDN `scripting`: `https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/scripting`
- MDN `storage.session`: `https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/storage/session`
- MDN `action.openPopup`: `https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/action/openPopup`
- MDN `notifications.onButtonClicked`: `https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/notifications/onButtonClicked`
- MDN `runtime.onSuspend`: `https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/runtime/onSuspend`
- MDN `tabs.executeScript`: `https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/tabs/executeScript`
- MDN `webRequest`: `https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/webRequest`
- MDN manifest `background`: `https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/background`
- MDN manifest `permissions`: `https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/permissions`
- Chrome MV2 deprecation timeline: `https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline`
- Chrome blocking web requests: `https://developer.chrome.com/docs/extensions/develop/migrate/blocking-web-requests`
- Chrome `storage`: `https://developer.chrome.com/docs/extensions/reference/api/storage`
- Chrome `action`: `https://developer.chrome.com/docs/extensions/reference/api/action`
- Edge MV3 migration guidance: `https://learn.microsoft.com/en-us/microsoft-edge/extensions/developer-guide/manifest-v3`
- Edge MV2 deprecation announcement: `https://blogs.windows.com/msedgedev/2026/08/07/moving-the-microsoft-edge-extensions-ecosystem-forward-with-manifest-version-3/`
- Chrome API index: `https://developer.chrome.com/docs/extensions/reference/api/llms.txt`
- Chrome `userScripts`: `https://developer.chrome.com/docs/extensions/reference/api/userScripts`
- MDN `userScripts`: `https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/userScripts`
- Chrome `dns`, `dom`, `events`, `extension`, `extensionTypes`, `privacy`, `proxy`, `publicSuffix`, `types`:
  `https://developer.chrome.com/docs/extensions/reference/api/dns`,
  `https://developer.chrome.com/docs/extensions/reference/api/dom`,
  `https://developer.chrome.com/docs/extensions/reference/api/events`,
  `https://developer.chrome.com/docs/extensions/reference/api/extension`,
  `https://developer.chrome.com/docs/extensions/reference/api/extensionTypes`,
  `https://developer.chrome.com/docs/extensions/reference/api/privacy`,
  `https://developer.chrome.com/docs/extensions/reference/api/proxy`,
  `https://developer.chrome.com/docs/extensions/reference/api/publicSuffix`,
  `https://developer.chrome.com/docs/extensions/reference/api/types`
- MDN `dns.resolve`: `https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/dns/resolve`
- MDN `proxy`: `https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/proxy`
- MDN `extension`: `https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/extension`
