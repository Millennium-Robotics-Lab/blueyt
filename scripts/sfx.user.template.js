// ==UserScript==
// @name         Blue Archive · Schale YouTube UI SFX
// @namespace    local.blueyt.schale
// @version      1.0.0
// @description  Optional Blue Archive UI sound effects (touch, back, affection heart, confirm, MomoTalk) for YouTube controls, sourced from official Blue Archive client assets.
// @author       krisspy
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @grant        GM_registerMenuCommand
// @run-at       document-idle
// ==/UserScript==

(() => {
  'use strict';

  const CLIPS = __SFX_DATA_JSON__;
  const STORAGE_KEY = 'blueyt-sfx-muted';
  const VOLUME = 0.28;

  let ctx = null;
  const buffers = new Map();
  let muted = (() => {
    try { return localStorage.getItem(STORAGE_KEY) === '1'; } catch { return false; }
  })();

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
    return ctx;
  }

  function decodeBase64(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes.buffer;
  }

  async function play(name) {
    if (muted || !CLIPS[name]) return;
    const audio = ensureContext();
    if (!audio) return;
    if (audio.state === 'suspended') {
      try { await audio.resume(); } catch { return; }
    }
    let buf = buffers.get(name);
    if (!buf) {
      try {
        buf = await audio.decodeAudioData(decodeBase64(CLIPS[name]).slice(0));
        buffers.set(name, buf);
      } catch {
        return;
      }
    }
    const source = audio.createBufferSource();
    const gain = audio.createGain();
    gain.gain.value = VOLUME;
    source.buffer = buf;
    source.connect(gain);
    gain.connect(audio.destination);
    source.start();
    window.__blueytLastSfx = { name, at: Date.now() };
  }

  function classifyTarget(target) {
    if (!target || typeof target.closest !== 'function') return null;
    // Never intercept clicks inside the video player canvas/controls.
    if (target.closest('#movie_player, .html5-video-player')) return null;

    const likeBtn = target.closest('like-button-view-model button');
    if (likeBtn) {
      // Play affection heart when transitioning from unliked to liked.
      return likeBtn.getAttribute('aria-pressed') === 'true' ? 'back' : 'heart';
    }
    if (target.closest('ytd-subscribe-button-renderer button, #subscribe-button-shape button, ytd-watch-metadata #actions button[aria-label^="Save" i]')) {
      return 'confirm';
    }
    if (target.closest('ytd-commentbox #submit-button button, ytd-comment-dialog-renderer #submit-button button, yt-live-chat-message-input-renderer #send-button button')) {
      return 'momotalk';
    }
    if (target.closest('yt-icon-button#back-button, button[aria-label="Close" i], #cancel-button button')) {
      return 'back';
    }
    if (target.closest('ytd-guide-entry-renderer a, ytd-mini-guide-entry-renderer a, yt-chip-cloud-chip-renderer, chip-shape button, tp-yt-paper-tab, yt-tab-shape')) {
      return 'touch';
    }
    return null;
  }

  document.addEventListener('click', event => {
    const clip = classifyTarget(event.target);
    if (clip) void play(clip);
  }, { capture: true, passive: true });

  if (typeof GM_registerMenuCommand === 'function') {
    GM_registerMenuCommand('Toggle BlueYT UI SFX mute', () => {
      muted = !muted;
      try { localStorage.setItem(STORAGE_KEY, muted ? '1' : '0'); } catch {}
    });
  }
})();
