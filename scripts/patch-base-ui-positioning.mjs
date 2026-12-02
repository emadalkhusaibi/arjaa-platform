import {readFileSync, writeFileSync} from 'node:fs';

// Temporary upstream fix: https://github.com/mui/base-ui/issues/5831
// A lazy flip changes `update` identity. Recreating autoUpdate in a ResizeObserver
// delivery causes the browser's undelivered-notifications error. Keep the observer
// subscription stable while calling the latest positioning callback.
const root = new URL('../node_modules/@base-ui/react/', import.meta.url);
const version = JSON.parse(readFileSync(new URL('package.json', root), 'utf8')).version;
if (version !== '1.7.0') {
  throw new Error(`Review the Base UI positioning patch before using version ${version}.`);
}

const marker = '// ARJAA: stable positioning subscription (base-ui#5831).';
for (const extension of ['js', 'mjs']) {
  const path = new URL(`internals/useAnchorPositioning.${extension}`, root);
  let source = readFileSync(path, 'utf8');
  if (source.includes(marker)) continue;
  const autoUpdate = extension === 'js' ? '(0, _floatingUiReact.autoUpdate)' : 'autoUpdate';
  const stableCallback = extension === 'js' ? '(0, _useStableCallback.useStableCallback)' : 'useStableCallback';
  const layoutEffect = extension === 'js' ? '(0, _useIsoLayoutEffect.useIsoLayoutEffect)' : 'useIsoLayoutEffect';
  const replacements = [
    [`    whileElementsMounted: keepMounted ? undefined : (...args) => ${autoUpdate}(...args, autoUpdateOptions),\n`, ''],
    ['  const {\n    sideX,', `  ${marker}
  const stablePositionUpdate = ${stableCallback}(update);
  ${layoutEffect}(() => {
    if (!keepMounted && elements.reference && elements.floating) {
      return ${autoUpdate}(elements.reference, elements.floating, stablePositionUpdate, autoUpdateOptions);
    }
    return undefined;
  }, [keepMounted, elements.reference, elements.floating, stablePositionUpdate, autoUpdateOptions]);
  const {
    sideX,`],
    [`${autoUpdate}(elements.reference, elements.floating, update, autoUpdateOptions)`, `${autoUpdate}(elements.reference, elements.floating, stablePositionUpdate, autoUpdateOptions)`],
    ['[keepMounted, mounted, elements, update, autoUpdateOptions]', '[keepMounted, mounted, elements.reference, elements.floating, stablePositionUpdate, autoUpdateOptions]'],
  ];
  for (const [before, after] of replacements) {
    if (source.split(before).length !== 2) throw new Error(`Base UI ${extension} patch no longer matches; review upstream changes.`);
    source = source.replace(before, after);
  }
  writeFileSync(path, source);
}
