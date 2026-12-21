import { chromium } from "../tests/helpers/browser.cjs";
import { theme } from "./theme.mjs";
const b = await chromium.launch();
try {
  const p = await b.newPage({
    viewport: { width: 1270, height: 715 },
    deviceScaleFactor: 2,
    locale: "en-US",
  });
  await p.goto("https://www.youtube.com/?hl=en", {
    waitUntil: "domcontentloaded",
  });
  const input = p.locator('input[name="search_query"]:visible').first();
  await input.waitFor();
  await p.waitForTimeout(3000);
  await p.context().setOffline(true);
  const style = await p.addStyleTag({ content: theme("light") });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(600);
  console.log(await input.boundingBox());
  for (const [i, s] of [
    "",
    "B",
    "Bl",
    "Blu",
    "Blue",
    "BlueY",
    "BlueYT",
  ].entries()) {
    await input.evaluate((e, s) => (e.value = s), s);
    await p.screenshot({ path: "public/shots/home" + i + ".png" });
  }
  await style.evaluate((e, s) => (e.textContent = s), theme("dark"));
  await p.waitForTimeout(500);
  await p.screenshot({ path: "public/shots/night.png" });
} finally {
  await b.close();
}
