# Destination menu resize observer fix

The installed Base UI 1.7.0 positioning hook restarts its observer subscription when a lazy flip changes the positioning callback's identity. This can recreate ResizeObserver during notification delivery and trigger the error overlay shown in the destination picker.

Upstream analysis and maintainer confirmation: https://github.com/mui/base-ui/issues/5831

`scripts/patch-base-ui-positioning.mjs` applies a narrowly scoped fix to both installed module formats: subscriptions depend on the reference/floating elements and invoke the current positioning function through Base UI's stable callback hook. Cleanup still disconnects on unmount. Resize, scroll and collision tracking remain enabled; no window errors are intercepted or suppressed.

The patch runs after installation and before dev/build, is idempotent, and rejects unexpected source/version changes. Base UI is pinned to 1.7.0 until the upstream release can replace this patch.

Validation: patch applied twice successfully, both patched files pass Node syntax checks, TypeScript passes, and the production build passes. Live post-fix interaction verification was interrupted by the in-app browser's URL policy blocking its connection-error page after the preview restart; that check remains outstanding. The development server was restarted on port 5173.
