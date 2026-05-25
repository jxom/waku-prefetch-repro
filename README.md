# Waku Router Prefetch Repro

This repository is a minimal reproduction for a Waku router prefetch bug in
`waku@1.0.0-beta.0`.

Waku generates `globalThis.__WAKU_ROUTER_PREFETCH__` with a global `ids` array
and a `path2idxs` lookup table. The current implementation calculates each route
index against the route-local module ID array, then reads those indexes from the
global `ids` array at runtime.

## Reproduction

```sh
pnpm install
pnpm repro
```

`pnpm repro` builds the app and parses the generated prefetch table in
`dist/public`. It exits with a non-zero status when a route-specific client
chunk is present in the global module ID list but missing from the route's
prefetched module IDs.

## Expected

Prefetching `/c` should include the `route-c-only` client chunk.

## Actual

The generated `/c` `path2idxs` entry uses route-local indexes. When those
indexes are applied to the global `ids` array, Waku prefetches the wrong chunks
and misses the `route-c-only` client chunk.
