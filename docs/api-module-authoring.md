# API Module Authoring

This guide documents the internal `src/api/<ns>/` module layout and the shared
helpers in `src/api/helpers.ts`. These helpers are internal implementation
details (not package-root exports); public behavior remains the `create<Ns>Api`
factories and namespace exports.

## Layout

Each namespace follows the `src/api/storage/` blueprint:

- `index.ts` is a thin, side-effect-free barrel. It composes sub-factories,
  wires `with<Ns>NativeNamespace` for permission-gated namespaces, and re-exports
  public types.
- Implementation is split by cohesion: domain files (`area.ts`, `item.ts`),
  `methods.ts`/`operations.ts`, `queries.ts`, `events.ts`, `constants.ts`,
  `helpers.ts`. Group by responsibility, not one file per method.
- All relative imports use `.ts` extensions and `import type` for types.
- No direct `chrome.*` / `browser.*` access outside
  `src/api/native-namespaces.ts` (allowlisted by audit).

Example barrel (`src/api/tabs/index.ts` pattern):

```ts
import type { BrowserAdapter } from '../../adapters/types.ts';
import type { TabsApi } from '../../types/tabs.ts';
import { composeApi } from '../helpers.ts';
import { withTabsNativeNamespace } from '../native-namespaces.ts';
import { createTabConstants } from './constants.ts';
import { createTabEvents } from './events.ts';
import { createTabOperations } from './operations.ts';
import { createTabQueries } from './queries.ts';

export function createTabsApi(adapter: BrowserAdapter): TabsApi {
  const nativeAdapter = withTabsNativeNamespace(adapter);

  return composeApi(
    createTabOperations(nativeAdapter),
    createTabQueries(nativeAdapter),
    createTabEvents(nativeAdapter),
    createTabConstants(nativeAdapter),
  );
}

export type { TabsApi /* ... */ } from '../../types/tabs.ts';
```

## `composeApi(...parts)`

`composeApi` merges objects by copying property descriptors. This preserves
getters (lazy evaluation) and enumerability/configurability. Do not spread
objects that contain getters.

```ts
import { composeApi } from '../helpers.ts';

// Bad: spread evaluates getters eagerly.
return { ...createTabEvents(adapter), ...createTabConstants(adapter) };

// Good: descriptors are preserved; getters stay lazy.
return composeApi(createTabEvents(adapter), createTabConstants(adapter));
```

When the same property exists in multiple parts, the later part wins (same as
object spread), but via descriptor copy.

## `defineEventGetters(adapter, pathOrResolver, names)`

Creates an object whose named properties are lazy event getters. Each getter
calls `requireEvent(adapter, path)` on access, so missing/unsupported events are
handled consistently (unavailable event stub / typed error behavior).

- `path` can be a static tuple (`['tabs']`) for `namespace.eventName`.
- `path` can be a resolver `(name) => ApiPath` for dynamic paths (for example
  action `browserAction`/`action`/`pageAction` resolution).

```ts
import type { BrowserAdapter } from '../../adapters/types.ts';
import type { TabsApi } from '../../types/tabs.ts';
import { defineEventGetters } from '../helpers.ts';

export type TabEvents = Pick<TabsApi, 'onCreated' | 'onUpdated' | 'onRemoved'>;

export function createTabEvents(adapter: BrowserAdapter): TabEvents {
  return defineEventGetters<TabsApi, keyof TabEvents>(adapter, ['tabs'], [
    'onCreated',
    'onUpdated',
    'onRemoved',
  ]);
}
```

Dynamic path example:

```ts
const events = defineEventGetters<MyApi, 'onClicked'>(adapter, (name) => {
  return ['action', resolveActionArea(adapter) ?? 'action', name];
}, ['onClicked']);
```

## `defineConstantGetters(adapter, path, specs)`

Creates lazy constant getters. Each getter reads
`readNamespaceConstant(adapter, [...path, name])` and falls back to the value in
`specs` when the native value is `undefined`.

```ts
import { defineConstantGetters } from '../helpers.ts';

return defineConstantGetters(adapter, ['tabGroups'], {
  TAB_GROUP_ID_NONE: -1,
  COLOR_GREY: 'grey',
});
```

For mixed cases (some constants have fallbacks, others should remain `undefined`
when absent), compose a constant-getter object with manual getters:

```ts
import {
  composeApi,
  defineConstantGetters,
  readNamespaceConstant,
} from '../helpers.ts';

return composeApi(
  defineConstantGetters(adapter, ['declarativeNetRequest'], {
    DYNAMIC_RULESET_ID: '_dynamic' as const,
    MAX_NUMBER_OF_DYNAMIC_RULES: 30000,
  }),
  {
    get MAX_NUMBER_OF_DISABLED_STATIC_RULES() {
      return readNamespaceConstant<number>(adapter, [
        'declarativeNetRequest',
        'MAX_NUMBER_OF_DISABLED_STATIC_RULES',
      ]);
    },
  },
);
```

## Method helpers and optional arguments

Use `callAsync` for Promise/callback-normalized methods and `callSync` for
synchronous native methods. Keep synchronous APIs synchronous.

Preserve optional-argument semantics verbatim. Do not forward `undefined` as a
placeholder argument unless the native API expects it; omitted arguments must
stay omitted.

```ts
import { callAsync, callSync } from '../helpers.ts';
import type { Port } from '../../types/runtime.ts';
import type { Tab, TabReloadProperties } from '../../types/tabs.ts';

reload(tabId?: number, reloadProperties?: TabReloadProperties): Promise<void> {
  if (reloadProperties === undefined) {
    return tabId === undefined
      ? callAsync<void>(adapter, ['tabs', 'reload'])
      : callAsync<void>(adapter, ['tabs', 'reload'], tabId);
  }

  return callAsync<void>(adapter, ['tabs', 'reload'], tabId, reloadProperties);
}

connect(tabId: number, connectInfo?: { name?: string }): Port {
  return connectInfo === undefined
    ? callSync<Port>(adapter, ['tabs', 'connect'], tabId)
    : callSync<Port>(adapter, ['tabs', 'connect'], tabId, connectInfo);
}
```

Also useful:

- `requireEvent` / `tryGetEvent` for event access.
- `isCapabilityAvailable` / `requireCapability` for feature checks.
- `readNamespaceConstant` for one-off constant reads.

## Native namespace wiring

Permission-gated namespaces must use the matching
`with<Ns>NativeNamespace(adapter)` wrapper from `src/api/native-namespaces.ts`.
Wire it in `index.ts` (and in any standalone exported sub-factory that can be
used directly).

```ts
import { withAlarmsNativeNamespace } from '../native-namespaces.ts';

export function createAlarmsApi(adapter: BrowserAdapter): AlarmsApi {
  const nativeAdapter = withAlarmsNativeNamespace(adapter);
  return composeApi(
    createAlarmsMethods(nativeAdapter),
    createAlarmsEvents(nativeAdapter),
  );
}
```

Rules:

- Only add wrappers for namespaces present in `PERMISSION_DEFINITIONS`
  (`src/audit/permissions.ts`). Unreferenced static literals can harm store
  review.
- `action` is special (MV2/MV3 `browserAction`/`action`/`pageAction`).
- Keep static `chrome.<ns>` / `browser.<ns>` literals inside
  `src/api/native-namespaces.ts`.

## Checklist

- Add/update cohesive submodules and keep `index.ts` thin.
- Preserve public factory names/signatures and type re-exports.
- Preserve optional-arg and sync/async behavior.
- Keep getters lazy (use `composeApi` / `define*Getters`).
- Add/update unit tests for new helper behavior or regressions.
- Run:

```sh
npm run typecheck
npm run build
npm test
npm run audit
npm pack --dry-run
```

## Anti-patterns

- Spreading objects that contain getters.
- Forwarding `undefined` optional args to native callback APIs.
- Accessing `chrome.*` / `browser.*` outside `src/api/native-namespaces.ts`.
- Adding native-namespace wrappers for namespaces not in permission definitions.
- Adding top-level side effects or non-`.ts` internal relative imports.
