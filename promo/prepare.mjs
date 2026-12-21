import fs from "node:fs";
fs.mkdirSync("public", { recursive: true });
if (
  fs.existsSync("../scripts/action-icons.mjs") &&
  fs.existsSync("../assets/facets-light.svg")
) {
  for (const file of [
    "like-heart.svg",
    "like-sparkles.svg",
    "facets-light.svg",
    "facets-dark.svg",
    "fonts/exo-2-latin-wght-italic.woff2",
    "fonts/exo-2-latin-wght-normal.woff2",
    "fonts/LICENSE",
  ])
    fs.copyFileSync("../assets/" + file, "public/" + file.split("/").pop());
  const paths = Object.fromEntries(
    [
      ...fs
        .readFileSync("../scripts/action-icons.mjs", "utf8")
        .matchAll(/^  (\w+): '(M[^']+)'/gm),
    ].map((m) => [m[1], m[2]]),
  );
  fs.writeFileSync("icons.json", JSON.stringify(paths));
}
// The standalone source archive includes the finished stereo excerpt.
if (!fs.existsSync("public/score.wav"))
  throw new Error("Run node music.mjs to prepare the Blue Archive audio.");
