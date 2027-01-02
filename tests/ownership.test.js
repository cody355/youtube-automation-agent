const { test } = require('node:test');
const assert = require('node:assert');
const { classifyLicense, auditLockfile, LEVEL } = require('../scripts/ownership/license-audit.js');

test('permissive licenses are OK', () => {
  assert.strictEqual(classifyLicense('MIT'), LEVEL.ok);
  assert.strictEqual(classifyLicense('Apache-2.0'), LEVEL.ok);
});

test('strong copyleft is flagged', () => {
  assert.strictEqual(classifyLicense('GPL-3.0'), LEVEL.flag);
  assert.strictEqual(classifyLicense('AGPL-3.0-only'), LEVEL.flag);
});

test('weak copyleft, unknown and missing licenses need review', () => {
  assert.strictEqual(classifyLicense('LGPL-2.1'), LEVEL.review);
  assert.strictEqual(classifyLicense('Some-Custom-License'), LEVEL.review);
  assert.strictEqual(classifyLicense(''), LEVEL.review);
});

test('OR takes the safest option, AND takes the riskiest', () => {
  assert.strictEqual(classifyLicense('(MIT OR GPL-3.0)'), LEVEL.ok);
  assert.strictEqual(classifyLicense('(MIT AND GPL-3.0)'), LEVEL.flag);
});

test('auditLockfile skips the root entry and reads each package license', () => {
  const rows = auditLockfile({
    packages: {
      '': { license: 'MIT' },
      'node_modules/a': { version: '1.0.0', license: 'GPL-3.0' },
      'node_modules/b/node_modules/c': { version: '2.0.0' },
    },
  });
  assert.strictEqual(rows.length, 2);
  assert.strictEqual(rows[0].name, 'a');
  assert.strictEqual(rows[0].level, LEVEL.flag);
  assert.strictEqual(rows[1].name, 'c');
  assert.strictEqual(rows[1].license, '(none)');
});
