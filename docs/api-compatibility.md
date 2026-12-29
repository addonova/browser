# API Compatibility and Permissions

Status: current implementation for `@addonova/browser` 0.4.1, including the
Opera and Naver targets.

The verified namespace/method matrix, manifest guidance, and source list are in
[`compatibility-matrix.md`](./compatibility-matrix.md). The 0.2.2 baseline was
checked against MDN browser-compat-data and official browser documentation on
2026-11-09; the 0.4.0 additions were checked against official Chrome extension
API docs and MDN WebExtensions docs on 2026-12-27. The 0.4.1 release is an
internal API-module refactor only (no namespace, method, permission, manifest, or
runtime behavior changes).

Legend: supported · conditional · unavailable

| Module | Chromium MV3 (Chrome/Chromium/Edge/Opera/Naver) | Firefox | Permissions / notes |
| --- | --- | --- | --- |
| `runtime` | supported | supported | Core extension API; no extra permission (`nativeMessaging` for `connectNative`/`sendNativeMessage`/`onConnectNative`). `onSuspend` exists in both engines but has different lifecycle timing; Chrome 143+ `getVersion`, 155+ `onEnabled`, and 157+ `onExtensionLoaded`. |
| `storage` | supported | supported | `storage` permission. `session` (Chrome 102+ MV3, Firefox 115+) and `managed` are availability-checked. `managed` is read-only; Firefox `getBytesInUse` is area/version-dependent. |
| `tabs` | supported | supported | `tabs` for sensitive fields; host permissions for page access. MV2 `executeScript`/`insertCSS`/`removeCSS` are intentionally omitted. |
| `windows` | supported | supported | `tabs` may be needed to populate tab details. |
| `action` | supported | supported | MV3 `action`; MV2 `browserAction`/`pageAction`. `openPopup` is version- and gesture-gated. |
| `alarms` | supported | supported | `alarms` permission. |
| `commands` | supported | supported | `commands` manifest key. |
| `contextMenus` | supported | supported | `contextMenus` permission. `create()` is synchronous and returns the menu id. |
| `notifications` | supported | conditional | `notifications` permission. Firefox lacks `update()` and `onButtonClicked`; only basic notifications are portable. `getPermissionLevel()` and permission events are Chromium-oriented. |
| `management` | supported | partial | `management` permission for most methods; `getPermissionWarningsByManifest()` and `uninstallSelf()` need no permission. Chrome App methods are N/A in Firefox/Edge MV3. |
| `offscreen` | supported in Chrome 109+ MV3 | unavailable | `offscreen` permission. Document lifetime is service-worker bound. |
| `tabCapture` | supported | unavailable | `tabCapture` permission. `capture()` is foreground-only; `getCapturedTabs()` is Chrome 116+. |
| `bookmarks` | supported | supported | `bookmarks` permission. Node fields vary by browser; quota/root constants are Chromium-oriented. |
| `cookies` | supported | supported | `cookies` plus host permissions. Partitioned-cookie fields (`getPartitionKey`, `partitionKey`, `hasCrossSiteAncestor`) are Chromium-oriented. |
| `downloads` | supported | supported | `downloads` permission. `DownloadItem` is a structural subset; `onChanged` payload and `search()` semantics differ between Chrome and Firefox. |
| `scripting` | supported in MV3; unavailable in Chromium MV2 | supported in MV2 (102+) and MV3 | `scripting` plus host permissions or `activeTab`. No `tabs.executeScript` emulation. |
| `sessions` | supported | supported | `sessions` permission. Firefox recently closed entries may omit URL/title/favIconUrl. |
| `webNavigation` | supported | supported | `webNavigation` permission. `getAllFrames(details)`, `getFrame(details)`, and typed event filters/events. |
| `webRequest` | conditional in MV3; unavailable in Chromium MV2 | conditional | `webRequest` plus host permissions. `handlerBehaviorChanged`, typed events/filters, and `extraInfoSpec` forwarding; `filterResponseData`/`getSecurityInfo` remain omitted. Chromium MV3 is observational. |
| `i18n` | supported | supported | Uses `_locales`; no runtime permission. |
| `browsingData` | supported | supported | `browsingData` permission. Deprecated data types/methods remain typed for compatibility. |
| `history` | supported | supported | `history` permission. |
| `idle` | supported | supported | `idle` permission. |
| `omnibox` | supported | unavailable | Requires the `omnibox.keyword` manifest key, not an extra permission. |
| `search` | supported | unavailable | `search` permission; Chromium-only in practice. |
| `topSites` | supported | supported | `topSites` permission. |
| `identity` | supported | unavailable | `identity` permission (`identity.email` for `getProfileUserInfo`); Chrome-only OAuth2 flow. |
| `sidePanel` | supported in Chrome 114+ MV3 | unavailable | `sidePanel` permission. Firefox uses `sidebarAction`. |
| `tabGroups` | supported in Chrome 89+ | supported in Firefox 138+ | `tabGroups` permission (not shown in permission prompts). `TAB_GROUP_ID_NONE`, `get`, `move`, `query`, `update`, and group events; use `tabs.group`/`ungroup` to create/remove groups. |
| `declarativeNetRequest` | supported in Chrome 84+ | supported in Firefox 101+ | `declarativeNetRequest` or `declarativeNetRequestWithHostAccess` permission; `declarativeNetRequestFeedback` for `getMatchedRules`/`onRuleMatchedDebug`. Static rulesets use the `declarative_net_request` manifest key; Firefox adds `MAX_NUMBER_OF_DISABLED_STATIC_RULES` and `MAX_NUMBER_OF_DYNAMIC_AND_SESSION_RULES`. |
| `userScripts` | supported in Chrome 120+ MV3 | supported in Firefox MV3 | `userScripts` permission plus host permissions. Chrome requires enabling user scripts ("Allow User Scripts" in Chrome 138+, developer mode earlier); Firefox uses `worldId`/`includeGlobs` and returns `Promise<void>` from `register()`. |
| `dns` | Dev channel only | supported | `dns` permission. Chrome returns `{ address?, resultCode }` and takes only `hostname`; Firefox takes optional resolve flags and returns a `DNSRecord` with `addresses`, `canonicalName?`, and `isTRR?`. |
| `dom` | supported in Chrome 88+ | supported | No extra permission; `openOrClosedShadowRoot` only. |
| `extension` | supported | supported | No extra permission. Firefox adds `lastError`, `getExtensionTabs`, `getURL`, `sendRequest`, `onRequest`, and `onRequestExternal`; deprecated messaging is superseded by `runtime`. |
| `privacy` | supported | unavailable | `privacy` permission. Uses `types.ChromeSetting` for `network`, `services`, and `websites` settings; Firefox does not use these ChromeSetting objects. |
| `proxy` | supported | incompatible | `proxy` permission. Chromium uses `types.ChromeSetting<ProxyConfig>` and `onProxyError`; Firefox `proxy` uses `onRequest`/`onError` and `ProxyInfo`, so use native `browser.proxy` or `browserSettings.proxyConfig` on Firefox. |
| `publicSuffix` | supported in Chrome 153+ | supported | `publicSuffix` permission; synchronous `getDomain`, `getKnownSuffix`, and `isKnownSuffix`. |
| `events`, `extensionTypes`, `types` | type declarations | type declarations | Type-only shared foundations (`UrlFilter`, `Rule`, `Event`, `ChromeSetting`, `LevelOfControl`, injection/image/run-at types); no runtime namespace is created. |

## Manifest-version scope

- Chrome, Chromium, Edge, Opera, and Naver are current Chromium-family targets.
  Chrome and Chromium legacy MV2 are outside current support scope: stable
  releases no longer load general MV2 extensions. Edge legacy MV2 is still in
  a deprecation transition and is conditional. Firefox supports both MV2 and
  MV3. Opera and Naver Whale are MV3-only at the Addonova build level, with no
  package-defined runtime MV2 support.
- Chromium-family MV3 targets use `background.service_worker`; Firefox MV3 uses
  `background.scripts` event pages. MV2 Firefox uses `browser_action` or
  `page_action`.
- Host permissions move from `permissions` in MV2 to `host_permissions` /
  `optional_host_permissions` in MV3. `activeTab` grants temporary access from
  a user gesture.
- The library does not generate or modify manifests, and it does not inject
  manifest-declared content scripts.
- For a single-manifest build, define `__ADDONOVA_MANIFEST_VERSION__` as `2` or
  `3`. With `3`, action resolution uses only `action`; with `2`, it tries
  `browserAction`, then `action`, then `pageAction`. Without a define, the
  runtime `getManifest()` value selects the path.

## Explicit failure behavior

- Missing namespaces or methods throw `BrowserApiError` with
  `BROWSER_UNSUPPORTED_API`.
- Missing extension environments throw `BROWSER_UNSUPPORTED_ENVIRONMENT`.
- Native permission failures keep `BROWSER_PERMISSION_DENIED`.
- Other native failures are normalized to `BROWSER_API_FAILED`.
- No module requests permissions or grants capabilities automatically.
  `permissions.request()` asks the user and may return `false` or reject.
