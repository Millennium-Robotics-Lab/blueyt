const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('./helpers/browser.cjs');
const { configure } = require('../scripts/usercss-config.cjs');

const source = fs.readFileSync(path.resolve(__dirname, '../blue-archive-youtube.user.css'), 'utf8');
function css(overrides = {}) {
  const s = configure(source, overrides);
  return s.slice(s.indexOf('{', s.indexOf('@-moz-document')) + 1, s.lastIndexOf('}'));
}

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    for (const mode of ['light', 'dark']) {
      const seen = new Map();
      for (const texture of ['crystal', 'grid', 'dots', 'wash']) {
        await page.setContent(`<style>${css({ 'ba-mode': mode, 'ba-texture': texture, 'ba-texture-opacity': '0.85' })}</style><body><ytd-app></ytd-app></body>`);
        const before = await page.evaluate(() => {
          const s = getComputedStyle(document.body, '::before');
          return { bg: s.backgroundImage, opacity: Number(s.opacity), z: s.zIndex };
        });
        assert.notEqual(before.bg, 'none', `${texture}/${mode} surface texture must be rendered`);
        assert(Math.abs(before.opacity - 0.85) < 0.01, `${texture}/${mode} opacity reflects ba-texture-opacity`);
        assert.equal(before.z, '-1', `${texture}/${mode} canvas pseudo-element stays at z-index -1`);
        if (texture === 'crystal') assert(before.bg.includes('data:image/svg+xml'), `crystal/${mode} embeds SVG facets`);
        if (texture === 'grid') assert(before.bg.includes('linear-gradient'), `grid/${mode} renders tactical grid lines`);
        if (texture === 'dots') assert(before.bg.includes('radial-gradient') && !before.bg.includes('48%'), `dots/${mode} renders dot matrix`);
        if (texture === 'wash') assert(before.bg.includes('radial-gradient') && before.bg.includes('48%'), `wash/${mode} renders luminous sky wash`);
        seen.set(texture, before.bg);
      }
      // Every texture preset MUST resolve to a genuinely distinct backgroundImage!
      assert.equal(new Set(seen.values()).size, 4, `${mode}: all 4 surface textures must be visually distinct`);
    }

    // Verify light vs dark crystal facets are distinct SVG data URIs
    await page.setContent(`<style>${css({ 'ba-mode': 'light', 'ba-texture': 'crystal' })}</style><body></body>`);
    const lightFacets = await page.evaluate(() => getComputedStyle(document.body, '::before').backgroundImage);
    await page.setContent(`<style>${css({ 'ba-mode': 'dark', 'ba-texture': 'crystal' })}</style><body></body>`);
    const darkFacets = await page.evaluate(() => getComputedStyle(document.body, '::before').backgroundImage);
    assert.notEqual(lightFacets, darkFacets, 'Dark mode switches to dark Shittim crystal facets');

    console.log('PASS: surface-patterns (all 4 distinct textures verified in Light & Dark, intensity & z-index -1)');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
