const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('./helpers/browser.cjs');

const script = fs.readFileSync(path.resolve(__dirname, '../blueyt-sfx.user.js'), 'utf8');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.setContent(`<body>
      <ytd-guide-entry-renderer><a id="nav" href="#home">Home</a></ytd-guide-entry-renderer>
      <like-button-view-model><button id="like" aria-pressed="false">Like</button></like-button-view-model>
      <ytd-subscribe-button-renderer><button id="sub">Subscribe</button></ytd-subscribe-button-renderer>
      <ytd-commentbox><div id="submit-button"><button id="send">Comment</button></div></ytd-commentbox>
      <div id="movie_player"><button id="player-btn">Play</button></div>
    </body>`);

    // Mock AudioContext to verify clip triggers cleanly without hardware audio output
    await page.evaluate(() => {
      window.AudioContext = class {
        constructor() { this.state = 'running'; this.destination = {}; }
        async decodeAudioData() { return { duration: 0.2 }; }
        createBufferSource() { return { connect() {}, start() {} }; }
        createGain() { return { gain: { value: 1 }, connect() {} }; }
      };
    });
    await page.addScriptTag({ content: script });

    const waitClip = expected => page.waitForFunction(name => window.__blueytLastSfx?.name === name, expected, { timeout: 2000 });

    await page.click('#nav');
    await waitClip('touch');

    await page.click('#like');
    await waitClip('heart');

    await page.locator('#like').evaluate(el => el.setAttribute('aria-pressed', 'true'));
    await page.click('#like');
    await waitClip('back');

    await page.click('#sub');
    await waitClip('confirm');

    await page.click('#send');
    await waitClip('momotalk');

    // Player clicks must NEVER trigger UI SFX
    await page.evaluate(() => { window.__blueytLastSfx = null; });
    await page.click('#player-btn');
    assert.equal(await page.evaluate(() => window.__blueytLastSfx), null, 'Clicks inside #movie_player do not trigger SFX');

    console.log('PASS: sfx-userscript (touch/heart/back/confirm/momotalk mapping and player exclusion)');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
