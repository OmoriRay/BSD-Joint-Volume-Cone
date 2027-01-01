import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('./verify_certificates.mjs', import.meta.url), 'utf8');
const start = source.indexOf('function branchCertificates()');
const end = source.indexOf('function round15Certificates()', start);
assert.ok(start >= 0 && end > start);
const original = source.slice(start, end);
function run(body) {
  runInNewContext(body + '\nbranchCertificates();', { assert, assertions: 0 });
}

run(original);
for (const [from, to] of [
  ['R-r+1', 'R-r'], ['upper <= lower', 'upper >= lower'],
  ['n*R+upper', 'n*R-upper'], ['r*delta/2', 'r*delta'],
  ['unit/2, b', 'unit/3, b'], ['pair + pair', 'pair'],
  [')))/4', ')))/2'], ['2*index**2', '2*index'],
]) {
  assert.equal(original.split(from).length, 2, from);
  assert.throws(() => run(original.replace(from, to)), { code: 'ERR_ASSERTION' }, from);
  console.log('Rejected', from, '->', to);
}
