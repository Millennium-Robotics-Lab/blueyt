import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { configure } = require('./usercss-config.cjs');

const root = new URL('../', import.meta.url);
const rawCss = readFileSync(new URL('blue-archive-youtube.user.css', root), 'utf8');
const extractTheme = overrides => {
  const css = configure(rawCss, overrides);
  const start = css.indexOf('{', css.indexOf('@-moz-document')) + 1;
  return css.slice(start, css.lastIndexOf('}'));
};

const themeLight = extractTheme({ 'ba-mode': 'light' });
const themeDark = extractTheme({ 'ba-mode': 'dark' });

const svgBox = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 4h16v16H4z" fill="currentColor"/></svg>';

const guideItems = [
  ['Home', '/', true],
  ['Shorts', '/shorts', false],
  ['Subscriptions', '/feed/subscriptions', false],
  ['You', '/feed/you', false],
  ['History', '/feed/history', false],
  ['Playlists', '/feed/playlists', false],
  ['Watch later', '/playlist?list=WL', false],
  ['Liked videos', '/playlist?list=LL', false],
  ['Music', '/channel/UC-9-kyTW8ZkZNDHQJ6FgpwQ', false],
  ['Gaming', '/gaming', false],
  ['Live', '/channel/UC4R8DWoMoI7CAwX8_LjQHig', false],
  ['Settings', '/account', false],
];

const chips = ['All', 'Blue Archive OST', 'Millennium Seminar', 'SCHALE Briefings', 'Live', 'Anime PVs', 'Strategy', 'Music'];

const videos = [
  ['Blue Archive · 5th Anniversary Memorial PV (Full HD)', 'Blue Archive Official', '1.4M views · 2 days ago', '03:48', 72, 'linear-gradient(135deg,#1d5d8c,#5fd3f7)'],
  ['Unwelcome School (Piano & Synth Arrangement)', 'Millennium Sound Lab', '428K views · 1 week ago', '04:12', 35, 'linear-gradient(135deg,#2b4362,#74b8e8)'],
  ['SCHALE Field Office Ambient Study Mix · 1 Hour', 'Arona Desk Radio', '192K views · 3 weeks ago', '59:40', 100, 'linear-gradient(135deg,#0f3557,#38a8d8)'],
  ['Total Assault Tactical Breakdown · Insane Clear Guide', 'Seminar Analytics', '86K views · 5 days ago', '14:25', 18, 'linear-gradient(135deg,#193b5c,#67d5f4)'],
];

const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Blue Archive · Schale for YouTube · Illustrative Specimen</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font: 14px/1.45 "Roboto", "Noto Sans", system-ui, sans-serif; }
  a { color: inherit; text-decoration: none; }
  button, input { font: inherit; }
  button { cursor: pointer; }
  ytd-masthead {
    position: sticky; top: 0; z-index: 40; display: flex; align-items: center;
    justify-content: space-between; gap: 16px; height: 56px; padding: 0 20px;
  }
  .start, .center, .end { display: flex; align-items: center; gap: 12px; }
  .center { flex: 1; max-width: 580px; }
  yt-searchbox { display: flex; flex: 1; }
  .ytSearchboxComponentInputBox { flex: 1; display: flex; align-items: center; border-radius: 20px 0 0 20px; padding: 0 14px; height: 38px; }
  .ytSearchboxComponentInput { width: 100%; border: 0; background: transparent; outline: none; }
  .ytSearchboxComponentSearchButton { width: 52px; height: 38px; border-radius: 0 20px 20px 0; display: grid; place-items: center; }
  #voice-search-button button, ytd-notification-topbar-button-renderer button, #buttons button {
    width: 38px; height: 38px; border-radius: 50%; border: 0; background: transparent;
    display: grid; place-items: center; position: relative;
  }
  .yt-spec-icon-badge-shape__badge {
    position: absolute; top: 3px; right: 2px; min-width: 16px; height: 16px;
    border-radius: 99px; font-size: 10px; font-weight: 700; display: grid; place-items: center; padding: 0 4px;
  }
  .mode-switch {
    padding: 6px 12px; border-radius: 6px; border: 1px solid var(--ba-line);
    background: var(--ba-surface); color: var(--ba-ink); font-size: 12px; font-weight: 700;
  }
  .shell { display: grid; grid-template-columns: 224px minmax(0, 1fr); min-height: calc(100dvh - 56px); }
  ytd-guide-renderer { padding: 12px 10px; display: flex; flex-direction: column; gap: 4px; }
  ytd-guide-entry-renderer a {
    display: flex; align-items: center; gap: 14px; padding: 8px 12px; font-size: 13.5px;
  }
  ytd-guide-entry-renderer svg { width: 22px; height: 22px; flex-shrink: 0; }
  .main-col { display: flex; flex-direction: column; min-width: 0; }
  ytd-feed-filter-chip-bar-renderer #chips-wrapper {
    display: flex; gap: 8px; padding: 12px 24px; overflow-x: auto;
  }
  yt-chip-cloud-chip-renderer button { padding: 6px 13px; font-size: 13px; white-space: nowrap; }
  .feed-grid {
    display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; padding: 20px 24px 8px;
  }
  ytd-rich-item-renderer #content { display: flex; flex-direction: column; gap: 10px; }
  .thumb {
    position: relative; aspect-ratio: 16/9; border-radius: 8px; overflow: hidden;
    display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 800; letter-spacing: .04em;
  }
  .duration {
    position: absolute; right: 8px; bottom: 10px; padding: 2px 6px; border-radius: 4px;
    background: rgba(8, 19, 32, 0.82); color: #fff; font-size: 11px; font-weight: 700;
  }
  ytd-thumbnail-overlay-resume-playback-renderer {
    position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: rgba(255,255,255,0.28);
  }
  ytd-thumbnail-overlay-resume-playback-renderer #progress { height: 100%; }
  #video-title { font-weight: 700; font-size: 14px; line-height: 1.35; }
  #metadata-line { font-size: 12px; margin-top: 3px; }

  .watch-section {
    display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 20px; padding: 16px 24px 32px;
  }
  #movie_player {
    position: relative; aspect-ratio: 16/9; border-radius: 12px; overflow: hidden;
    background: linear-gradient(135deg, #0b1c2e 0%, #163b5e 52%, #246894 100%);
    display: flex; flex-direction: column; justify-content: flex-end;
  }
  .player-hero {
    position: absolute; inset: 0; display: grid; place-items: center; color: #eaf7ff; text-align: center;
    font-size: 24px; font-weight: 800; letter-spacing: .02em;
  }
  .player-hero small { display: block; font-size: 12px; font-weight: 500; opacity: .78; margin-top: 6px; }
  .ytp-chrome-bottom { padding: 10px 14px 12px; background: linear-gradient(transparent, rgba(0,0,0,0.75)); position: relative; z-index: 2; }
  .ytp-progress-bar { height: 5px; border-radius: 3px; background: rgba(255,255,255,0.28); position: relative; margin-bottom: 8px; }
  .ytp-play-progress { width: 58%; height: 100%; border-radius: 3px; }
  .ytp-scrubber-button { position: absolute; left: 58%; top: 50%; width: 13px; height: 13px; border-radius: 50%; transform: translate(-50%,-50%); }
  .ytp-time-display { font-size: 12px; }

  ytd-watch-metadata { display: block; margin-top: 14px; }
  ytd-watch-metadata h1 { margin: 0 0 12px; font-size: 19px; }
  .meta-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
  .channel-bar { display: flex; align-items: center; gap: 12px; }
  .avatar { width: 38px; height: 38px; border-radius: 50%; background: var(--ba-accent-soft); color: var(--ba-accent); display: grid; place-items: center; font-weight: 800; border: 1px solid var(--ba-line); }
  #actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  button.ytSpecButtonShapeNextFilled { padding: 9px 18px; }
  button.ytSpecButtonShapeNextTonal { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 18px; }
  button.ytSpecButtonShapeNextTonal svg { width: 20px; height: 20px; }
  #description { padding: 14px 16px; }
  ytd-comments { display: block; }
  ytd-commentbox { display: flex; gap: 10px; align-items: center; margin-top: 12px; }
  #contenteditable-root { flex: 1; padding: 8px 0; border-bottom: 1px solid var(--ba-line); }

  yt-live-chat-renderer { display: flex; flex-direction: column; height: 100%; min-height: 460px; }
  yt-live-chat-header-renderer { display: flex; align-items: center; justify-content: space-between; padding: 12px 14px; font-weight: 700; }
  #item-scroller { flex: 1; padding: 8px 0; display: flex; flex-direction: column; gap: 4px; }
  yt-live-chat-text-message-renderer { display: flex; gap: 8px; font-size: 13px; }
  yt-live-chat-message-input-renderer { padding: 10px 12px; font-size: 12.5px; color: var(--ba-muted); }

  @media (max-width: 1120px) { .feed-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .watch-section { grid-template-columns: 1fr; } }
  @media (max-width: 720px) { .shell { grid-template-columns: 1fr; } ytd-guide-renderer { display: none; } }
</style>
<style id="ba-theme">${themeLight}</style>
<body>
<ytd-app>
  <ytd-masthead role="banner">
    <div class="start">
      <ytd-topbar-logo-renderer>
        <a id="logo" href="/" title="YouTube Home" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;font-size:17px;">
          <span id="logo-icon"><svg width="28" height="20" viewBox="0 0 28 20" aria-hidden="true"><path fill="#FF0033" d="M27.4 3.1A3.5 3.5 0 0 0 24.9.6C22.7 0 14 0 14 0S5.3 0 3.1.6A3.5 3.5 0 0 0 .6 3.1C0 5.3 0 10 0 10s0 4.7.6 6.9a3.5 3.5 0 0 0 2.5 2.5C5.3 20 14 20 14 20s8.7 0 10.9-.6a3.5 3.5 0 0 0 2.5-2.5C28 14.7 28 10 28 10s0-4.7-.6-6.9Z"/><path fill="#fff" d="M11.2 14.3 18.5 10l-7.3-4.3v8.6Z"/></svg></span>
          <span>YouTube</span><sup id="country-code" style="font-size:10px;">SCHALE</sup>
        </a>
      </ytd-topbar-logo-renderer>
    </div>
    <div class="center">
      <yt-searchbox role="search">
        <div class="ytSearchboxComponentInputBox">
          <input class="ytSearchboxComponentInput" placeholder="Search Kivotos archives & videos..." aria-label="Search">
        </div>
        <button class="ytSearchboxComponentSearchButton" aria-label="Search">${svgBox}</button>
      </yt-searchbox>
      <div id="voice-search-button"><button aria-label="Search with your voice">${svgBox}</button></div>
    </div>
    <div class="end">
      <button class="mode-switch" id="toggle-mode" type="button">Switch to Dark</button>
      <div id="buttons" style="display:flex;gap:8px;align-items:center;">
        <button aria-label="Create">${svgBox}</button>
        <ytd-notification-topbar-button-renderer>
          <button aria-label="Notifications">${svgBox}<span class="yt-spec-icon-badge-shape__badge">3</span></button>
        </ytd-notification-topbar-button-renderer>
      </div>
    </div>
  </ytd-masthead>

  <div class="shell">
    <ytd-guide-renderer>
      ${guideItems.map(([title, href, active]) => `<ytd-guide-entry-renderer ${active ? 'active' : ''}><a id="endpoint" class="yt-simple-endpoint" href="${href}" title="${title}">${svgBox}<span class="title">${title}</span></a></ytd-guide-entry-renderer>`).join('\n      ')}
    </ytd-guide-renderer>

    <div class="main-col">
      <ytd-feed-filter-chip-bar-renderer>
        <div id="chips-wrapper">
          ${chips.map((label, i) => `<yt-chip-cloud-chip-renderer ${i === 0 ? 'selected class="iron-selected"' : ''}><chip-shape><button class="ytChipShapeChip ${i === 0 ? 'ytChipShapeActive' : ''}" type="button">${label}</button></chip-shape></yt-chip-cloud-chip-renderer>`).join('')}
        </div>
      </ytd-feed-filter-chip-bar-renderer>

      <div class="feed-grid">
        ${videos.map(([title, channel, meta, dur, prog, grad]) => `
        <ytd-rich-item-renderer>
          <div id="content">
            <div class="thumb" style="background:${grad}">
              <span>SCHALE ARCHIVE</span>
              <span class="duration">${dur}</span>
              <ytd-thumbnail-overlay-resume-playback-renderer><div id="progress" style="width:${prog}%"></div></ytd-thumbnail-overlay-resume-playback-renderer>
            </div>
            <div>
              <div id="video-title">${title}</div>
              <ytd-channel-name>${channel}</ytd-channel-name>
              <div id="metadata-line">${meta}</div>
            </div>
          </div>
        </ytd-rich-item-renderer>`).join('')}
      </div>

      <div class="watch-section">
        <div>
          <div id="movie_player" class="html5-video-player">
            <div class="player-hero"><div>Blue Archive · Kivotos Briefing<small>Video frames remain 100% unfiltered · BA Lesson EXP progress bar</small></div></div>
            <div class="ytp-chrome-bottom">
              <div class="ytp-progress-bar"><div class="ytp-play-progress"></div><div class="ytp-scrubber-button"></div></div>
              <div class="ytp-time-display">02:14 / 03:48 · HD 1080p60</div>
            </div>
          </div>
          <ytd-watch-metadata>
            <div id="title"><h1>Blue Archive · Schale Broadcast Test &amp; Affection Like Demo</h1></div>
            <div class="meta-row">
              <div class="channel-bar">
                <div class="avatar">BA</div>
                <div>
                  <div style="font-weight:700;">Schale Operations Desk</div>
                  <div id="metadata-line">1.28M subscribers</div>
                </div>
                <ytd-subscribe-button-renderer>
                  <yt-button-shape id="subscribe-button-shape">
                    <button class="ytSpecButtonShapeNextHost ytSpecButtonShapeNextFilled" type="button"><span>Subscribe</span></button>
                  </yt-button-shape>
                </ytd-subscribe-button-renderer>
              </div>
              <div id="actions">
                <segmented-like-dislike-button-view-model>
                  <like-button-view-model>
                    <button id="demo-like" class="ytSpecButtonShapeNextTonal" type="button" aria-pressed="false" aria-label="Like this video">
                      <span class="ytSpecButtonShapeNextIcon">${svgBox}</span>
                      <span id="like-count">42.1K</span>
                    </button>
                  </like-button-view-model>
                </segmented-like-dislike-button-view-model>
                <button class="ytSpecButtonShapeNextTonal" type="button" aria-label="Share">${svgBox}<span>Share</span></button>
                <button class="ytSpecButtonShapeNextTonal" type="button" aria-label="Save to playlist">${svgBox}<span>Save</span></button>
                <button class="ytSpecButtonShapeNextTonal" type="button" aria-label="Download">${svgBox}<span>Download</span></button>
              </div>
            </div>
            <div id="description" class="ytd-watch-metadata">
              <strong>1,428,900 views · Dec 16, 2026</strong><br>
              Layered Shittim crystal facets canvas (zero photo wallpaper, zero flat pure color), Blueicons glyphs, academy accent presets, and MomoTalk live chat. Click <strong>Like</strong> above to trigger the Blue Archive affection heart burst!
              <a href="#schale">#BlueArchive</a> <a href="#blueyt">#BlueYT</a>
            </div>
          </ytd-watch-metadata>
          <ytd-comments>
            <ytd-comments-header-renderer><div id="count"><strong>248 Comments</strong></div></ytd-comments-header-renderer>
            <ytd-commentbox>
              <div class="avatar">S</div>
              <div id="contenteditable-root" contenteditable="true">Leave a note for Sensei...</div>
              <div id="submit-button"><button class="ytSpecButtonShapeNextFilled" type="button"><span>Comment</span></button></div>
            </ytd-commentbox>
          </ytd-comments>
        </div>

        <ytd-live-chat-frame>
          <yt-live-chat-app>
            <yt-live-chat-renderer>
              <yt-live-chat-header-renderer>
                <div id="primary-content"><span id="title">Live chat</span></div>
                <span>● LIVE</span>
              </yt-live-chat-header-renderer>
              <div id="item-scroller">
                <yt-live-chat-text-message-renderer><span id="author-name">Yuuka</span><span id="message">Sensei, please check the budget before subscribing to more channels!</span></yt-live-chat-text-message-renderer>
                <yt-live-chat-text-message-renderer><span id="author-name">Arona</span><span id="message">Welcome back, Sensei! Shittim crystal surfaces are online.</span></yt-live-chat-text-message-renderer>
                <yt-live-chat-text-message-renderer><span id="author-name">Shiroko</span><span id="message">Nn. The cyan progress bar looks clean.</span></yt-live-chat-text-message-renderer>
                <yt-live-chat-text-message-renderer><span id="author-name">Hoshino</span><span id="message">Uhe~ Dark mode is really easy on the eyes for late-night streams.</span></yt-live-chat-text-message-renderer>
              </div>
              <yt-live-chat-message-input-renderer>Say something in MomoTalk Live Chat...</yt-live-chat-message-input-renderer>
            </yt-live-chat-renderer>
          </yt-live-chat-app>
        </ytd-live-chat-frame>
      </div>
    </div>
  </div>
</ytd-app>
<script>
  const LIGHT = ${JSON.stringify(themeLight)};
  const DARK = ${JSON.stringify(themeDark)};
  let dark = new URLSearchParams(location.search).get('mode') === 'dark';
  const styleEl = document.getElementById('ba-theme');
  const toggleBtn = document.getElementById('toggle-mode');
  function applyMode() {
    styleEl.textContent = dark ? DARK : LIGHT;
    toggleBtn.textContent = dark ? 'Switch to Light' : 'Switch to Dark';
  }
  applyMode();
  toggleBtn.addEventListener('click', () => { dark = !dark; applyMode(); });
  document.getElementById('demo-like').addEventListener('click', e => {
    const btn = e.currentTarget;
    const next = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', String(next));
  });
</script>
</body>
</html>`;

writeFileSync(new URL('specimen.html', root), html);
console.log('Built specimen.html');
