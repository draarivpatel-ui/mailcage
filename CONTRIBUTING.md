# Contributing

## Requirements

- Node.js 18 or newer
- Zero runtime dependencies
- Zero development dependencies
- Deterministic offline behavior
- ESM source in `src/index.mjs` remains the single source of truth

## Verification

Run all checks before submitting a change.

```sh
npm test
node scripts/build-cjs.mjs --check
node scripts/cli-smoke.mjs
npm pack --dry-run
```

After editing `src/index.mjs`, regenerate the CommonJS build.

```sh
node scripts/build-cjs.mjs
```

## Rules for Security Changes

- Add a failing regression test before fixing a bypass.
- Keep parsing bounded and deterministic.
- Do not add DNS, network, shell, or clock dependence.
- Do not silently accept malformed input in a validator.
- Use stable `MAILCAGE_*` codes for new findings.
- Update `types/index.d.ts`, the README, and the CommonJS build with behavior changes.

## Style

Use plain JavaScript, strict validation, small helper functions, and no external packages. Keep line endings as LF. Do not use em dashes or en dashes in repository files.
