# Router prefetch generates route-local indexes for global module ID list

## Summary

`waku@1.0.0-beta.0` can generate an incorrect router prefetch table. The
generated `globalThis.__WAKU_ROUTER_PREFETCH__` has a global `ids` array, but
the per-route `path2idxs` values are calculated with `ids.indexOf(id)` where
`ids` is the route-local module ID array from the `Object.entries` callback.

At runtime those route-local indexes are used to index into the global `ids`
array, so later routes can prefetch the wrong chunks and miss their own
route-specific chunks.

## Reproduction

```sh
git clone <repo-url>
cd waku-prefetch-repro
pnpm install
pnpm repro
```

## Actual

`pnpm repro` exits non-zero and reports that `/c` does not prefetch the
`route-c-only` chunk even though that chunk exists in the global module ID list.
The `/c` route indexes resolve to earlier global IDs instead.

## Expected

`globalThis.__WAKU_ROUTER_PREFETCH__('/c', callback)` should call back every
module ID needed by `/c`, including the `route-c-only` client chunk.

## Suspected fix

The generated indexes should be computed against the global module ID list:

```diff
- Object.entries(path2moduleIds).forEach(([path, ids])=>{
-     path2idxs[path] = ids.map((id)=>ids.indexOf(id));
+ Object.entries(path2moduleIds).forEach(([path, pathIds])=>{
+     path2idxs[path] = pathIds.map((id)=>ids.indexOf(id));
  });
```
