// Checks the license of every installed package in package-lock.json.
// Flags licenses that could force you to share your own code (copyleft).
// Usage: node scripts/ownership/license-audit.js

const fs = require('fs');
const path = require('path');

const PERMISSIVE = new Set([
  'MIT', 'ISC', 'BSD-2-Clause', 'BSD-3-Clause', '0BSD', 'Apache-2.0',
  'CC0-1.0', 'Unlicense', 'BlueOak-1.0.0', 'Python-2.0', 'CC-BY-4.0',
]);
const WEAK_COPYLEFT = new Set([
  'LGPL-2.0', 'LGPL-2.1', 'LGPL-3.0', 'MPL-2.0', 'EPL-1.0', 'EPL-2.0', 'CDDL-1.0',
]);
const STRONG_COPYLEFT = /^(A?GPL|SSPL|EUPL)/;

const LEVEL = { ok: 0, review: 1, flag: 2 };
const LABEL = ['OK (permissive)', 'REVIEW (weak copyleft or unclear)', 'FLAG (strong copyleft)'];

// Classify one SPDX license name (no AND/OR inside).
function classifyOne(name) {
  const id = String(name || '').trim().replace(/[()]/g, '');
  if (!id) return LEVEL.review;
  if (PERMISSIVE.has(id)) return LEVEL.ok;
  if (WEAK_COPYLEFT.has(id)) return LEVEL.review;
  if (STRONG_COPYLEFT.test(id)) return LEVEL.flag;
  return LEVEL.review; // unknown name: a human should read it
}

// "A OR B": you may pick either, so take the safest. "A AND B": both apply, take the riskiest.
function classifyLicense(expr) {
  const text = String(expr || '').trim();
  if (!text) return LEVEL.review;
  if (/\sOR\s/.test(text)) {
    return Math.min(...text.split(/\sOR\s/).map(classifyLicense));
  }
  if (/\sAND\s/.test(text)) {
    return Math.max(...text.split(/\sAND\s/).map(classifyLicense));
  }
  return classifyOne(text);
}

// Takes a parsed package-lock.json and returns one row per installed package.
function auditLockfile(lock) {
  return Object.entries(lock.packages || {})
    .filter(([key]) => key !== '') // skip the root project itself
    .map(([key, info]) => {
      const license = info.license || '';
      const name = key.replace(/^.*node_modules\//, '');
      return { name, version: info.version || '', license: license || '(none)', level: classifyLicense(license) };
    })
    .sort((a, b) => b.level - a.level || a.name.localeCompare(b.name));
}

function toMarkdown(rows) {
  const flagged = rows.filter((r) => r.level > LEVEL.ok);
  const lines = [
    '# License audit',
    '',
    `Packages checked: ${rows.length}. Need a look: ${flagged.length}.`,
    '',
    '| Package | Version | License | Result |',
    '| --- | --- | --- | --- |',
    ...rows.map((r) => `| ${r.name} | ${r.version} | ${r.license} | ${LABEL[r.level]} |`),
    '',
  ];
  return lines.join('\n');
}

function main() {
  const lockPath = path.join(__dirname, '..', '..', 'package-lock.json');
  const rows = auditLockfile(JSON.parse(fs.readFileSync(lockPath, 'utf8')));
  process.stdout.write(toMarkdown(rows));
}

if (require.main === module) main();

module.exports = { classifyLicense, auditLockfile, toMarkdown, LEVEL };
