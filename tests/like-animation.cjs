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
    await page.setContent(`<style id="theme">${css()}</style>
      <style>
        #actions ytd-menu-renderer { overflow: auto hidden; }
        .segmented.start::after { width: 1px; height: 24px; background: black; }
      </style>
      <ytd-watch-metadata><div id="actions"><ytd-menu-renderer>
        <like-button-view-model>
          <button class="segmented start" id="like" aria-pressed="false"><span class="ytSpecButtonShapeNextIcon"><svg width="24" height="24"><path d="M0 0h10v10z"/></svg></span><span>42</span></button>
        </like-button-view-model>
      </ytd-menu-renderer></div></ytd-watch-metadata>`);

    const beforeUnliked = await page.locator('#like').evaluate(el => ({
      op: getComputedStyle(el, '::before').opacity,
      svgOp: getComputedStyle(el.querySelector('svg')).opacity,
    }));
    assert.equal(beforeUnliked.op, '0');
    assert.equal(beforeUnliked.svgOp, '1');

    await page.locator('#like').evaluate(el => el.setAttribute('aria-pressed', 'true'));
    const likedState = await page.locator('#like').evaluate(el => ({
      bg: getComputedStyle(el, '::before').backgroundImage,
      tr: getComputedStyle(el, '::before').transitionDuration,
      svgOp: getComputedStyle(el.querySelector('svg')).opacity,
      color: getComputedStyle(el).color,
    }));
    assert(likedState.bg.includes('data:image/svg+xml'), 'Liked button mounts BA affection heart SVG');
    assert.equal(likedState.tr, '1s, 1s, 1s', 'Liked button animates translate/scale/opacity');
    assert.equal(likedState.svgOp, '0', 'Native thumbs-up hides behind affection heart');
    assert.equal(likedState.color, 'rgb(206, 23, 100)', 'Liked count shifts to BA affection pink');

    const sparkles = await page.locator('#like').evaluate(el => {
      const layer = getComputedStyle(el, '::after');
      return [layer.width, layer.height, layer.backgroundImage.includes('data:image/svg+xml'),
        getComputedStyle(el.closest('ytd-menu-renderer')).overflow];
    });
    assert.deepEqual(sparkles, ['72px', '72px', true, 'visible']);

    // Reduced motion disables transitions unless ba-motion is always
    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert.equal(await page.locator('#like').evaluate(el => getComputedStyle(el, '::before').transitionDuration), '0s');
    assert.equal(await page.locator('#like').evaluate(el => getComputedStyle(el, '::after').content), 'none');

    await page.locator('#theme').evaluate((el, t) => { el.textContent = t; }, css({ 'ba-motion': 'always' }));
    assert.equal(await page.locator('#like').evaluate(el => getComputedStyle(el, '::before').transitionDuration), '1s, 1s, 1s');

    await page.locator('#like').evaluate(el => {
      el.setAttribute('aria-pressed', 'false');
      el.innerHTML = '<yt-animated-icon><ytd-lottie-player><lottie-component><svg></svg></lottie-component></ytd-lottie-player></yt-animated-icon>';
    });
    assert.notEqual(await page.locator('yt-animated-icon').evaluate(el => getComputedStyle(el).maskImage), 'none');
    assert.equal(await page.locator('ytd-lottie-player').evaluate(el => getComputedStyle(el).opacity), '0');
    await page.locator('#like').evaluate(el => el.setAttribute('aria-pressed', 'true'));
    assert.equal(await page.locator('yt-animated-icon').evaluate(el => getComputedStyle(el).opacity), '0');

    console.log('PASS: like-animation (heart burst, active color, reduced motion & always-animate override)');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
