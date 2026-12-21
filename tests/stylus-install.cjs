const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const assert = require('node:assert/strict');

let chromium;
try {
  chromium = require('playwright').chromium;
} catch {
  chromium = require(path.resolve(__dirname, '../../bluex/node_modules/playwright')).chromium;
}

const root = path.resolve(__dirname, '..');
const candidates = [
  process.env.BLUEYT_STYLUS_PATH,
  path.join(root, '.cache/stylus-2.4.18'),
  path.resolve(root, '../bluex/.cache/stylus-2.4.18'),
].filter(Boolean);
const extension = candidates.find(dir => fs.existsSync(path.join(dir, 'manifest.json')));
assert(extension, 'Stylus 2.4.18 not found. Run `node scripts/fetch-stylus.mjs` or set BLUEYT_STYLUS_PATH.');
assert.equal(JSON.parse(fs.readFileSync(path.join(extension, 'manifest.json'), 'utf8')).version, '2.4.18');

const version = require('../package.json').version;
const packaged = path.join(root, `release/blueyt-${version}-review/blue-archive-youtube.user.css`);
const sourcePath = fs.existsSync(packaged) ? packaged : path.join(root, 'blue-archive-youtube.user.css');
const source = fs.readFileSync(sourcePath, 'utf8');

(async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'blueyt-stylus-profile-'));
  let context;
  try {
    // Extension side-loading requires bundled Chromium channel, not system Chrome.
    context = await chromium.launchPersistentContext(profile, {
      channel: 'chromium',
      headless: true,
      args: [
        '--no-sandbox',
        `--disable-extensions-except=${extension}`,
        `--load-extension=${extension}`,
      ],
    });

    await context.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.href === 'https://blueyt-fixture.test/blue-archive-youtube.user.css') {
        return route.fulfill({ contentType: 'text/css', body: source });
      }
      if (url.href === 'https://www.youtube.com/blueyt-ci-fixture') {
        return route.fulfill({
          contentType: 'text/html',
          body: `<!doctype html><html><body><ytd-app>
            <div id="frosted-glass" class="with-chipbar style-scope ytd-app"></div>
            <ytd-browse>
              <yt-page-header-renderer><h1><span class="yt-core-attributed-string" style="font-family:serif">Watch history</span></h1></yt-page-header-renderer>
              <ytd-shelf-renderer><h2><yt-formatted-string id="title">Yesterday</yt-formatted-string></h2></ytd-shelf-renderer>
              <ytd-playlist-header-renderer style="background:#304e52;color:white">
                <h1><yt-formatted-string id="playlist-title">Watch later</yt-formatted-string></h1>
              </ytd-playlist-header-renderer>
              <chip-shape><button class="ytChipShapeChip">Videos</button></chip-shape>
              <h3 id="video-title" style="font-family:serif">Video title</h3>
            </ytd-browse>
            <div id="panel" style="background:var(--yt-sys-color-baseline--raised-background);color:var(--yt-sys-color-baseline--text-primary)">Fictional YouTube fixture</div>
          </ytd-app></body></html>`,
        });
      }
      return url.protocol === 'chrome-extension:' ? route.continue() : route.abort();
    });

    const worker = context.serviceWorkers()[0] || await context.waitForEvent('serviceworker', { timeout: 30000 });
    const id = new URL(worker.url()).host;

    // 1. Install UserCSS through Stylus's real installation UI
    const installer = await context.newPage();
    await installer.goto(`chrome-extension://${id}/install-usercss.html?updateUrl=https%3A%2F%2Fblueyt-fixture.test%2Fblue-archive-youtube.user.css`);
    await installer.locator('button.install').click({ timeout: 60000 });
    await installer.waitForFunction(() => document.querySelector('button.install')?.disabled, { timeout: 60000 });

    // 2. Verify default Light mode + Shittim crystal facets on mocked youtube.com origin & after reload
    const page = await context.newPage();
    await page.goto('https://www.youtube.com/blueyt-ci-fixture');
    await page.waitForFunction(() => getComputedStyle(document.querySelector('#panel')).color === 'rgb(38, 62, 87)', { timeout: 15000 });
    const headings = await page.locator('h1 span, h2 #title').evaluateAll(async nodes =>
      Promise.all(nodes.map(async node => {
        const style = getComputedStyle(node);
        const faces = await document.fonts.load(style.fontStyle + ' ' + style.fontWeight + ' 24px ' + style.fontFamily, node.textContent);
        return faces.find(face => face.family.includes('Exo 2') && face.status === 'loaded')?.style;
      })));
    assert.deepEqual(headings, ['italic', 'normal'], 'Stylus loads the bundled font for page and date headings');
    assert.match(await page.locator('chip-shape button').evaluate(el => getComputedStyle(el).fontFamily), /Exo 2/);
    assert.equal(await page.locator('#video-title').evaluate(el => getComputedStyle(el).fontFamily), 'serif');
    const playlistTitle = await page.locator('#playlist-title').evaluate(el => {
      const style = getComputedStyle(el);
      return { color: style.color, font: style.fontFamily };
    });
    assert.equal(playlistTitle.color, 'rgb(255, 255, 255)', 'Playlist title preserves native white on dark artwork');
    assert.match(playlistTitle.font, /Exo 2/);
    const initialBg = await page.evaluate(() => getComputedStyle(document.body, '::before').backgroundImage);
    assert(initialBg.includes('data:image/svg+xml'), 'Default texture injects Shittim crystal facets via Stylus');

    await page.reload();
    await page.waitForFunction(() => getComputedStyle(document.querySelector('#panel')).color === 'rgb(38, 62, 87)', { timeout: 15000 });

    // 3. Open Stylus Manage -> Configure and switch Appearance (Dark) + Surface texture (grid, then wash) LIVE!
    const manage = await context.newPage();
    await manage.goto(`chrome-extension://${id}/manage.html`);
    await manage.locator('.configure-usercss').first().click({ timeout: 15000 });
    const configDialog = manage.locator('#stylus-popup, .config-dialog, #config-dialog');
    await configDialog.waitFor({ state: 'visible', timeout: 15000 });

    // Select Dark mode & SCHALE tactical grid through Stylus's real <select> controls
    const selects = configDialog.locator('select');
    await selects.nth(0).selectOption('dark');
    await selects.nth(1).selectOption('grid');
    // Save if "on change" isn't auto-saving, or wait for live recompilation
    const saveBtn = configDialog.locator('button.save, button:has-text("Save")');
    if (await saveBtn.count() && !(await saveBtn.isDisabled())) {
      await saveBtn.click();
    }

    await page.waitForFunction(() => {
      const ink = getComputedStyle(document.querySelector('#panel')).color;
      const bg = getComputedStyle(document.body, '::before').backgroundImage;
      return ink === 'rgb(225, 237, 248)' && bg.includes('linear-gradient');
    }, { timeout: 15000 });

    // Switch texture to Luminous sky wash through real Stylus UI
    await selects.nth(1).selectOption('wash');
    if (await saveBtn.count() && !(await saveBtn.isDisabled())) {
      await saveBtn.click();
    }
    await page.waitForFunction(() => {
      const bg = getComputedStyle(document.body, '::before').backgroundImage;
      return bg.includes('radial-gradient') && !bg.includes('data:image/svg+xml');
    }, { timeout: 15000 });

    console.log('PASS: real Stylus 2.4.18 installation, reload persistence, and live Configure switching (Light crystal -> Dark grid -> Dark wash) verified.');
  } finally {
    if (context) await context.close();
    fs.rmSync(profile, { recursive: true, force: true });
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
