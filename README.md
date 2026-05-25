# Waku Router Prefetch Repro

This repository is a minimal reproduction for a Waku router prefetch bug in
`waku@1.0.0-beta.0`.

## Reproduction

```sh
pnpm install
pnpm build
pnpm start
```

Then open the local URL in a browser.

1. Open DevTools and enable the Network panel.
2. Load `/`.
3. Wait for the visible links to prefetch.
4. Click Route A and watch for the `/assets/a-*.js` request.

## Expected

The `/assets/a-*.js` route-specific client chunk should already be loaded by the
link prefetch before the click.

## Actual

The `/assets/a-*.js` route-specific client chunk is not loaded by the link prefetch.
It loads later, after clicking Route A.
