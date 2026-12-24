import { actionIconCSS } from './action-icons.mjs';
import { readFileSync } from 'node:fs';

// Guide entries exist in both the expanded drawer (ytd-guide-entry-renderer)
// and collapsed left rail (ytd-mini-guide-entry-renderer).
// Pair href/title selectors with locale-independent SVG path[d^="..."] selectors
// so non-English YouTube locales get identical Blueicons coverage.
const guideEntry = selector => [
  `ytd-guide-entry-renderer :is(${selector})`,
  `ytd-mini-guide-entry-renderer :is(${selector})`,
];
const guideByPath = prefix => [
  `ytd-guide-entry-renderer:has(path[d^="${prefix}"])`,
  `ytd-mini-guide-entry-renderer:has(path[d^="${prefix}"])`,
];

// Account / Create / Settings dropdown rows inside ytd-multi-page-menu-renderer.
// Scope strictly to the left #content-icon / #primary-icon to keep submenu arrows separate.
const menuLeft = selector => `${selector} :is(#content-icon, .content-icon, #primary-icon)`;

// Video 3-dot popup menu rows (ytd-menu-popup-renderer / tp-yt-iron-dropdown).
const popupRow = prefix => [
  `ytd-menu-popup-renderer :is(ytd-menu-service-item-renderer, ytd-menu-navigation-item-renderer, ytd-menu-service-item-download-renderer):has(path[d^="${prefix}"])`,
  `tp-yt-iron-dropdown yt-list-item-view-model:has(path[d^="${prefix}"])`,
];

const navigationIcons = [
  ['common-home-blue', [...guideEntry('a[href="/"], a[title="Home" i]'), ...guideByPath('m11.485 2.143-8 4.8')]],
  ['common-play-circle', [...guideEntry('a[href^="/shorts"], a[title="Shorts" i]'), ...guideByPath('m13.467 1.19-8 4.7')]],
  ['common-profile-flag', [...guideEntry('a[href="/feed/subscriptions"], a[title="Subscriptions" i]'), ...guideByPath('M18 1H6a2 2 0 00-2 2h16')]],
  ['common-id-book', [...guideEntry('a[href="/feed/you"], a[href="/feed/library"], a[title="You" i]'), ...guideByPath('M12 1C5.925 1 1 5.925 1 12s4.925 11').map(s => s + ':not(:has(a[href*="list=WL"], a[href="/feed/downloads"]))')]],
  ['common-icon-cardshop-history', [...guideEntry('a[href="/feed/history"], a[title="History" i]'), ...guideByPath('M8.76 1.487a11 11 0 11-7.54')]],
  ['common-list-tablet', guideEntry('a[href="/feed/playlists"], a[title="Playlists" i]')],
  ['common-book-seal', guideEntry('a[href*="studio.youtube.com"], a[title="Your videos" i]')],
  ['combat-time-icon', guideEntry('a[href="/playlist?list=WL"], a[title="Watch later" i]')],
  ['common-heart-pink', guideEntry('a[href="/playlist?list=LL"], a[title="Liked videos" i]')],
  ['common-folder-download', guideEntry('a[href="/feed/downloads"], a[title="Downloads" i]')],
  ['common-starting-skill', guideEntry('a[href="/feed/clips"], a[title="Your clips" i]')],
  ['common-trend-up', guideEntry('a[href="/feed/trending"], a[title="Trending" i]')],
  ['common-shopping-bag', guideEntry('a[href="/channel/UCkYQyvc_i9hXEo4xic9Hh2g"], a[title="Shopping" i]')],
  ['common-music', [...guideEntry('a[href="/channel/UC-9-kyTW8ZkZNDHQJ6FgpwQ"], a[href^="https://music.youtube.com"], a[title="Music" i], a[title="YouTube Music" i]'), ...guideByPath('M11 2.766v10.99'), ...guideByPath('M12,6.25c3.17,0,5.75,2.58')]],
  // Movies uses the filmstrip-with-play-triangle glyph (common-video).
  ['common-video', ['yt-content-metadata-view-model .ytIconWrapperHost:has(path[d^="M21 3H3a2 2 0 00-2 2v14"])']],
  ['common-video', [...guideEntry('a[href^="/feed/storefront"], a[title="Movies" i], a[title="Movies & TV" i], a[title="Films" i]'), ...guideByPath('M20 3H4a3 3 0 00-2.587 1.485')]],
  ['battle-pass-live', guideEntry('a[href="/channel/UC4R8DWoMoI7CAwX8_LjQHig"], a[title="Live" i]')],
  ['common-gamepad', [...guideEntry('a[href="/playables"], a[href="/gaming"], a[title="Gaming" i]'), ...guideByPath('M15.97 2.615 12 4.998')]],
  ['common-megaphone-blue', guideEntry('a[href="/channel/UCYfdidRxbB8Qhf0Nx7ioOYw"], a[title="News" i]')],
  ['common-trophy-pixel', guideEntry('a[href="/channel/UCEgdi0XIXXZ-qJOFPf4JSKw"], a[title="Sports" i]')],
  ['common-open-book', guideEntry('a[href^="/feed/courses"], a[title="Courses" i], a[title="Learning" i]')],
  ['common-school-icon-voice-mail', guideEntry('a[href="/podcasts"], a[title="Podcasts" i]')],
  ['common-crystal', [...guideEntry('a[href="/premium"], a[title="YouTube Premium" i]'), ...guideByPath('M21.58,7.19c-0.23-0.86')]],
  ['common-student-halo', [...guideEntry('a[href^="https://www.youtubekids.com"], a[title="YouTube Kids" i]'), ...guideByPath('M22.64,13.2c-0.01-1.04')]],
  ['common-icon-bulb', [...guideEntry('a[href="/labs"], a[title="YouTube Labs" i]'), ...guideByPath('M14.877 8.315a.679.679')]],
  ['card-game-chevron-down', [
    'ytd-guide-entry-renderer:has(path[d^="M18.707 8.793a1 1 0 00-1.414 0L12 14"])',
    'ytd-guide-entry-renderer a[title="Show more" i]',
  ]],
  ['common-chevron-up', [
    'ytd-guide-entry-renderer:has(path[d^="M5.293 15.207a1 1 0 001.414 0L12 9.9"])',
    'ytd-guide-entry-renderer a[title="Show less" i]',
  ]],
  ['common-gear-silver', [...guideEntry('a[href="/account"], a[title="Settings" i]'), ...guideByPath('M12.844 1h-1.687')]],
  ['common-flag', [...guideEntry('a[href="/reporthistory"], a[title="Report history" i]'), ...guideByPath('m4 2.999-.146.073')]],
  ['common-help-square', guideEntry('a[title="Help" i]')],
  ['common-speech-rounded', [...guideEntry('a[title="Send feedback" i]'), ...guideByPath('M19 2H5a4 4 0 00-4 4v10')]],
];

const accountAndCreateMenuIcons = [
  // Google Account
  ['common-id-book', [
    menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer:has(a[href*="myaccount.google.com"]:not([href*="yourdata"]))'),
  ]],
  // Switch account
  ['common-profile-cards-pink', [
    menuLeft('ytd-multi-page-menu-renderer yt-multi-page-menu-section-renderer:has(a[href*="myaccount.google.com"]:not([href*="yourdata"])) ytd-compact-link-renderer[has-secondary]'),
  ]],
  // Family Center
  ['card-game-party-blue', [
    menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer:has(a[href*="families.google.com"], a[href*="familycenter"])'),
  ]],
  // Sign out
  ['common-door-return', [
    menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer:has(a[href="/logout"], a[href^="/logout?"])'),
  ]],
  // YouTube Studio
  ['common-book-seal', [
    menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer:has(a[href*="studio.youtube.com"]:not([href*="upload"]))'),
  ]],
  // Create menu: Upload video / Go live / Create post
  ['combat-video-camera', [
    menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer:has(a[href*="upload"])'),
  ]],
  ['battle-pass-live', [
    menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer:has(a[href*="livestreaming"])'),
  ]],
  ['common-speech-rounded', [
    menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer:has(a[href*="/community"])'),
  ]],
  // Purchases and memberships
  ['common-sparkle-coin', [
    menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer:has(a[href*="/paid_memberships"])'),
  ]],
  // Your data in YouTube
  ['common-shield-blue', [
    menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer:has(a[href*="yourdata/youtube"])'),
    menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer:has(#content-icon path[d^="M21 4.3 12 1 3 4.3"])'),
  ]],
  // Appearance
  ['combat-sun-glow', [
    menuLeft('ytd-multi-page-menu-renderer ytd-toggle-theme-compact-link-renderer'),
  ]],
  // Display language
  ['common-face-speak', [
    menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer:has(#content-icon path[d^="M10 2.5a1 1 0 00-2 0V4H2"])'),
  ]],
  // Restricted Mode
  ['common-profile-settings', [
    menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer:has(#content-icon path[d^="M11 2a5 5 0 110 10"])'),
  ]],
  // Location
  ['card-game-map-pin', [
    menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer[has-secondary]:has(#content-icon path[d^="M12 1C5.925 1 1 5.925"])'),
  ]],
  // Settings
  ['common-gear-silver', [
    menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer:has(a[href="/account"])'),
    menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer:has(#content-icon path[d^="M12.844 1h-1.687"])'),
  ]],
  ['common-flag', [menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer:has(a[href="/reporthistory"], #content-icon path[d^="m4 2.999-.146.073"])')]],
  // Help
  ['common-help-square', [
    menuLeft('ytd-multi-page-menu-renderer ytd-compact-link-renderer:not([has-secondary]):not(:has(a[href*="/paid_memberships"])):has(#content-icon path[d^="M12 1C5.925 1 1 5.925"])'),
  ]],
];

// Video 3-dot menus & Shorts action rail (locale-independent SVG paths).
const popupAndShortsIcons = [
  ['common-list-tablet', popupRow('M2 2.864v6.277')],
  // Playlist rows use native outline/filled bookmarks to show membership.
  ['sns-bookmark', popupRow('M19 2H5a2 2 0 00-2 2v16.887').map(row =>
    row + ':not(.ytContextualSheetLayoutContentContainer *)')],
  ['common-share-curved', [
    'yt-page-header-renderer :is(a,button):has(path[d^="M10 3.158V7.51"])',
    ...popupRow('M10 3.158V7.51c-5.428'),
    'ytd-reel-video-renderer #actions button:has(path[d^="M10 3.158V7.51c-5.428"])',
    'reel-action-bar-view-model button:has(path[d^="M10 3.158V7.51c-5.428"])',
  ]],
  ['common-crystal', popupRow('M21.5 4H4.492l3.334')],
  ['common-music', ['yt-content-metadata-view-model div:has(> svg path[d^="M9.03 2.242"][d*="2.75"])', 'yt-thumbnail-badge-view-model:has(path[d^="M5.5 1.383V6.88"])']],
  ['common-play-circle', [':is(ytd-rich-shelf-renderer, ytd-reel-shelf-renderer) #icon:has(path[d^="m19.45,3.88"])', 'yt-shelf-header-layout div:has(> svg path[d^="m19.45,3.88"])', ':is(yt-thumbnail-badge-view-model, ytd-thumbnail-overlay-time-status-renderer .ytBadgeShapeIcon):has(path[d^="m13.974 2.052"])']],
  ['common-flag', popupRow('m4 2.999-.146.073')],
  ['common-starting-skill', [
    'ytd-reel-video-renderer #actions button:has(path[d^="M10.564 1.095a11 11 0 00-9.189"])',
    'reel-action-bar-view-model button:has(path[d^="M10.564 1.095a11 11 0 00-9.189"])',
  ]],
];

const mastheadAndActionIcons = [
  ['common-profile-cards-pink', ['ytd-browse button[aria-label="Switch account" i]']],
  ['common-gear-silver', ['ytd-browse a[aria-label="Manage all history" i]']],
  ['common-search', [
    'ytd-browse button[aria-label="Search watch history" i]',
    'ytd-expandable-tab-renderer #icon-button',
    'yt-searchbox button.ytSearchboxComponentSearchButton',
    'ytd-searchbox button#search-icon-legacy',
  ]],
  ['common-school-icon-voice-mail', [
    'ytd-masthead #voice-search-button button',
    'yt-badge-view-model .ytBadgeShapeIcon:has(path[d^="M19.4.2a1 1 0 00-.2 1.4"])',
  ]],
  ['conquest-alert-blue', [
    'ytd-masthead ytd-notification-topbar-button-renderer button',
    'ytd-subscription-notification-toggle-button-renderer-next yt-icon:has(path[d^="M16 19a4 4 0 11-8 0"])',
  ]],
  ['combat-video-camera', [
    'ytd-masthead ytd-topbar-menu-button-renderer button[aria-label="Create" i]',
    'ytd-masthead #buttons button[aria-label="Create" i]',
  ]],
  ['common-filter', [
    'ytd-search-sub-menu-renderer #filter-button button',
    'ytd-search-header-renderer #filter-button button',
  ]],
  ['common-icon-order', [
    'ytd-comments-header-renderer #sort-menu button',
    'ytd-comments-header-renderer #sort-menu #label-icon',
  ]],
  ['common-share-curved', [
    'ytd-watch-metadata #actions button[aria-label="Share" i]',
    'ytd-watch-metadata #actions button:has(path[d^="M10 3.158V7.51c-5.428"])',
  ]],
  ['sns-bookmark', [
    'ytd-watch-metadata #actions button[aria-label^="Save" i]',
    'ytd-watch-metadata #actions button:has(path[d^="M19 2H5a2 2 0 00-2 2v16.887"])',
  ]],
  ['common-folder-download', [
    ...popupRow('M12 2a1 1 0 00-1 1v11.586'),
    'ytd-watch-metadata #actions button[aria-label="Download" i]',
  ]],
];

// White-silhouette Blueicons glyphs rendered as crisp alpha masks that follow
// currentColor (automatically turning BA gold on active navy tabs!).
const maskCurrent = new Set([
  'common-video',
  'common-play-circle',
  'common-icon-cardshop-history',
  'common-starting-skill',
  'common-trend-up',
  'common-music',
  'common-gamepad',
  'common-trophy-pixel',
  'common-open-book',
  'common-school-icon-voice-mail',
  'common-student-halo',
  'common-icon-bulb',
  'card-game-chevron-down',
  'common-chevron-up',
  'common-flag',
  'common-help-square',
  'common-speech-rounded',
  'card-game-map-pin',
  'common-filter',
  'common-icon-order',
  'common-search',
  'combat-video-camera',
  'common-share-curved',
]);

export function controlIconCSS(root) {
  const iconBox = 'svg:not([role="progressbar"], [role="progressbar"] svg, [aria-live] svg)';
  const emptyHost = '.ytIconWrapperHost:not(:has(svg))';
  const rules = [
    ...navigationIcons,
    ...accountAndCreateMenuIcons,
    ...popupAndShortsIcons,
    ...mastheadAndActionIcons,
  ].map(([asset, controls]) => {
    const svgs = controls.map(control => `${control} ${iconBox}`);
    const hosts = controls.map(control => `${control} ${emptyHost}`);
    const image = readFileSync(new URL(`assets/control-icons/${asset}.webp`, root));
    const url = `url("data:image/webp;base64,${image.toString('base64')}")`;
    const selector = [...svgs, ...hosts].join(',\n  ');
    const background = maskCurrent.has(asset)
      ? `  ${selector} { background: currentColor !important; mask: ${url} center / contain no-repeat !important; -webkit-mask: ${url} center / contain no-repeat !important; }`
      : asset === 'sns-bookmark'
        ? `  ${selector} { background: ${url} center / contain no-repeat !important; filter: drop-shadow(0 0 0.8px light-dark(#263e57b3, transparent)) !important; }`
        : `  ${selector} { background: ${url} center / contain no-repeat !important; }`;
    return { svgs, background };
  });

  // Preserve YouTube's SVG layout box and accessible button; hide only native vector paths.
  const svgArtwork = ':where(path, g, circle, rect, polygon, polyline, ellipse, line, use)';
  const children = rules.flatMap(({ svgs }) => svgs.map(svg => `  ${svg} > ${svgArtwork}`)).join(',\n');

  return [
    ...rules.map(({ background }) => background),
    actionIconCSS(),
    `${children} { opacity: 0 !important; }`,
  ].join('\n');
}
