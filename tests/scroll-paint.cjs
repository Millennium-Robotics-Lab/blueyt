const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('./helpers/browser.cjs');
const { configure } = require('../scripts/usercss-config.cjs');

const source = fs.readFileSync(path.resolve(__dirname, '../blue-archive-youtube.user.css'), 'utf8');
const steps = 40;

async function scrollPaints(page) {
  const client = await page.context().newCDPSession(page);
  await client.send('Tracing.start', { categories: 'devtools.timeline', transferMode: 'ReturnAsStream' });
  await page.evaluate(async count => {
    for (let i = 0; i < count; i++) {
      scrollBy(0, 80);
      await new Promise(requestAnimationFrame);
    }
  }, steps);
  const completed = new Promise(resolve => client.once('Tracing.tracingComplete', resolve));
  await client.send('Tracing.end');
  const { stream } = await completed;
  let trace = '';
  try {
    for (;;) {
      const result = await client.send('IO.read', { handle: stream });
      trace += result.data;
      if (result.eof) break;
    }
  } finally {
    await client.send('IO.close', { handle: stream });
    await client.detach();
  }
  return JSON.parse(trace).traceEvents.filter(event => event.name === 'Paint' && event.ph === 'X').length;
}

(async () => {
  const browser = await chromium.launch();
  try {
    for (const mode of ['light', 'dark']) {
      for (const texture of ['crystal', 'grid', 'dots', 'wash']) {
        const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
        // Use a fresh document for each run so earlier scrolls cannot warm its paint cache.
        const configured = configure(source, { 'ba-mode': mode, 'ba-texture': texture });
        const css = configured.slice(configured.indexOf('{', configured.indexOf('@-moz-document')) + 1, configured.lastIndexOf('}'));
        await page.setContent(`<style>${css}
          body { margin:0; }
          ytd-app { display:block; margin:0 10%; }
          ytd-comments { display:block; }
          ytd-comment-view-model { display:block; height:160px; padding:20px; border-bottom:1px solid #5674; }
          header { position:fixed; top:0; left:10%; width:80%; height:56px; z-index:3; }
          #frosted-glass { position:absolute; inset:0; }
        </style><body><ytd-app>
          <header><div id="frosted-glass" class="ytd-app"></div></header>
          <ytd-watch-flexy><ytd-comments>${Array.from({ length:100 }, (_, i) =>
            `<ytd-comment-view-model><p>Comment ${i}</p><p>Text over translucent watch-page surfaces.</p></ytd-comment-view-model>`
          ).join('')}</ytd-comments></ytd-watch-flexy>
        </ytd-app></body>`);
        await page.evaluate(async () => {
          await document.fonts.ready;
          await new Promise(requestAnimationFrame);
          await new Promise(requestAnimationFrame);
        });
        const paints = await scrollPaints(page);
        // Allow initial rasterization and newly exposed content, but no repaint every frame.
        assert(paints < steps / 2, `${mode}/${texture}: ${paints} paints during ${steps} scroll frames`);
        const state = await page.evaluate(() => ({
          scroll: scrollY,
          headerTop: document.querySelector('header').getBoundingClientRect().top,
          gradient: getComputedStyle(document.documentElement, '::before').backgroundImage,
          attachment: getComputedStyle(document.documentElement).backgroundAttachment,
        }));
        assert.equal(state.scroll, steps * 80);
        assert.equal(state.headerTop, 0, 'Fixed chrome stays anchored to the viewport');
        assert.match(state.gradient, /gradient/);
        assert.equal(state.attachment, 'scroll');
        console.log(`PASS: scroll-paint ${mode}/${texture} (${paints} paints / ${steps} frames)`);
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
