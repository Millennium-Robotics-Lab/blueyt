const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const version = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version;
const dir = path.join(root, `release/blueyt-${version}-review`);
const archive = path.join(root, `release/blueyt-${version}-review.tar.gz`);

assert(fs.existsSync(dir), 'Release directory exists');
assert(fs.existsSync(archive), 'Release archive exists');

const sums = fs.readFileSync(path.join(dir, 'SHA256SUMS'), 'utf8').trim().split('\n');
assert.equal(sums.length, 5, 'Expected 5 release files in SHA256SUMS');
for (const line of sums) {
  const [hash, name] = line.split(/\s+/);
  const actual = createHash('sha256').update(fs.readFileSync(path.join(dir, name))).digest('hex');
  assert.equal(actual, hash, `Checksum verified for ${name}`);
}

const archiveHashLine = fs.readFileSync(archive + '.sha256', 'utf8').trim().split(/\s+/)[0];
const actualArchiveHash = createHash('sha256').update(fs.readFileSync(archive)).digest('hex');
assert.equal(actualArchiveHash, archiveHashLine, 'Archive SHA-256 matches');

console.log(`PASS: build-release (blueyt-${version}-review package & SHA-256 checksums verified)`);
