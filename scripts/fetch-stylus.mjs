import { mkdtempSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

// Official Stylus MV3 release asset digest from GitHub. Update version and hash together.
const version = '2.4.18';
const sha256 = '1700f5f816e30193aca2382ad6dcdc35bbf9a56bc83d526086f41b5323b6e0ae';
const url = `https://github.com/openstyles/stylus/releases/download/v${version}/stylus-chrome-mv3-v${version}-id.zip`;
const temp = mkdtempSync(path.join(tmpdir(), 'blueyt-stylus-download-'));
const output = fileURLToPath(new URL(`../.cache/stylus-${version}/`, import.meta.url));

try {
  const archive = path.join(temp, 'stylus.zip');
  execFileSync('curl', ['-fsSL', '--retry', '3', '--retry-all-errors', '--max-time', '120', url, '-o', archive], { stdio: 'inherit' });
  if (createHash('sha256').update(readFileSync(archive)).digest('hex') !== sha256) {
    throw Error('Stylus release checksum mismatch');
  }
  rmSync(output, { recursive: true, force: true });
  mkdirSync(output, { recursive: true });
  execFileSync('unzip', ['-q', archive, '-d', output]);
  if (JSON.parse(readFileSync(path.join(output, 'manifest.json'), 'utf8')).version !== version) {
    throw Error('Stylus version mismatch');
  }
  console.log(`Verified Stylus ${version}: ${output}`);
} finally {
  rmSync(temp, { recursive: true, force: true });
}
