import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const version = JSON.parse(readFileSync(new URL('package.json', root), 'utf8')).version;
const output = new URL(`release/blueyt-${version}-review/`, root);
mkdirSync(output, { recursive: true });

const result = spawnSync(process.execPath, [fileURLToPath(new URL('scripts/build.mjs', root)), '--release'], {
  cwd: fileURLToPath(root),
  stdio: 'inherit',
});
if (result.status !== 0) throw Error('Release build failed');

const files = [
  'blue-archive-youtube.user.css',
  'blueyt-sfx.user.js',
  'README.md',
  'ASSET-RIGHTS.md',
  'LICENSE-STATUS.md',
];
for (const name of files.filter(n => n !== 'blue-archive-youtube.user.css' && n !== 'blueyt-sfx.user.js')) {
  copyFileSync(new URL(name, root), new URL(name, output));
}

const allowed = new Set([...files, 'SHA256SUMS']);
for (const name of readdirSync(output)) {
  if (!allowed.has(name)) throw Error('Unexpected release file: ' + name);
}

const manifest = files
  .sort()
  .map(name => `${createHash('sha256').update(readFileSync(new URL(name, output))).digest('hex')}  ${name}`)
  .join('\n') + '\n';
writeFileSync(new URL('SHA256SUMS', output), manifest);

const archiveName = `blueyt-${version}-review.tar.gz`;
const packed = spawnSync('tar', [
  '--sort=name', '--mtime=@0', '--owner=0', '--group=0', '--numeric-owner',
  '-czf', fileURLToPath(new URL('release/' + archiveName, root)),
  '-C', fileURLToPath(new URL('release/', root)),
  `blueyt-${version}-review`,
], { stdio: 'inherit' });
if (packed.status !== 0) throw Error('Archive failed');

writeFileSync(
  new URL('release/' + archiveName + '.sha256', root),
  `${createHash('sha256').update(readFileSync(new URL('release/' + archiveName, root))).digest('hex')}  ${archiveName}\n`,
);
console.log(`Prepared ${fileURLToPath(output)} and release/${archiveName}`);
