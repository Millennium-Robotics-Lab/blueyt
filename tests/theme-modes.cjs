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

function luminance(rgb) {
  return rgb.match(/\d+/g).slice(0, 3).map(n => {
    const v = n / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
}
function contrast(a, b) {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    for (const mode of ['light', 'dark', 'light dark']) {
      for (const nativeDark of [false, true]) {
        await page.setContent(`<html ${nativeDark ? 'dark' : ''}><style id="theme">${css({ 'ba-mode': mode })}</style><body>
          <ytd-app>
            <ytd-topbar-logo-renderer><a id="logo" href="/" title="YouTube Home"><div id="native-logo"><svg></svg>Premium</div></a><span id="country-code">SG</span></ytd-topbar-logo-renderer>
            <ytd-guide-entry-renderer id="paid-link"><a href="/premium">YouTube Premium</a></ytd-guide-entry-renderer>
            <ytd-browse page-subtype="channels"><yt-page-header-renderer>
              <button class="ytSpecButtonShapeNextFilled ytSpecButtonShapeNextMono"><yt-light-shape id="rim"></yt-light-shape>Subscribe</button>
              <yt-tab-group-shape><yt-tab-shape aria-selected="true"><div class="ytTabShapeTab" id="selected-tab">Videos</div></yt-tab-shape>
                <div class="tabGroupShapeSlider" id="slider"></div></yt-tab-group-shape>
            </yt-page-header-renderer></ytd-browse>
            <div class="shortsLockupViewModelHostOutsideMetadata" style="color:${nativeDark ? '#f1f1f1' : '#0f0f0f'}">
              <h3 class="shortsLockupViewModelHostOutsideMetadataTitle"><a class="shortsLockupViewModelHostOutsideMetadataEndpoint" style="color:${nativeDark ? '#f1f1f1' : '#0f0f0f'}"><span id="short-title">Short</span></a></h3>
              <div class="shortsLockupViewModelHostOutsideMetadataSubhead" style="color:${nativeDark ? '#aaa' : '#606060'}"><span id="short-views">12K views</span></div>
            </div>
            <ytd-browse page-subtype="WEB_PAGE_TYPE_SETTINGS">
              <div class="ytdPageIntroductionRendererTitle"><span id="intro" class="ytAttributedStringHost" style="font-family:serif">Account</span></div>
              <div id="setting" style="color:var(--tffc2fd3a644f6275)">Playback</div>
              <div class="ytSponsorshipsDestinationHubHeaderViewModelTitle"><span id="hub" class="ytAttributedStringHost">Memberships</span></div>
              <div class="ytLockupMetadataViewModelOverlay" style="background:#333">
                <a class="ytLockupMetadataViewModelTitle" id="creator">Channel</a>
                <span class="ytContentMetadataViewModelMetadataText" id="price">SGD 1</span>
              </div>
            </ytd-browse>
            <ytd-shorts>
              <div class="navigation-container" style="background:black"></div>
              <ytd-engagement-panel-section-list-renderer target-id="engagement-panel-comments-section">
                <ytd-engagement-panel-title-header-renderer>
                  <span id="title-text">Comments</span><span id="contextual-info">23</span>
                </ytd-engagement-panel-title-header-renderer>
                <div id="content" style="background:black;height:300px">
                  <ytd-comments style="display:flex;height:100%;align-items:end">
                    <span class="ytwPinnedCommentBadgeRendererHost" id="pin">Pinned</span>
                    <ytd-author-comment-badge-renderer creator style="background:var(--ytd-author-comment-badge-background-color)"><span id="name">Creator</span></ytd-author-comment-badge-renderer>
                    <span class="translate-button" id="translate">Translate</span>
                    <input id="composer">
                  </ytd-comments>
                </div>
              </ytd-engagement-panel-section-list-renderer>
            </ytd-shorts>
            <style>
              [dark] { --tffc2fd3a644f6275:#f1f1f1; --t3e41d7b17b187f69:#0f0f0f; }
              [light] { --tffc2fd3a644f6275:#0f0f0f; --t3e41d7b17b187f69:white; }
              #share-heading, #share-url, #menu-item, #dialog-heading { color:var(--tffc2fd3a644f6275); }
              #share-bar { background:var(--t3e41d7b17b187f69); }
              #share-time { color:var(--t4a6da19e16bf221a); }
            </style>
            <ytd-popup-container>
              <tp-yt-paper-dialog>
                <yt-unified-share-panel-renderer>
                  <span id="share-heading">Share</span>
                  <yt-copy-link-renderer id="share-bar"><input id="share-url"></yt-copy-link-renderer>
                  <yt-start-at-renderer id="share-time">Start at</yt-start-at-renderer>
                </yt-unified-share-panel-renderer>
              </tp-yt-paper-dialog>
              <div ${nativeDark ? 'dark' : 'light'}><span id="menu-item">Menu</span></div>
            </ytd-popup-container>
            <div class="ytSpecDialogLayoutHost"><span id="dialog-heading">Confirm</span></div>
            <tp-yt-iron-dropdown>
              <div id="save-sheet" class="ytContextualSheetLayoutHost">
                <div class="ytContextualSheetLayoutContentContainer">
                  <div class="ytListViewModelHost" id="playlists">
                    <yt-list-item-view-model><svg><path id="bookmark" d="M19 2H5a2 2 0 00-2 2v16.887"/></svg></yt-list-item-view-model>
                  </div>
                </div>
                <button id="new-playlist" style="background:var(--t7f4f2c6d54836ce0);color:var(--tffc2fd3a644f6275)">New playlist</button>
              </div>
            </tp-yt-iron-dropdown>
            <tp-yt-paper-dialog><div id="create-dialog" class="ytSpecDialogLayoutHost">
              <div class="ytCreatePlaylistDialogFormViewModelHost">
                <textarea id="playlist-title" style="color:var(--tffc2fd3a644f6275)"></textarea>
              </div>
              <button id="create" style="background:var(--tffc2fd3a644f6275);color:var(--t6216186c28b3834b)">Create</button>
            </div></tp-yt-paper-dialog>
            <div id="sys-panel" style="background:var(--yt-sys-color-baseline--raised-background);color:var(--yt-sys-color-baseline--text-primary)">Panel</div>
            <div id="spec-panel" style="background:var(--yt-spec-raised-background);color:var(--yt-spec-text-primary)">Spec</div>
            <div id="cta" style="color:var(--yt-sys-color-baseline--call-to-action)">CTA</div>
            <ytd-guide-entry-renderer active><a id="endpoint" class="yt-simple-endpoint" href="/"><span class="title">Home</span></a></ytd-guide-entry-renderer>
            <ytd-subscribe-button-renderer><yt-button-shape id="subscribe-button-shape"><button id="sub-btn" class="ytSpecButtonShapeNextFilled"><span>Subscribe</span></button></yt-button-shape></ytd-subscribe-button-renderer>
            <ytd-notification-topbar-button-renderer><span id="badge" class="yt-spec-icon-badge-shape__badge">3</span></ytd-notification-topbar-button-renderer>
          </ytd-app>
        </body></html>`);
        for (const system of ['light', 'dark']) {
          await page.emulateMedia({ colorScheme: system });
          const dark = mode === 'dark' || (mode === 'light dark' && system === 'dark');
          const get = (id, prop) => page.locator('#' + id).evaluate((el, p) => getComputedStyle(el)[p], prop);
          assert.match(await get('logo', 'backgroundImage'), /data:image\/png;base64,/);
          assert.equal((await get('logo', 'filter')).includes('invert'), dark);
          for (const id of ['native-logo', 'country-code', 'paid-link']) assert.equal(await get(id, 'display'), 'none');
          assert.equal(await page.locator('a#logo').isVisible(), true);
          const expectedPaper = dark ? 'rgb(17, 31, 48)' : 'rgb(255, 255, 255)';
          const expectedInk = dark ? 'rgb(225, 237, 248)' : 'rgb(38, 62, 87)';
          const expectedAccent = dark ? 'rgb(103, 213, 244)' : 'rgb(0, 127, 168)';

          for (const id of ['share-heading', 'share-url', 'menu-item', 'dialog-heading']) {
            assert.equal(await get(id, 'color'), expectedInk, id);
          }
          assert.equal(await get('share-bar', 'backgroundColor'), expectedPaper);
          assert.equal(await get('share-time', 'color'), dark ? 'rgb(154, 176, 197)' : 'rgb(81, 107, 128)');
          for (const id of ['save-sheet', 'create-dialog']) {
            assert.equal(await get(id, 'backgroundColor'), expectedPaper);
            assert.equal(await get(id, 'color'), expectedInk);
          }
          assert.equal(await get('bookmark', 'opacity'), '1');
          assert.equal(await get('playlists', 'boxShadow'), 'none');
          assert.equal(await get('playlist-title', 'color'), expectedInk);
          assert.equal(await get('create', 'color'), expectedPaper);
          assert.equal(await get('create', 'backgroundColor'), expectedInk);
          assert(contrast(await get('new-playlist', 'color'), await get('new-playlist', 'backgroundColor')) >= 4.5);
          assert.equal(await get('logo', 'backgroundPositionY'), '1px');
          for (const id of ['intro', 'hub']) {
            assert.match(await get(id, 'fontFamily'), /Exo 2/);
            assert.equal(await get(id, 'color'), expectedInk);
          }
          assert.equal(await get('setting', 'color'), expectedInk);
          for (const id of ['creator', 'price']) {
            assert(contrast(await get(id, 'color'), 'rgb(51, 51, 51)') >= 4.5, id + ' readable on thumbnail');
          }
          assert.equal(await get('title-text', 'color'), expectedInk);
          assert.equal(await get('name', 'color'), expectedPaper);
          assert.equal(await get('content', 'backgroundColor'), expectedPaper);
          for (const id of ['contextual-info', 'pin', 'translate']) {
            assert.equal(await get(id, 'color'), dark ? 'rgb(154, 176, 197)' : 'rgb(81, 107, 128)');
          }
          assert.equal(await page.locator('.navigation-container').evaluate(el => getComputedStyle(el).backgroundColor), 'rgba(0, 0, 0, 0)');
          assert(await page.locator('#composer').evaluate(el =>
            el.getBoundingClientRect().bottom <= el.closest('#content').getBoundingClientRect().bottom
          ), 'Shorts composer fits inside the panel');
          assert.equal(await get('short-title', 'color'), expectedInk);
          assert.equal(await get('short-views', 'color'), dark ? 'rgb(154, 176, 197)' : 'rgb(81, 107, 128)');
          assert.equal(await get('rim', 'display'), 'none');
          assert.equal(await get('selected-tab', 'color'), expectedAccent);
          assert.equal(await get('slider', 'backgroundColor'), expectedAccent);
          assert.equal(await get('sys-panel', 'backgroundColor'), expectedPaper, `${mode}/${nativeDark}/${system} sys panel`);
          assert.equal(await get('sys-panel', 'color'), expectedInk, `${mode}/${nativeDark}/${system} sys ink`);
          assert.equal(await get('spec-panel', 'backgroundColor'), expectedPaper, `${mode}/${nativeDark}/${system} spec panel`);
          assert.equal(await get('cta', 'color'), expectedAccent, `${mode}/${nativeDark}/${system} cta accent`);

          // The atmospheric gradient lives below the texture on a fixed decoration.
          const canvas = await page.evaluate(() => {
            const style = getComputedStyle(document.documentElement, '::before');
            return { image: style.backgroundImage, position: style.position, z: style.zIndex };
          });
          assert(canvas.image.includes('gradient'), `${mode}/${system}: canvas uses layered gradient`);
          assert.equal(canvas.position, 'fixed');
          assert.equal(canvas.z, '-2');

          assert.equal(await get('endpoint', 'backgroundImage'), 'none');
          assert.equal(await get('endpoint', 'boxShadow'), 'none');
          assert.equal(await get('endpoint .title', 'color'), expectedInk);
          assert.equal(await get('endpoint .title', 'fontWeight'), '600');
          const badgeContrast = contrast(await get('badge', 'color'), await get('badge', 'backgroundColor'));
          assert(badgeContrast >= 4.5, `Badge contrast ${badgeContrast}`);
        }
      }
    }

    // Academy accent preset + custom color overrides
    await page.setContent(`<style id="theme">${css({ 'ba-mode': 'light', 'ba-academy': 'gehenna' })}</style><body><ytd-app><span id="cta" style="color:var(--yt-sys-color-baseline--call-to-action)">CTA</span></ytd-app></body>`);
    assert.equal(await page.locator('#cta').evaluate(el => getComputedStyle(el).color), 'rgb(176, 45, 69)', 'Gehenna academy light accent');

    await page.locator('#theme').evaluate((el, t) => { el.textContent = t; }, css({ 'ba-mode': 'dark', 'ba-academy': 'custom', 'ba-dark-accent': '#8cdef6', 'ba-dark-paper': '#152536' }));
    assert.equal(await page.locator('#cta').evaluate(el => getComputedStyle(el).color), 'rgb(140, 222, 246)', 'Custom dark accent');

    // Regression: homepage frosted-glass & chipbar stacking + clean logo (no broken ::after halo)
    await page.setContent(`<style>${css({ 'ba-mode': 'dark' })}</style><body>
      <ytd-app>
        <div id="frosted-glass" class="with-chipbar style-scope ytd-app"></div>
        <ytd-masthead frosted-glass-mode="with-chipbar">
          <div id="background"></div>
          <ytd-topbar-logo-renderer><a id="logo" href="/"><svg><path fill="#FF0033"/><path/></svg></a></ytd-topbar-logo-renderer>
        </ytd-masthead>
        <ytd-rich-grid-renderer id="grid">
          <ytd-feed-filter-chip-bar-renderer id="chipbar" frosted-glass-mode="with-chipbar">
            <div id="chips-wrapper"></div>
          </ytd-feed-filter-chip-bar-renderer>
        </ytd-rich-grid-renderer>
      </ytd-app>
    </body>`);
    const layout = await page.evaluate(() => ({
      gridZ: getComputedStyle(document.querySelector('#grid')).zIndex,
      gridPos: getComputedStyle(document.querySelector('#grid')).position,
      chipbarBlur: getComputedStyle(document.querySelector('#chipbar')).backdropFilter,
      frostedBg: getComputedStyle(document.querySelector('#frosted-glass')).backgroundColor,
      logoAfter: getComputedStyle(document.querySelector('ytd-topbar-logo-renderer a#logo'), '::after').content,
    }));
    assert.equal(layout.gridZ, 'auto', 'ytd-rich-grid-renderer must not trap chipbar in z-index stacking context');
    assert.equal(layout.gridPos, 'static', 'ytd-rich-grid-renderer keeps static positioning');
    assert.equal(layout.chipbarBlur, 'none', 'outer chipbar has no backdrop-filter containing block');
    assert.notEqual(layout.frostedBg, 'rgba(0, 0, 0, 0)', '#frosted-glass is themed with frosted BA glass');
    assert.equal(layout.logoAfter, 'none', 'logo has no broken ::after floating pseudo-element');

    await page.setContent(`<style>
      input, textarea { outline: none; border: none; border-bottom: 2px solid black; }
      ${css()}
    </style><input placeholder="Search"><textarea></textarea><button>Go</button>`);
    for (const field of ['input', 'textarea']) {
      await page.locator(field).focus();
      const styles = await page.locator(field).evaluate(el => {
        const s = getComputedStyle(el);
        return [s.outlineStyle, s.borderBottomWidth, s.borderBottomStyle];
      });
      assert.deepEqual(styles, ['none', '2px', 'solid'], field + ' keeps the native underline alone');
    }
    await page.keyboard.press('Tab');
    assert.equal(await page.locator('button:focus-visible').evaluate(el => getComputedStyle(el).outlineStyle), 'solid');

    for (const mode of ['light', 'dark']) {
      await page.setContent(`<style>${css({ 'ba-mode': mode })}
        chip-shape button.ytChipShapeChip { transition: none !important; }
      </style>
      <chip-shape><button class="ytChipShapeChip ytChipShapeActive">All</button></chip-shape>
      <yt-chip-cloud-chip-renderer class="iron-selected"><chip-shape><button class="ytChipShapeChip">Videos</button></chip-shape></yt-chip-cloud-chip-renderer>
      <chip-shape><button class="ytChipShapeChip">Music</button></chip-shape>`);
      await page.mouse.move(500, 300);
      for (const name of ['All', 'Videos', 'Music']) {
        const button = page.getByRole('button', { name });
        const paint = () => button.evaluate(el => {
          const s = getComputedStyle(el);
          return [s.backgroundImage, s.backgroundColor, s.color];
        });
        const before = await paint();
        await button.hover();
        if (name === 'Music') {
          assert.notDeepEqual(await paint(), before, mode + ' inactive chip has hover feedback');
        } else {
          assert.match(before[0], /gradient/);
          assert.deepEqual(await paint(), before, mode + ' selected ' + name + ' retains its colors');
        }
      }
    }

    await page.setContent(`<style>${css({ 'ba-mode': 'dark' })}</style>
      <tp-yt-iron-dropdown><yt-list-item-view-model>
        <span class="ytListItemViewModelTitle" style="color:black">Share</span><svg></svg>
      </yt-list-item-view-model></tp-yt-iron-dropdown>
      <ytd-playlist-video-renderer>
        <div id="reorder"><svg></svg></div><div id="menu"><svg></svg></div>
        <div id="metadata"><div id="video-info"><span>Views</span></div></div>
      </ytd-playlist-video-renderer>`);
    for (const selector of ['.ytListItemViewModelTitle', 'yt-list-item-view-model svg', '#reorder svg', '#menu svg']) {
      assert.equal(await page.locator(selector).evaluate(el => getComputedStyle(el).color), 'rgb(225, 237, 248)', selector);
    }
    assert.equal(await page.locator('#video-info span').evaluate(el => getComputedStyle(el).color), 'rgb(154, 176, 197)');

    console.log('PASS: theme-modes (Light/Dark/Follow system, 2026 sys + spec tokens, academy presets, custom colors, homepage chipbar & logo)');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
