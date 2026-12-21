// Original 24-unit silhouettes. Use currentColor so the same cutouts work on
// thumbnail overlays, white playlist buttons, and either appearance mode.
const paths = {
  add: 'M11 3h4l-1 7h8l-.5 4h-8l-1 7h-4l1-7H2l.5-4h7.5z',
  remove: 'M3 5h6V2h6v3h6v2H3zm2 4h14l-1 12H6zm4 2v8h2v-8zm4 0v8h2v-8z',
  mutedPlay: 'M2 4l2-2 18 18-2 2-6-6-7 4v-11zm6 9v3l2-1zM9 4l11 7-3 2z',
  pause: 'M6 4h5L9 20H4zm9 0h5l-2 16h-5z',
  top: 'M3 3h18v3H3zm0 15 9-10 9 10h-5l-4-5-4 5z',
  bottom: 'M3 21h18v-3H3zM3 6l9 10 9-10h-5l-4 5-4-5z',
  edit: 'M3 16 15 4l5 5L8 21H3zm14-14 2-2 5 5-2 2z',
  block: 'M12 1a11 11 0 1 0 0 22 11 11 0 1 0 0-22zm0 3a8 8 0 1 0 0 16 8 8 0 1 0 0-16zM6 10.5h12v3H6z',
  skip: 'M12 1a11 11 0 1 0 0 22 11 11 0 1 0 0-22zm0 3a8 8 0 1 0 0 16 8 8 0 1 0 0-16zM4 7l2-2 14 12-2 2z',
  external: 'M9 3h12v12h-3V8L5 21l-2-2L16 6H9z',
  guide: 'M4 4h18l-1 3H3zm-1 6h18l-1 3H2zm-1 6h13l-1 3H1zm15 0h3l-1 3h-3z',
  close: 'M4 6l2-2 6 6 6-6 2 2-6 6 6 6-2 2-6-6-6 6-2-2 6-6z',
  more: 'M12 2l2.6 2.6L12 7.2 9.4 4.6zm0 7.4 2.6 2.6-2.6 2.6L9.4 12zm0 7.4 2.6 2.6L12 22l-2.6-2.6z',
  keyboard: 'M3 4h18l2 2v12l-2 2H3l-2-2V6zm0 2v12h18V6zm2 2h2v2H5zm4 0h2v2H9zm4 0h2v2h-2zm4 0h2v2h-2zM5 11h2v2H5zm4 0h2v2H9zm4 0h2v2h-2zm4 0h2v2h-2zM7 14.5h10v2H7z',
  back: 'M18 4h-5l-8 8 8 8h5l-8-8z',
  verified: 'M12 1l9.5 5.5v11L12 23 2.5 17.5v-11zM5 12l5 5 9-9-2-2-7 7-3-3z',
  check: 'M2 12l3-3 5 5L20 4l3 3-13 13z',
  link: 'M9 6l3-3a6 6 0 0 1 9 9l-3 3-2-2 3-3a3.5 3.5 0 1 0-5-5l-3 3zm6 12-3 3a6 6 0 0 1-9-9l3-3 2 2-3 3a3.5 3.5 0 1 0 5 5l3-3zM7 15l8-8 2 2-8 8z',
  next: 'M6 4h5l8 8-8 8H6l8-8z',
  chat: 'M4 3h16l2 2v11l-2 2h-8l-6 4v-4H4l-2-2V5zm2 5v2h12V8zm0 4v2h8v-2z',
  reply: 'M2 11l9-8v5c7 0 11 4 11 13-3-5-6-7-11-7v5z',
  heart: 'M12 21C8 18 1 13 1 8a6 6 0 0 1 11-3A6 6 0 0 1 23 8c0 5-7 10-11 13zm0-3C16 15 20.5 11 20.5 8c0-4-5-5-8.5 1C8.5 3 3.5 4 3.5 8c0 3 4.5 7 8.5 10Z',
  loved: 'M12 21C8 18 1 13 1 8a6 6 0 0 1 11-3A6 6 0 0 1 23 8c0 5-7 10-11 13Z',
  dislike: 'M10 20C6 17 1 13 1 8a6 6 0 0 1 10-4L7 12h5zm3 1 4-11h-6l4-7c4-2 8 1 8 5 0 5-6 10-10 13Z',
  clock: 'M12 1a11 11 0 1 1 0 22 11 11 0 1 1 0-22zm0 2.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17zM11 6h2.5v5.5l4 2.5-1.4 2.2-5.1-3.3z',
  queue: 'M3 4h19l-1 3H2zm-1 6h11l-1 3H1zm-1 6h9l-1 3H0zm15-6 8 5.5-8 5.5z',
  play: 'M4 4l13 8-13 8zm14 1h3v14h-3z',
  shuffle: 'M2 5h5l3 4-1.6 2L6 8H2zm0 11h4l8-11h3V2l6 4.5-6 4.5V8h-2L7 19H2zm10-1 2-2.5 2 3.5h1v-3l6 4.5-6 4.5v-3h-3z',
  drag: 'M6 4h4v4H6zm8 0h4v4h-4zm-8 6h4v4H6zm8 0h4v4h-4zm-8 6h4v4H6zm8 0h4v4h-4z',
  clip: 'M5 2a4 4 0 1 0 2 7.5L10 12l-3 2.5a4 4 0 1 0 2 2L22 5V2L12 10 9 7a4 4 0 0 0-4-5zm0 2a2 2 0 1 1 0 4 2 2 0 1 1 0-4zm0 12a2 2 0 1 1 0 4 2 2 0 1 1 0-4zm9-2 2-2 6 6v4z',
  save: 'M5 2h14l1 2v18l-8-5-8 5V4zm1.5 2.5v13L12 14l5.5 3.5v-13z',
  saved: 'M5 2h14l1 2v18l-8-5-8 5V4z',
  up: 'M4 17h5l3-4 3 4h5L12 7z',
  views: 'M1 12Q12-3 23 12 12 27 1 12zm6 0a5 5 0 1 0 10 0 5 5 0 1 0-10 0zm2.5 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0z',
  down: 'M4 7h5l3 4 3-4h5l-8 10z',
  person: 'M12 2a5 5 0 1 1 0 10 5 5 0 1 1 0-10zM2 21l2-6 5-2 3 4 3-4 5 2 2 6z',
};

const rail = ':is(ytd-reel-video-renderer #actions, reel-action-bar-view-model, ytd-reel-player-overlay-renderer)';
const playlist = ':is(ytd-playlist-header-renderer, ytd-playlist-sidebar-renderer, yt-page-header-renderer, yt-page-header-view-model)';
const reactions = ':is(ytd-comment-action-buttons-renderer, ytd-comment-view-model, ytd-comment-renderer, ytd-comment-engagement-bar)';
const overlay = ':is(yt-thumbnail-hover-overlay-toggle-actions-view-model, ytd-thumbnail-overlay-toggle-button-renderer)';
const item = ':is(yt-list-item-view-model, ytd-menu-service-item-renderer)';
const controls = {
  add: ['chip-shape button:has(path[d^="M12 3a1 1 0 00-1 1v7H4a"])', 'button[aria-label="Custom feed" i]', 'button[aria-label="Create new playlist" i]'],
  remove: [`${item}:has(path[d^="M19 3h-4V2a1"])`, 'button[aria-label="Clear all watch history" i]'],
  mutedPlay: ['yt-thumbnail-badge-view-model:has(path[d^="M2.81,2.81L1.39,4.22"])'],
  pause: ['button[aria-label="Pause watch history" i]'],
  top: [`${item}:has(path[d^="M5 8h14a1 1 0 100-2H5"])`],
  bottom: [`${item}:has(path[d^="M18.707 7.707a1 1 0 10-1.4"])`],
  edit: ['ytd-compact-link-renderer #content-icon:has(path[d^="m17.232 2.354"])'],
  block: [`${item}:has(path[d*="Zm4 8H8a1 1 0 000 2h8"])`],
  skip: [`${item}:has(path[d*="018.246 12.605L4.755"])`],
  external: ['ytd-ad-slot-renderer button:has(path[d^="M19 5H8a1 1 0 000 2h7.586"])'],
  guide: ['#guide-button'],
  close: ['yt-searchbox .ytSearchboxComponentClearButton', 'yt-searchbox button:has(path[d^="M17.293 5.293"])', 'ytd-searchbox #clear-button'],
  more: ['ytd-guide-entry-renderer #endpoint:has(path[d^="M6 10a2 2 0"])', 'button:has(path[d^="M12 4a2 2 0 100 4"], path[d^="M6 10a2 2 0 100 4"])', 'ytd-menu-renderer > yt-icon-button#button', 'button:is([aria-label="More actions" i],[aria-label="Action menu" i])'],
  person: ['yt-content-metadata-view-model .ytIconWrapperHost:has(path[d^="M15 4c-.455"])', ':is(ytd-masthead,ytd-guide-signin-promo-renderer) a:is([aria-label="Sign in" i],[href*="ServiceLogin"])'],
  keyboard: ['ytd-multi-page-menu-renderer #content-icon:has(path[d^="M21 4H3a2 2 0 00-2 2v12"])'],
  back: ['button[aria-label="Previous" i]', 'ytd-multi-page-menu-renderer #back-button'],
  // Only restyle the existing verification mark, never infer it from the channel.
  verified: [':is(yt-page-header-renderer, yt-content-metadata-view-model, yt-metadata-badge-renderer) div:has(> svg path[d*="Zm5.707 7.293a1 1 0 010 1.414L"][d^="M12 1C5.925"])'],
  check: ['ytd-multi-page-menu-renderer #content-icon:has(path[d^="M19.793 5.793"])'],
  link: ['yt-attribution-view-model .ytIconWrapperHost:has(path[d^="M9 18c.226"])'],
  next: ['button[aria-label="Next" i]', 'ytd-multi-page-menu-renderer :is(#right-icon,#secondary-icon)'],
  chat: ['ytd-multi-page-menu-renderer #content-icon:has(path[d^="M19 2H5a4 4 0 00-4 4v10"])', `${rail} button:has(path[d^="M1 6a4 4 0 014-4h14"])`, `${rail} button[aria-label^="View" i][aria-label*="comment" i]`],
  heart: ['ytd-watch-metadata like-button-view-model button', `${rail} like-button-view-model button`, `${reactions} #like-button`],
  loved: [`${reactions} #like-button button[aria-pressed="true"]`, 'ytd-creator-heart-renderer :is(#hearted,#hearted-border)'],
  dislike: ['dislike-button-view-model button', 'ytd-watch-metadata button[aria-label^="Dislike" i]', `${reactions} #dislike-button`, `${rail} button[aria-label^="Dislike" i]`],
  reply: ['ytd-comment-replies-renderer #more-replies', '#more-replies-sub-thread', `${reactions} #reply-button-end`],
  clock: [`${item}:has(path[d*="v5.565l.485.292"])`, `${overlay} :is(button,yt-icon):has(path[d^="M12 1C5.925"])`, `${overlay} [aria-label="Watch later" i]`],
  queue: ['yt-thumbnail-view-model div:has(> svg path[d^="M8 7.697"])', `${overlay} :is(button,yt-icon):has(path[d^="M2 2.864"])`, `${overlay} [aria-label="Add to queue" i]`],
  clip: [':is(ytd-menu-service-item-renderer,yt-list-item-view-model)[aria-label="Clip" i]', 'ytd-watch-metadata [aria-label="Clip" i]', ':is(ytd-menu-service-item-renderer,yt-list-item-view-model):has([aria-label="Clip" i])'],
  play: [`${playlist} :is(a,button):is([aria-label="Play all" i],:has(path[d^="M5 4.623"]))`, 'thumbnail-hover-overlay-view-model:has(path[d^="M5 4.623"])'],
  shuffle: [`${playlist} :is(a,button)[aria-label^="Shuffle" i]`, 'ytd-playlist-sidebar-primary-info-renderer #shuffle-button'],
  drag: ['ytd-playlist-video-renderer :is(#reorder,#reorder-button,#drag-handle)'],
  save: [`:is(${rail},${playlist}) :is(a,button):is([aria-label^="Save" i],:has(path[d^="M19 2H5a2 2 0 00-2 2v16"]))`],
  saved: [`:is(${rail},${playlist}) :is(a,button)[aria-pressed="true"][aria-label*="Save" i]`],
  views: ['yt-content-metadata-view-model :is(span,div):has(> svg path[d^="M5 4.623v14.755"])'],
  up: ['#expander-collapser-icon:has(path[d^="M5.293 15.207"])', 'ytd-shorts #navigation-button-up', 'ytd-comment-replies-renderer #less-replies'],
  down: [':is(chip-shape, #expander-collapser-icon, ytd-browse button) .ytIconWrapperHost:has(path[d^="M18.707 8.793"])', 'ytd-subscription-notification-toggle-button-renderer-next .ytIconWrapperHost:has(path[d^="M18.707 8.793"])', 'ytd-shorts #navigation-button-down', 'ytd-search button:has(path[d^="M18.707 8.793"])', 'chip-shape button:has(path[d^="M18.707 8.793"])'],
};

export function actionIconCSS() {
  return Object.entries(controls).map(([name, targets]) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill-rule="evenodd" d="${paths[name]}"/></svg>`;
    // Some watch pages render a 48px Lottie canvas inside a 24px icon.
    const animated = name === 'heart'
      ? 'ytd-watch-metadata like-button-view-model button yt-animated-icon:has(lottie-component), '
      : '';
    return `  ${animated}:where(${targets.join(', ')}) svg:not(#movie_player *, .html5-video-player *, ytd-player *, [role="progressbar"], [aria-live] *, lottie-component *) {
    background: currentColor !important;
    mask: url("data:image/svg+xml,${encodeURIComponent(svg)}") center / contain no-repeat !important;
    & > :is(path,g,circle,rect,polygon,polyline,ellipse,line,use,ytd-lottie-player,lottie-component) { opacity: 0 !important; }
  }`;
  }).join('\n');
}
