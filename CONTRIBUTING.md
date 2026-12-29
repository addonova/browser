# Contributing

Thanks for improving `@addonova/browser`.

## Development setup

Requirements:

- Node.js `>=20`.
- npm.

```sh
npm install
npm run typecheck
npm run build
npm test
```

Guchho `1.0.9` installs a platform-native binary with a `postinstall` script.
The repository already sets the required `allowScripts` entry and `.npmrc`
`include=optional` setting.

## Guidelines

- Keep the package ESM-only and free of runtime dependencies.
- Do not add Node.js APIs to shipped code.
- Preserve the zero-side-effect import contract and tree-shakeable module
  boundaries.
- Keep synchronous browser methods synchronous.
- Prefer native `browser.*` Promises on Firefox; wrap callback APIs only when
  required.
- Do not emulate unsupported browser APIs or grant permissions silently.
- Add unit and type tests with every public API change.
- Update the compatibility matrix and permission mapping when browser behavior
  changes.

## API module structure

Each `src/api/<ns>/` folder follows the `src/api/storage/` layout:

- `index.ts` composes `create<Ns>Api(adapter)` from cohesive submodules, wires
  `with<Ns>NativeNamespace` when the namespace is permission-gated, and
  re-exports its public types. Keep it thin and side-effect free.
- Split implementation by responsibility: domain factories (like `storage/area.ts`
  and `storage/item.ts`), `methods.ts`, `events.ts`, `constants.ts`, and
  `helpers.ts`. Group by cohesion, not one file per method.
- Use the shared `composeApi`, `defineEventGetters`, and `defineConstantGetters`
  helpers in `src/api/helpers.ts` so getters stay lazy and type coverage is
  checked. Do not spread objects with getters.
- Only emit static `chrome.<ns>` / `browser.<ns>` literals through
  `src/api/native-namespaces.ts` for namespaces listed in
  `PERMISSION_DEFINITIONS`.

See [`docs/api-module-authoring.md`](./docs/api-module-authoring.md) for code
examples and helper usage details.

## Verification before a pull request

```sh
npm run typecheck
npm run build
npm test
```

Also run `npm pack --dry-run` when changing package metadata or exported files.

## Commit style

Use a concise, imperative commit message. Keep changes focused. Do not commit
generated output, local reference copies, or secrets.

## Publishing

Do not publish to npm or create a release without explicit maintainer
authorization.
