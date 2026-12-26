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
    const page = await browser.newPage({ viewport: { width: 1280, height: 100 }, deviceScaleFactor: 8 });
    await page.setContent(`<style id="theme">${css()}</style>
      <style>
        #actions ytd-menu-renderer { overflow: auto hidden; }
        #actions button { display: flex; height: 40px; align-items: center; padding: 0 16px; }
        .segmented.start::after { width: 1px; height: 24px; background: black; }
      </style>
      <ytd-watch-metadata><div id="actions"><ytd-menu-renderer>
        <div class="ytSegmentedLikeDislikeButtonViewModelSegmentedButtonsWrapper" style="display:flex">
        <like-button-view-model>
          <button class="segmented start ytSpecButtonShapeNextTonal" style="border-radius:20px 0 0 20px" id="like" aria-pressed="false"><span class="ytSpecButtonShapeNextIcon"><svg width="24" height="24"><path d="M0 0h10v10z"/></svg></span><span>42</span></button>
        </like-button-view-model>
        <dislike-button-view-model><button class="yt-spec-button-shape-next--tonal" style="border-radius:0 20px 20px 0" aria-label="Dislike"><svg width="24" height="24"><path d="M0 0h10v10z"/></svg></button></dislike-button-view-model>
        </div>
      </ytd-menu-renderer></div></ytd-watch-metadata>`);

    const pair = await page.locator('.ytSegmentedLikeDislikeButtonViewModelSegmentedButtonsWrapper').evaluate(wrapper => {
      const [like, dislike] = wrapper.querySelectorAll('button');
      return [getComputedStyle(wrapper).backgroundColor, getComputedStyle(like).borderInlineEndWidth,
        getComputedStyle(dislike).borderInlineStartWidth];
    });
    assert.deepEqual(pair, ['rgba(0, 0, 0, 0)', '0px', '1px'], 'Transparent corners and one divider');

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

    for (const mode of ['light', 'dark']) {
      await page.setContent(`<style>${css({ 'ba-mode': mode })}</style>
        <ytd-shorts><reel-action-bar-view-model><like-button-view-model>
          <button aria-pressed="false" style="width:48px;border:0"><svg></svg></button>
        </like-button-view-model></reel-action-bar-view-model></ytd-shorts>`);
      const button = page.locator('button');
      for (const pressed of [true, false]) {
        const state = await button.evaluate((el, pressed) => {
          el.setAttribute('aria-pressed', String(pressed));
          const heart = getComputedStyle(el, '::before');
          return [heart.opacity, heart.left, getComputedStyle(el.querySelector('svg')).opacity];
        }, pressed);
        assert.deepEqual(state, pressed ? ['1', '24px', '0'] : ['0', '24px', '1'], mode);
      }
    }

    console.log('PASS: like-animation (heart burst, active color, reduced motion & always-animate override)');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
