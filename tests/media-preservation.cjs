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
      await page.setContent(`<html dark><style>${css({ 'ba-mode': mode })}</style>
        <ytd-masthead is-shorts-page><div id="background" style="opacity:0"></div></ytd-masthead>
        <ytd-shorts>
          <div id="cinematic-shorts-scrim"></div>
          <div id="shorts-cinematic-container"><canvas></canvas></div>
          <div id="shorts-player"><video></video></div>
          <reel-action-bar-view-model>
            <button class="ytSpecButtonShapeNextTonal"><svg></svg></button>
            <span class="ytAttributedStringHost">Share</span>
          </reel-action-bar-view-model>
        </ytd-shorts>
        <div id="movie_player" class="html5-video-player">
          <video id="vid"></video>
          <div class="ytp-chrome-bottom">
            <div id="bar" class="ytp-play-progress"></div>
            <span id="time" class="ytp-time-display">01:23</span>
          </div>
        </div>
        <ytd-thumbnail><img id="thumb" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"></ytd-thumbnail>`);

      for (const id of ['cinematic-shorts-scrim', 'shorts-cinematic-container']) {
        assert.equal(await page.locator('#' + id).evaluate(el => getComputedStyle(el).display), 'none');
      }
      assert.equal(await page.locator('#background').evaluate(el => getComputedStyle(el).opacity), '1');
      assert(await page.locator('#shorts-player video').isVisible());
      const ink = mode === 'dark' ? 'rgb(225, 237, 248)' : 'rgb(38, 62, 87)';
      for (const selector of ['svg', 'span']) {
        assert.equal(await page.locator('reel-action-bar-view-model ' + selector).evaluate(el => getComputedStyle(el).color), ink);
      }
      assert.equal(await page.locator('#vid').evaluate(el => getComputedStyle(el).filter), 'none', `${mode}: video stays unfiltered`);
      assert.equal(await page.locator('#thumb').evaluate(el => getComputedStyle(el).filter), 'none', `${mode}: thumbnail stays unfiltered`);
      assert.equal(await page.locator('#time').evaluate(el => getComputedStyle(el).color), 'rgb(255, 255, 255)', `${mode}: player controls stay bright white over video`);
      const barBg = await page.locator('#bar').evaluate(el => getComputedStyle(el).backgroundImage);
      assert(barBg.includes('linear-gradient'), `${mode}: progress bar uses BA cyan gradient`);
    }

    await page.setContent(`<style>
      .ytSpecTouchFeedbackShapeHoverEffect { background-color: cyan; }
      ${css()}
    </style>
    <ytd-rich-item-renderer><div id="content">
      <yt-lockup-view-model>
        <div class="ytSpecTouchFeedbackShapeThumbnailSizeLarge">
          <div class="ytSpecTouchFeedbackShapeHoverEffect" id="overlay"></div>
        </div>
        <button>Menu<span class="ytSpecTouchFeedbackShapeHoverEffect"></span></button>
      </yt-lockup-view-model>
    </div></ytd-rich-item-renderer>`);
    const card = page.locator('#content');
    const shadow = await card.evaluate(el => getComputedStyle(el).boxShadow);
    await card.hover();
    assert.notEqual(await card.evaluate(el => getComputedStyle(el).boxShadow), shadow);
    const background = selector => page.locator(selector).evaluate(el => getComputedStyle(el).backgroundColor);
    assert.equal(await background('#overlay'), 'rgba(0, 0, 0, 0)', 'No second highlight inside the card');
    assert.equal(await background('button span'), 'rgb(0, 255, 255)', 'Menu feedback stays visible');

    // Native red bar option
    await page.setContent(`<style>${css({ 'ba-player-bar': 'native' })}</style><body><div id="bar" class="ytp-play-progress"></div></body>`);
    const nativeBar = await page.locator('#bar').evaluate(el => getComputedStyle(el).backgroundImage);
    assert(nativeBar.includes('rgb(255, 0, 51)'), 'Native player bar option restores YouTube red');

    console.log('PASS: media-preservation (unfiltered video/thumbnails, white player chrome, BA cyan & native progress bar)');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
