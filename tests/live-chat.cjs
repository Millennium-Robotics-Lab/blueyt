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
    const dom = `<yt-live-chat-app><yt-live-chat-renderer>
      <yt-live-chat-header-renderer id="hdr"><div id="primary-content"><span id="title">Live chat</span></div></yt-live-chat-header-renderer>
      <yt-live-chat-text-message-renderer id="msg"><span class="owner" id="author-name">Arona</span><span id="message">Hello Sensei!</span></yt-live-chat-text-message-renderer>
    </yt-live-chat-renderer></yt-live-chat-app>`;

    await page.setContent(`<style>${css({ 'ba-live-chat': 'momotalk' })}</style><body>${dom}</body>`);
    assert.equal(await page.locator('#primary-content').evaluate(el => getComputedStyle(el, '::before').content), '"MomoTalk"');
    const momoHdr = await page.locator('#hdr').evaluate(el => getComputedStyle(el).backgroundImage);
    assert(momoHdr.includes('rgb(252, 150, 171)'), 'MomoTalk header uses signature pink');

    await page.setContent(`<style>${css({ 'ba-live-chat': 'schale' })}</style><body>${dom}</body>`);
    assert.equal(await page.locator('#primary-content').evaluate(el => getComputedStyle(el, '::before').content), '"SCHALE"');

    for (const mode of ['light', 'dark']) {
      await page.setViewportSize({width: 338, height: 600});
      await page.setContent(`<style>${css({ 'ba-mode': mode })}</style><body>${dom}</body>`);
      const header = page.locator('#primary-content');
      assert.equal(await header.evaluate(el => getComputedStyle(el, '::before').display), 'none');
      await page.setViewportSize({width: 370, height: 600});
      assert.deepEqual(await header.evaluate(el => [
        getComputedStyle(el).display, getComputedStyle(el, '::before').display,
      ]), ['flex', 'flex']);
      const chip = await page.locator('#author-name').evaluate(el => {
        const style = getComputedStyle(el);
        return [style.color, style.backgroundColor];
      });
      assert.deepEqual(chip, mode === 'dark'
        ? ['rgb(17, 31, 48)', 'rgb(225, 237, 248)']
        : ['rgb(255, 255, 255)', 'rgb(38, 62, 87)']);
    }

    console.log('PASS: live-chat (MomoTalk Pink default & SCHALE Cyan toggle)');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
