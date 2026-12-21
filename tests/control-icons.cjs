const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('./helpers/browser.cjs');
const { configure } = require('../scripts/usercss-config.cjs');

const source = fs.readFileSync(path.resolve(__dirname, '../blue-archive-youtube.user.css'), 'utf8');
const configured = configure(source);
const theme = configured.slice(configured.indexOf('{', configured.indexOf('@-moz-document')) + 1, configured.lastIndexOf('}'));

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const icon = '<svg width="24" height="24"><path d="M0 0h20v20H0z"/></svg>';
    const actions = {
      custom: '<chip-shape><button><svg><path d="M12 3a1 1 0 00-1 1v7H4a"/></svg></button></chip-shape>',
      history: '<button aria-label="Pause watch history">@</button>',
      report: '<ytd-multi-page-menu-renderer><ytd-compact-link-renderer><a href="/reporthistory"><div id="content-icon">@</div></a></ytd-compact-link-renderer></ytd-multi-page-menu-renderer>',
      remove: '<ytd-menu-service-item-renderer><svg><path d="M19 3h-4V2a1"/></svg></ytd-menu-service-item-renderer>',
      top: '<ytd-menu-service-item-renderer><svg><path d="M5 8h14a1 1 0 100-2H5"/></svg></ytd-menu-service-item-renderer>',
      bottom: '<ytd-menu-service-item-renderer><svg><path d="M18.707 7.707a1 1 0 10-1.4"/></svg></ytd-menu-service-item-renderer>',
      guide: '<div id="guide-button">@</div>',
      clear: '<yt-searchbox><button class="ytSearchboxComponentClearButton">@</button></yt-searchbox>',
      menu: '<button aria-label="More actions">@</button>',
      later: '<yt-thumbnail-hover-overlay-toggle-actions-view-model><button aria-label="Watch later">@</button></yt-thumbnail-hover-overlay-toggle-actions-view-model>',
      queue: '<ytd-thumbnail-overlay-toggle-button-renderer><button aria-label="Add to queue">@</button></ytd-thumbnail-overlay-toggle-button-renderer>',
      dislike: '<dislike-button-view-model><button>@</button></dislike-button-view-model>',
      clipMenu: '<ytd-menu-service-item-renderer aria-label="Clip">@</ytd-menu-service-item-renderer>',
      clipRow: '<yt-list-item-view-model><button aria-label="Clip">@</button></yt-list-item-view-model>',
      clip: '<ytd-watch-metadata><button aria-label="Clip">@</button></ytd-watch-metadata>',
      save: '<reel-action-bar-view-model><a aria-label="Save">@</a></reel-action-bar-view-model>',
      play: '<yt-page-header-renderer><a aria-label="Play all">@</a></yt-page-header-renderer>',
      shuffle: '<ytd-playlist-header-renderer><button aria-label="Shuffle">@</button></ytd-playlist-header-renderer>',
      reorder: '<ytd-playlist-video-renderer><yt-icon id="reorder">@</yt-icon></ytd-playlist-video-renderer>',
      upvote: '<ytd-comment-engagement-bar><div id="like-button">@</div></ytd-comment-engagement-bar>',
      downvote: '<ytd-comment-engagement-bar><div id="dislike-button">@</div></ytd-comment-engagement-bar>',
      reply: '<ytd-button-renderer id="more-replies-sub-thread">@</ytd-button-renderer>',
    };
    await page.setContent(`<style>${theme}</style>
      <ytd-masthead>
        <yt-searchbox><button id="search-btn" class="ytSearchboxComponentSearchButton">${icon}</button></yt-searchbox>
        <div id="voice-search-button"><button id="mic-btn">${icon}</button></div>
        <div id="buttons">
          <button id="create-btn" aria-label="Create">${icon}</button>
          <ytd-notification-topbar-button-renderer><button id="notif-btn">${icon}</button></ytd-notification-topbar-button-renderer>
        </div>
      </ytd-masthead>
      <ytd-guide-renderer>
        <ytd-guide-entry-renderer active><a id="g-home" href="/">${icon}</a></ytd-guide-entry-renderer>
        <ytd-guide-entry-renderer><a id="g-shorts" title="Shorts">${icon}</a></ytd-guide-entry-renderer>
        <ytd-guide-entry-renderer><a id="g-subs" href="/feed/subscriptions">${icon}</a></ytd-guide-entry-renderer>
        <ytd-guide-entry-renderer><a id="g-history" href="/feed/history">${icon}</a></ytd-guide-entry-renderer>
        <ytd-guide-entry-renderer><a id="g-wl" href="/playlist?list=WL">${icon}</a></ytd-guide-entry-renderer>
        <ytd-guide-entry-renderer><a id="g-ll" href="/playlist?list=LL">${icon}</a></ytd-guide-entry-renderer>
        <ytd-guide-entry-renderer><a id="g-music" title="Music">${icon}</a></ytd-guide-entry-renderer>
        <ytd-guide-entry-renderer><a id="g-movies" href="/feed/storefront?bp=ogUCKAU%3D" title="Movies">${icon}</a></ytd-guide-entry-renderer>
        <ytd-guide-entry-renderer><a id="g-gaming" href="/gaming">${icon}</a></ytd-guide-entry-renderer>
        <ytd-guide-entry-renderer><a id="g-showmore" title="Show more">${icon}</a></ytd-guide-entry-renderer>
        <ytd-guide-entry-renderer><a id="g-premium" href="/premium">${icon}</a></ytd-guide-entry-renderer>
        <ytd-guide-entry-renderer><a id="g-labs" href="/labs">${icon}</a></ytd-guide-entry-renderer>
        <ytd-guide-entry-renderer><a id="g-settings" href="/account">${icon}</a></ytd-guide-entry-renderer>
        <ytd-guide-entry-renderer><a id="g-report" href="/reporthistory">${icon}</a></ytd-guide-entry-renderer>
      </ytd-guide-renderer>
      <ytd-multi-page-menu-renderer>
        <yt-multi-page-menu-section-renderer>
          <ytd-compact-link-renderer id="m-google"><a href="https://myaccount.google.com/"><div id="content-icon"><yt-icon>${icon}</yt-icon></div></a></ytd-compact-link-renderer>
          <ytd-compact-link-renderer id="m-switch" has-secondary><a><div id="content-icon"><yt-icon>${icon}</yt-icon></div><yt-icon id="right-icon">${icon}</yt-icon></a></ytd-compact-link-renderer>
          <ytd-compact-link-renderer id="m-signout"><a href="/logout"><div id="content-icon"><yt-icon>${icon}</yt-icon></div></a></ytd-compact-link-renderer>
        </yt-multi-page-menu-section-renderer>
        <yt-multi-page-menu-section-renderer>
          <ytd-compact-link-renderer id="m-studio"><a href="https://studio.youtube.com/"><div id="content-icon"><yt-icon>${icon}</yt-icon></div></a></ytd-compact-link-renderer>
          <ytd-compact-link-renderer id="m-purchases"><a href="/paid_memberships"><div id="content-icon"><yt-icon><svg><path d="M12 1C5.925 1 1 5.925 1 12"/></svg></yt-icon></div></a></ytd-compact-link-renderer>
        </yt-multi-page-menu-section-renderer>
        <yt-multi-page-menu-section-renderer>
          <ytd-compact-link-renderer id="m-data"><a href="https://myaccount.google.com/u/0/yourdata/youtube"><div id="content-icon"><yt-icon>${icon}</yt-icon></div></a></ytd-compact-link-renderer>
          <ytd-toggle-theme-compact-link-renderer id="m-appear"><div class="content-icon"><yt-icon id="primary-icon">${icon}</yt-icon></div></ytd-toggle-theme-compact-link-renderer>
          <ytd-compact-link-renderer id="m-keyboard"><div id="content-icon"><yt-icon><svg><path d="M21 4H3a2 2 0 00-2 2v12"/></svg></yt-icon></div></ytd-compact-link-renderer>
          <ytd-compact-link-renderer id="m-settings"><a href="/account"><div id="content-icon"><yt-icon>${icon}</yt-icon></div></a></ytd-compact-link-renderer>
        </yt-multi-page-menu-section-renderer>
      </ytd-multi-page-menu-renderer>
      <ytd-watch-metadata><div id="actions">
        <button id="w-share" aria-label="Share">${icon}</button>
        <button id="w-save" aria-label="Save to playlist">${icon}</button>
        <button id="w-dl" aria-label="Download">${icon}</button>
      </div></ytd-watch-metadata>
      <ytd-guide-renderer id="jp-locale">
        <ytd-guide-entry-renderer><a id="jp-shorts" title="ショート"><svg width="24" height="24"><path d="m13.467 1.19-8 4.7a5 5 0 00-.255 8.46"/></svg></a></ytd-guide-entry-renderer>
        <ytd-guide-entry-renderer><a id="jp-movies" title="映画"><svg width="24" height="24"><path d="M20 3H4a3 3 0 00-2.587 1.485"/></svg></a></ytd-guide-entry-renderer>
      </ytd-guide-renderer>
      <ytd-menu-popup-renderer>
        <ytd-menu-service-item-renderer id="p-queue"><svg width="24" height="24"><path d="M2 2.864v6.277a.5.5 0 00.748.434"/></svg></ytd-menu-service-item-renderer>
        <ytd-menu-navigation-item-renderer id="p-save"><svg width="24" height="24"><path d="M19 2H5a2 2 0 00-2 2v16.887"/></svg></ytd-menu-navigation-item-renderer>
        <ytd-menu-service-item-renderer id="p-share"><svg width="24" height="24"><path d="M10 3.158V7.51c-5.428.223"/></svg></ytd-menu-service-item-renderer>
      </ytd-menu-popup-renderer>
      <reel-action-bar-view-model>
        <button id="s-comments"><svg width="24" height="24"><path d="M1 6a4 4 0 014-4h14a4 4 0 014 4v10"/></svg></button>
        <button id="s-share"><svg width="24" height="24"><path d="M10 3.158V7.51c-5.428.223"/></svg></button>
        <button id="s-remix"><svg width="24" height="24"><path d="M10.564 1.095a11 11 0 00-9.189"/></svg></button>
      </reel-action-bar-view-model>
      ${Object.entries(actions).map(([id, html]) => `<div id="case-${id}">${html.replace('@', icon)}</div>`).join('')}
      <div id="movie_player"><button aria-label="More actions">${icon}</button></div>
      <div id="unrelated"><a href="/">${icon}</a></div>
      <svg id="spinner" role="progressbar"><path d="M0 0h1"/></svg>`);

    const ids = [
      '#search-btn', '#mic-btn', '#create-btn', '#notif-btn',
      '#g-home', '#g-shorts', '#g-subs', '#g-history', '#g-wl', '#g-ll',
      '#g-music', '#g-movies', '#g-gaming', '#g-showmore', '#g-premium', '#g-labs', '#g-settings', '#g-report',
      '#m-google #content-icon', '#m-switch #content-icon', '#m-signout #content-icon',
      '#m-studio #content-icon', '#m-purchases #content-icon', '#m-data #content-icon',
      '#m-appear #primary-icon', '#m-settings #content-icon',
      '#w-share', '#w-save', '#w-dl',
      '#jp-shorts', '#jp-movies',
      '#p-queue', '#p-save', '#p-share',
      '#s-share', '#s-remix', '#m-switch #right-icon', '#m-keyboard #content-icon', '#s-comments',
      ...Object.keys(actions).map(id => '#case-' + id),
    ];
    for (const id of ids) {
      const paint = await page.locator(`${id} svg`).evaluate(el => {
        const s = getComputedStyle(el);
        return {
          bg: s.backgroundImage,
          mask: s.maskImage,
          childOpacity: getComputedStyle(el.firstElementChild).opacity,
        };
      });
      assert(paint.bg !== 'none' || paint.mask !== 'none', `${id} must display a theme glyph`);
      assert.equal(paint.childOpacity, '0', `${id} must hide native SVG path`);
    }

    assert.equal(await page.locator('#m-purchases svg').evaluate(e => getComputedStyle(e).maskImage), 'none',
      'The shared circular path prefix must not replace the Purchases artwork with Help');

    // Movies uses masked filmstrip (common-video), not gold credit card background
    const moviesMask = await page.locator('#g-movies svg').evaluate(el => getComputedStyle(el).maskImage);
    assert.notEqual(moviesMask, 'none', 'Movies uses masked filmstrip glyph (common-video)');

    for (const id of ['#movie_player', '#unrelated']) {
      const paint = await page.locator(`${id} svg`).evaluate(el => [
        getComputedStyle(el).backgroundImage,
        getComputedStyle(el).maskImage,
        getComputedStyle(el.firstElementChild).opacity,
      ]);
      assert.deepEqual(paint, ['none', 'none', '1'], `${id} keeps native artwork`);
    }

    const masks = await page.locator('#case-upvote svg, #case-downvote svg, #s-comments svg, #m-keyboard svg').evaluateAll(es => es.map(e => getComputedStyle(e).maskImage));
    assert.equal(new Set(masks).size, 4, 'Like, dislike, comments and keyboard have distinct silhouettes');
    assert.equal(await page.locator('#spinner path').evaluate(el => getComputedStyle(el).opacity), '1', 'Progress spinner keeps native artwork');

    console.log(`PASS: control-icons (${ids.length} themed controls verified, unrelated & spinners preserved)`);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
