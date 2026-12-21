import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { resolve } from "node:path";

// KARUT, Connected Sky. Keep the first 16 bars at their recorded speed.
const input =
  process.argv[2] ??
  resolve(
    homedir(),
    "Resources/audio/music/BA/tracks/011-connected-sky/original.ogg",
  );
const hash = createHash("sha256").update(readFileSync(input)).digest("hex");
if (hash !== "c73402707160ddd0572752f33019acb6a5dab6581fe1ad55ad14de774828710b")
  throw new Error("Expected the catalog recording of Connected Sky (011)");
execFileSync(
  "ffmpeg",
  [
    "-v",
    "error",
    "-y",
    "-i",
    input,
    "-vn",
    "-af",
    "atrim=end=30,volume=-2dB,afade=t=in:d=0.012,afade=t=out:st=28.87:d=1.13:curve=hsin",
    "-ar",
    "48000",
    "-c:a",
    "pcm_s24le",
    "public/score.wav",
  ],
  { stdio: "inherit" },
);
