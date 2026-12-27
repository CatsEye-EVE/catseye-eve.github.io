'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const boot = require('node:fs').readFileSync(require.resolve('../d/boot.js'), 'utf8');

function fallback(hash) {
  const scripts = [], targets = [];
  vm.runInNewContext(boot, {
    document: { createElement: () => ({}), head: { appendChild: script => scripts.push(script) } },
    location: { hash, replace: url => targets.push(url) }
  });
  scripts.forEach(script => script.onerror());
  assert.equal(targets.length, 1);
  return targets[0];
}

test('a failed D-scan startup hands a six-character share code to the full app', () => {
  assert.equal(fallback('#A2xY9k'), '/CatsEye/#op=A2xY9k');
  assert.equal(fallback('#A2xY9k7'), '/CatsEye/');
});

test('a failed startup keeps the analysis tab and long analysis links', () => {
  assert.equal(fallback('#op=b12345abc'), '/CatsEye/#op=b12345abc');
  assert.equal(fallback('#opi'), '/CatsEye/#utab-opi');
  assert.equal(fallback('#b12345abc'), '/CatsEye/#ds=b12345abc');
  assert.equal(fallback('#lc=z12345abc'), '/CatsEye/#lc=z12345abc');
});
