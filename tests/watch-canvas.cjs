const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('./helpers/browser.cjs');
const { configure } = require('../scripts/usercss-config.cjs');

const source = fs.readFileSync(path.resolve(__dirname, '../blue-archive-youtube.user.css'), 'utf8');

async function sample(page, x, y) {
  const png = await page.screenshot();
  return page.evaluate(async ({ data, x, y }) => {
    const image = new Image();
    image.src = `data:image/png;base64,${data}`;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    const context = canvas.getContext('2d');
    context.drawImage(image, x, y, 1, 1, 0, 0, 1, 1);
    return Array.from(context.getImageData(0, 0, 1, 1).data).slice(0, 3);
  }, { data: png.toString('base64'), x, y });
}

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1000, height: 700 } });
    for (const renderer of ['ytd-watch-flexy', 'ytd-watch-grid']) {
      for (const mode of ['light', 'dark', 'light dark']) {
        const configured = configure(source, { 'ba-mode': mode });
        const css = configured.slice(configured.indexOf('{', configured.indexOf('@-moz-document')) + 1, configured.lastIndexOf('}'));
        // Model the native ambient backdrop, which is enabled by YouTube's dark appearance.
        // Earlier mode tests omitted this layer and checked only computed theme colors.
        await page.setContent(`<html dark><head><style>
          body { margin:0; }
          ytd-app, ${renderer} { display:block; min-height:100vh; }
          ${renderer} { position:relative; }
          #cinematics { display:none; position:absolute; inset:0; pointer-events:none; }
          html[dark] [cinematics-enabled] #cinematics { display:block; background:#0f0f0f; }
          #cinematics-container { position:absolute; inset:0; background:radial-gradient(ellipse at 30% 20%, #344051, #0f0f0f 70%); }
          #columns { position:relative; padding:40px; }
          #movie_player { width:320px; height:180px; background:rgb(70, 120, 180); }
          #time { color:white; }
          #title { margin-top:24px; }
        </style><style>${css}</style></head><body><ytd-app>
          <${renderer} cinematics-enabled>
            <div id="cinematics"><div id="cinematics-container"><canvas></canvas></div></div>
            <div id="columns">
              <div id="movie_player" class="html5-video-player"><video></video><span id="time" class="ytp-time-display">01:23</span></div>
              <ytd-watch-metadata><h1 id="title">Watch-page title</h1></ytd-watch-metadata>
            </div>
          </${renderer}>
        </ytd-app></body></html>`);
        for (const system of ['light', 'dark']) {
          await page.emulateMedia({ colorScheme: system });
          // Toggle YouTube's appearance without reloading, as its account menu does.
          for (const nativeDark of [true, false, true]) {
            await page.evaluate(dark => {
              document.documentElement.toggleAttribute('dark', dark);
              document.documentElement.style.setProperty('background-color', dark ? '#0f0f0f' : '#fff', 'important');
            }, nativeDark);
            const dark = mode === 'dark' || (mode === 'light dark' && system === 'dark');
            const pixel = await sample(page, 700, 500);
            const average = pixel.reduce((sum, value) => sum + value, 0) / 3;
            const label = `${renderer}/${mode}/${system}/nativeDark=${nativeDark}`;
            assert(dark ? average < 65 : average > 220, `${label}: visible canvas pixel ${pixel} must match Stylus appearance`);
            assert.deepEqual(await sample(page, 100, 100), [70, 120, 180], `${label}: player pixels stay unchanged`);
            assert.equal(await page.locator('#time').evaluate(el => getComputedStyle(el).color), 'rgb(255, 255, 255)');
            assert.equal(await page.locator('#title').evaluate(el => getComputedStyle(el).color),
              dark ? 'rgb(225, 237, 248)' : 'rgb(38, 62, 87)', `${label}: title matches the visible canvas`);
          }
        }
        console.log(`PASS: watch-canvas ${renderer}/${mode} (native appearance toggles, rendered canvas, player pixels)`);
      }
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
