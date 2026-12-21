import { configure } from "../scripts/usercss-config.cjs";
import { actionIconCSS } from "../scripts/action-icons.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
const raw = fs.readFileSync("../blue-archive-youtube.user.css", "utf8");
export function theme(mode) {
  const s = configure(raw, { "ba-mode": mode });
  const css = s.slice(
    s.indexOf("{", s.indexOf("@-moz-document")) + 1,
    s.lastIndexOf("}"),
  );
  const safe =
    css.slice(
      0,
      css.lastIndexOf("/*", css.indexOf("Blueicons Control Glyphs")),
    ) +
    actionIconCSS() +
    css.slice(
      css.lastIndexOf(
        "/*",
        css.indexOf("Live Chat (MomoTalk Pink / SCHALE Cyan)"),
      ),
    );
  assert(!safe.includes("image/webp") && safe.includes("--ba-like-heart"));
  return safe;
}
