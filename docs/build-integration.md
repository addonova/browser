# Build Integration and Tree Shaking

`@addonova/browser` has two independent selection mechanisms:

1. **Runtime resolution (default).** Import `@addonova/browser` and the package
   detects the extension environment on first use.
2. **Build-time selection (optional).** Alias the package root to a
   browser-specific subpath so only that adapter is reachable by the bundler.
   API-level tree shaking then removes unused API modules.

Neither mechanism requires Addonova Build, and the package has no runtime
dependencies.

## Entry surfaces

| Import | Behavior |
| --- | --- |
| `@addonova/browser` | Runtime adapter resolution for Chrome, Chromium, Edge, Firefox, Opera, and Naver. |
| `@addonova/browser/chrome` | Fixed Chrome target; shares the Chromium adapter implementation. |
| `@addonova/browser/chromium` | Fixed Chromium target. |
| `@addonova/browser/edge` | Fixed Edge target; shares the Chromium adapter implementation. |
| `@addonova/browser/firefox` | Fixed Firefox target. |
| `@addonova/browser/opera` | Fixed Opera target; full Chromium-family entry. |
| `@addonova/browser/naver` | Fixed Naver Whale target; full Chromium-family entry. |

Every listed entry exposes the same public API: the `browser` object, every
named namespace, `browserInfo`, `getBrowserInfo`, `supports`, `getAvailability`,
`isBrowserSupported`, shared error/Promise/event helpers, and public types.

The six public fixed entries are the public targets, in the order shown above.
Opera and Naver are full fixed entries using the Chromium adapter and are
MV3-only at the Addonova build level. The subpaths are intended for build tools;
application code should normally continue to import from `@addonova/browser`.
Addonova maps each bundle target to its matching fixed subpath for both Chrome
MV2 and MV3. No internal build-only subpath exists.

## Alias contract

Map the **package root** to the chosen subpath:

```text
@addonova/browser  ->  @addonova/browser/chrome
```

Do not also import browser subpaths directly when the root is aliased.

### Guchho (verified)

```js
import { build } from 'guchho';

await build({
  entrypoints: ['src/background.ts'],
  outdir: 'dist',
  format: 'esm',
  platform: 'browser',
  bundle: true,
  splitting: false,
  treeShaking: true,
  metafile: true,
  alias: {
    '@addonova/browser': '@addonova/browser/chrome',
  },
});
```

Guchho emits one format per build. If the alias value is not resolved by your
project layout, pass the resolved path to
`node_modules/@addonova/browser/dist/entries/chrome.js` instead. Call
`stop()` before deleting output files on Windows.

### esbuild

```js
await esbuild.build({
  entryPoints: ['src/background.ts'],
  bundle: true,
  format: 'esm',
  platform: 'browser',
  alias: {
    '@addonova/browser': '@addonova/browser/chrome',
  },
  metafile: true,
});
```

### Rollup

```js
import alias from '@rollup/plugin-alias';

export default {
  plugins: [
    alias({
      entries: [
        {
          find: '@addonova/browser',
          replacement: '@addonova/browser/chrome',
        },
      ],
    }),
  ],
};
```

### Vite

```js
export default {
  resolve: {
    alias: {
      '@addonova/browser': '@addonova/browser/chrome',
    },
  },
};
```

## Compile-time definitions

Two optional global definitions are supported.

### Browser target

The optional definition `__ADDONOVA_BROWSER__` accepts the string expressions
`'chrome'`, `'chromium'`, `'edge'`, `'firefox'`, `'opera'`, `'naver'`, or
`'auto'`:

```js
define: {
  __ADDONOVA_BROWSER__: '"chrome"',
}
```

It makes `browserInfo`, `getBrowserInfo`, `supports`, and the runtime adapter
resolver prefer the named target. Invalid, missing, or unreadable values fall
back to `auto`.

The definition does **not** replace the alias for code elimination. Use it to
make target-dependent runtime behavior deterministic; use the subpath alias to
exclude other adapter implementations from the bundle.

### Manifest version

The optional numeric definition `__ADDONOVA_MANIFEST_VERSION__` accepts `2` or
`3`. In a bundler define map, pass the number as a string so the replacement is
a numeric literal:

```js
define: {
  __ADDONOVA_MANIFEST_VERSION__: '3',
}
```

It selects the action resolution path: `3` keeps only `action`, while `2` keeps
the `browserAction`, `action`, and `pageAction` lookup. Other defined values use
the MV3 path. Without the definition, the package reads `manifest_version` from
the runtime `getManifest()`. Because the value is known at build time, the
unused branch is tree-shaken; fixed MV3 targets such as Opera and Naver should
set it to `3`.

## What is preserved and removed

Internal `src/api/<namespace>/` modules are split into cohesive submodules for
maintainability; package entry exports and the public ESM surface remain the
same. See [`api-module-authoring.md`](./api-module-authoring.md) for the
internal authoring pattern and helper examples.

- `index.ts` in each `src/api/<ns>/` is a thin factory barrel: composes
  `create<Ns>Api(adapter)`, wires `with<Ns>NativeNamespace` for
  permission-gated namespaces, and re-exports public types.
- Implementation lives in cohesive submodules (for example `methods.ts`,
  `events.ts`, `constants.ts`, domain files like `storage/area.ts` and
  `storage/item.ts`), not one file per method.
- Shared internal helpers (`composeApi`, `defineEventGetters`,
  `defineConstantGetters`) preserve lazy getter semantics and avoid
  getter-eager object spreads; API modules remain side-effect free.
- Static `chrome.<ns>` / `browser.<ns>` literals remain limited to
  `src/api/native-namespaces.ts` for namespaces listed in
  `PERMISSION_DEFINITIONS`, so audit/tree-shaking behavior is unchanged.

Verified against generated Guchho bundles in `tests/build/tree-shaking.test.ts`:

- Chrome keeps `chrome` + shared `chromium`, removes Firefox and Edge.
- Chromium keeps shared `chromium`, removes Chrome-specific, Edge-specific,
  and Firefox code.
- Edge keeps `edge` + shared `chromium`, removes Chrome and Firefox.
- Firefox keeps only `firefox`, removes Chrome, Chromium, and Edge.
- Opera and Naver keep shared `chromium`, remove `chrome`, `edge`, and
  `firefox`, and do not retain runtime target resolution.
- Defining `__ADDONOVA_MANIFEST_VERSION__` as `3` drops `browserAction` and
  `pageAction` from the action bundle; `2` retains the MV2 lookup path.
- Importing only `tabs` removes storage, bookmarks, downloads, notifications,
  and cookies.
- Importing `tabs` and `storage` keeps both and still removes unused modules.
- Importing the `browser` object and indexing it dynamically keeps every API.
- Event listener registration survives bundling.
- Minified output preserves the selected implementation.
- The runtime fallback keeps all adapters and still executes.

## Addonova handoff

Addonova should implement build-time selection purely as bundler configuration:

- Map `--browser chrome|chromium|edge|firefox|opera|naver` to the matching
  subpath alias.
- Set `__ADDONOVA_BROWSER__` to the same target when a definition is useful.
- Set `__ADDONOVA_MANIFEST_VERSION__` to the bundle's manifest version when
  known; MV3 targets should use `3`.
- Use the full `@addonova/browser/opera` and `@addonova/browser/naver` entries
  for their MV3-only build targets.
- Keep `@addonova/browser` external when the host extension build intentionally
  resolves the package at runtime; aliasing and externalization are mutually
  exclusive.
- Do not add source-level imports of browser subpaths to application code.
- No changes are required in `@addonova/browser` for the current Addonova
  externalization behavior.
