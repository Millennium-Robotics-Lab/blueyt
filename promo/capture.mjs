import { chromium } from "../tests/helpers/browser.cjs";
import { theme } from "./theme.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch();
try {
  const p = await browser.newPage({
    viewport: { width: 1550, height: 1050 },
    locale: "en-US",
    deviceScaleFactor: 3,
  });
  await p.goto("https://www.youtube.com/watch?v=aqz-KE-bpKQ&hl=en", {
    waitUntil: "domcontentloaded",
  });
  const like = p
    .locator("ytd-watch-metadata like-button-view-model button:visible")
    .first();
  await like.waitFor({ timeout: 30000 });
  await p.waitForTimeout(4600);
  await p.context().setOffline(true);
  await p.evaluate(() => {
    document.querySelectorAll("video").forEach((v) => v.pause());
    const m = document.querySelector("ytd-watch-metadata");
    m.querySelector("h1").textContent =
      "Coastal Express  /  A summer by the sea";
    m.querySelector("#channel-name").textContent = "Ocean Lines";
    m.querySelector("#owner-sub-count").textContent = "12K subscribers";
    const av = m.querySelector("#avatar");
    av.replaceChildren();
    av.style.cssText =
      "width:40px;height:40px;background:linear-gradient(155deg,#00bcea 48%,white 49% 55%,#1578bd 56%);border-radius:50%";
    m.querySelector("#description").textContent =
      "Coastal Express  ·  Music from Blue Archive";
  });
  await p.addStyleTag({
    content: `#movie_player > * {visibility:hidden!important} #movie_player{background:#09233c!important} #secondary, ytd-comments, #related {visibility:hidden!important} ytd-watch-metadata #avatar img {visibility:hidden!important}`,
  });
  const sheet = await p.addStyleTag({ content: theme("light") });
  await p.evaluate(() => document.fonts.ready);
  const bounds = await p.locator("#movie_player").first().boundingBox();
  const meta = await p.locator("ytd-watch-metadata").first().boundingBox();
  const target = await like.boundingBox();
  console.log({ bounds, meta, target });
  const clip = {
    x: 0,
    y: Math.round(meta.y) - 422,
    width: Math.floor(bounds.x * 2 + bounds.width),
    height: 622,
  };
  const center = { x: target.x + 24, y: target.y + target.height / 2 - clip.y };
  const crop = {
    x: Math.floor(center.x) - 56,
    y: Math.floor(center.y) - 56,
    width: 140,
    height: 112,
  };
  const shots = "public/shots/";
  const take = async (name) => {
    await p.waitForTimeout(400);
    await p.screenshot({ clip, path: shots + name + ".png" });
  };
  await take("light");
  for (const mode of ["light", "dark"]) {
    if (mode === "dark") {
      await like.evaluate((el) => el.setAttribute("aria-pressed", "false"));
      await sheet.evaluate((el, css) => (el.textContent = css), theme("dark"));
      await take("dark");
    }
    const anims = await like.evaluate((el) => {
      el.setAttribute("aria-pressed", "true");
      getComputedStyle(el, "::before").scale;
      const a = document.getAnimations().filter((a) => a.effect.target === el);
      a.forEach((x) => {
        x.pause();
        x.currentTime = 0;
      });
      return a.map((x) => [x.transitionProperty, x.effect.pseudoElement]);
    });
    console.log(anims);
    assert(anims.some((x) => x[0] === "scale"));
    for (let i = 0; i <= 30; i++) {
      await like.evaluate((el, i) => {
        document
          .getAnimations()
          .filter((a) => a.effect.target === el)
          .forEach((a) => (a.currentTime = (i * 1000) / 30));
      }, i);
      if (i === 8)
        assert(
          await like.evaluate((e) => {
            const s = getComputedStyle(e, "::after");
            return (
              s.width === "72px" &&
              s.backgroundImage.includes("svg+xml") &&
              getComputedStyle(e.closest("ytd-menu-renderer")).overflow ===
                "visible"
            );
          }),
        );
      await p.screenshot({
        clip: { ...crop, y: crop.y + clip.y },
        path: shots + (mode === "light" ? "day" : "like") + i + ".png",
      });
    }
  }
  fs.writeFileSync(
    "layout.json",
    JSON.stringify(
      { clip, center, crop, player: { ...bounds, y: bounds.y - clip.y } },
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
