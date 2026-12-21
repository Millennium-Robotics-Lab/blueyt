import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { configure } = require('./usercss-config.cjs');

const root = new URL('../', import.meta.url);
const css = configure(readFileSync(new URL('blue-archive-youtube.user.css', root), 'utf8'));
const theme = css.slice(css.indexOf('{', css.indexOf('@-moz-document')) + 1, css.lastIndexOf('}'));

const icon = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.3l1-4.6v-.3c0-.4-.2-.8-.4-1.1L14.2 1 7.6 7.6C7.2 8 7 8.5 7 9v10c0 1.1.9 2 2 2h9c.8 0 1.5-.5 1.8-1.2l3-7.1c.1-.2.1-.5.1-.7v-2z" fill="currentColor"/></svg>';

const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>BlueYT · Affection Like Animation Demo</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font: 15px/1.6 system-ui, sans-serif; padding: 48px 24px; }
  ytd-watch-metadata { display: block; max-width: 640px; margin: 0 auto; background: var(--ba-glass-strong); border: 1px solid var(--ba-line); border-radius: 12px; padding: 28px; }
  .row { display: flex; gap: 16px; align-items: center; margin-top: 20px; }
  button { display: inline-flex; align-items: center; gap: 10px; padding: 10px 18px; border-radius: 20px; border: 1px solid var(--ba-line); background: var(--ba-paper); color: var(--ba-ink); cursor: pointer; }
</style>
<style>${theme}</style>
<body>
<ytd-watch-metadata>
  <h1>BlueYT Affection Heart Demo</h1>
  <p>Click the Like button to replay the Blue Archive affection heart burst. Already-liked buttons stay still on mount.</p>
  <div id="actions" class="row">
    <like-button-view-model>
      <button id="demo-like" class="ytSpecButtonShapeNextTonal" type="button" aria-pressed="false" aria-label="Like">
        <span class="ytSpecButtonShapeNextIcon">${icon}</span>
        <span class="count">98</span>
      </button>
    </like-button-view-model>
    <like-button-view-model>
      <button id="already-liked" class="ytSpecButtonShapeNextTonal" type="button" aria-pressed="true" aria-label="Unlike">
        <span class="ytSpecButtonShapeNextIcon">${icon}</span>
        <span class="count">842</span>
      </button>
    </like-button-view-model>
  </div>
</ytd-watch-metadata>
<script>
  document.addEventListener('click', e => {
    const btn = e.target.closest('like-button-view-model button');
    if (!btn) return;
    const liked = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', String(liked));
    const c = btn.querySelector('.count');
    c.textContent = Number(c.textContent) + (liked ? 1 : -1);
  });
</script>
</body>
</html>`;

writeFileSync(new URL('like-animation.html', root), html);
console.log('Built like-animation.html');
