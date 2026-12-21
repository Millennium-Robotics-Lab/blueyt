import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { controlIconCSS } from './control-icons.mjs';

const root = new URL('../', import.meta.url);
const source = readFileSync(new URL('theme.source.css', root), 'utf8');
const release = process.argv.includes('--release');
const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'));
const version = pkg.version;
const outputRoot = release ? new URL(`release/blueyt-${version}-review/`, root) : root;
mkdirSync(outputRoot, { recursive: true });

const sourceVersion = source.match(/^@version\s+(\S+)/m)?.[1];
if (!sourceVersion || sourceVersion !== version) {
  throw Error(`Version mismatch: theme.source.css=${sourceVersion} package.json=${version}`);
}

for (const name of ['like.css', 'save-playlist.css', 'comment-send.css']) {
  if (!existsSync(new URL('animations/' + name, root))) {
    throw Error('Missing animation module: ' + name);
  }
}

const requiredTokens = [
  'WORDMARK_DATA_URI',
  'HEADING_FONT',
  'PALETTE_PROPERTIES',
  'CONFIG_CSS',
  'FACETS_LIGHT_DATA_URI',
  'FACETS_DARK_DATA_URI',
  'LIKE_HEART_DATA_URI',
  'LIKE_SPARKLES_DATA_URI',
  'CONTROL_ICON_CSS',
  'LIVE_CHAT_CSS',
  'ACTION_ANIMATIONS',
];
for (const token of requiredTokens) {
  if (source.split('__' + token + '__').length !== 2) {
    throw Error('Expected exactly one placeholder: ' + token);
  }
}

const actionsDir = new URL('animations/', root);
const actionAnimations = readdirSync(actionsDir)
  .filter(name => name.endsWith('.css'))
  .sort()
  .map(name => readFileSync(new URL(name, actionsDir), 'utf8'))
  .join('\n\n');

const svgData = name =>
  `data:image/svg+xml,${encodeURIComponent(readFileSync(new URL(`assets/${name}.svg`, root), 'utf8').trim())}`;

const config = [...source.matchAll(/^@var\s+\w+\s+([\w-]+)/gm)]
  .map(([, name]) => {
    if (['ba-dark-accent', 'ba-dark-paper', 'ba-dark-ink'].includes(name)) return '';
    if (['ba-accent', 'ba-paper', 'ba-ink'].includes(name)) {
      return `--${name}: light-dark(/*[[${name}]]*/, /*[[${name.replace('ba-', 'ba-dark-')}]]*/);`;
    }
    return `--${name}: /*[[${name}]]*/;`;
  })
  .filter(Boolean)
  .join('\n    ');

const colorProps = [
  'ba-accent', 'ba-paper', 'ba-ink', 'ba-on-accent', 'ba-cta-ink',
  'ba-gold', 'ba-navy-tab', 'ba-navy-tab-ink',
  'ba-page', 'ba-page-mid', 'ba-page-deep',
  'ba-surface', 'ba-surface-alt', 'ba-surface-hover',
  'ba-muted', 'ba-faint', 'ba-line', 'ba-line-strong',
  'ba-accent-soft', 'ba-accent-hover',
  'ba-success-surface', 'ba-success-ink',
  'ba-warning-surface', 'ba-warning-ink',
  'ba-danger-surface', 'ba-danger-ink',
  'ba-momo-header', 'ba-momo-header-deep', 'ba-momo-line',
  'ba-progress-start', 'ba-progress-end',
];
const paletteProperties = colorProps
  .map(name => `@property --${name} { syntax: "<color>"; inherits: true; initial-value: #263e57; }`)
  .join('\n  ');

const liveChatCss = readFileSync(new URL('scripts/live-chat.css', root), 'utf8');

const fontDir = new URL('assets/fonts/', root);
const fontLicense = readFileSync(new URL('LICENSE', fontDir), 'utf8');
const fontFaces = readFileSync(new URL('index.css', fontDir), 'utf8')
  .replace(/url\(\.\/([\w-]+\.woff2)\)/g, (_, file) => {
    const data = readFileSync(new URL(file, fontDir)).toString('base64');
    return `url("data:font/woff2;base64,${data}")`;
  });

let css = source
  .replace('__WORDMARK_DATA_URI__', 'data:image/png;base64,' + readFileSync(new URL('assets/wordmark.png', root)).toString('base64'))
  .replace('__HEADING_FONT__', `/* ${fontLicense} */\n${fontFaces}`)
  .replace('__PALETTE_PROPERTIES__', paletteProperties)
  .replace('__CONFIG_CSS__', config)
  .replace('__FACETS_LIGHT_DATA_URI__', svgData('facets-light'))
  .replace('__FACETS_DARK_DATA_URI__', svgData('facets-dark'))
  .replace('__LIKE_HEART_DATA_URI__', svgData('like-heart'))
  .replace('__LIKE_SPARKLES_DATA_URI__', svgData('like-sparkles'))
  .replace('__CONTROL_ICON_CSS__', controlIconCSS(root))
  .replace('__LIVE_CHAT_CSS__', liveChatCss)
  .replace('__ACTION_ANIMATIONS__', actionAnimations);

if (/__[A-Z][A-Z_]+__/.test(css)) {
  throw Error('Unresolved build placeholder in generated CSS');
}

writeFileSync(new URL('blue-archive-youtube.user.css', outputRoot), css);

// Build optional Blue Archive UI SFX companion userscript from ba-mirror clips.
const sfxDir = new URL('assets/sfx/', root);
const sfxClips = {};
for (const name of ['touch', 'back', 'heart', 'confirm', 'momotalk']) {
  const file = new URL(`${name}.mp3`, sfxDir);
  if (!existsSync(file)) throw Error(`Missing SFX asset: ${name}.mp3`);
  sfxClips[name] = readFileSync(file).toString('base64');
}
const sfxScript = readFileSync(new URL('scripts/sfx.user.template.js', root), 'utf8')
  .replace('__SFX_DATA_JSON__', JSON.stringify(sfxClips));
writeFileSync(new URL('blueyt-sfx.user.js', outputRoot), sfxScript);

console.log(`Built blue-archive-youtube.user.css (${Buffer.byteLength(css)} bytes) and blueyt-sfx.user.js (${Buffer.byteLength(sfxScript)} bytes)`);
