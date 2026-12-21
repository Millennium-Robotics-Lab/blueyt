import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Img,
  Sequence,
  registerRoot,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Icons } from "./Icons";
import paths from "./icons.json";
import { Coast } from "./Coast";
const box = (left, top, width, height) => ({
  position: "absolute",
  left,
  top,
  width,
  height,
});
const row = { display: "flex", alignItems: "center", justifyContent: "center" };
const ease = (f, a, b) => {
  let x = Math.min(1, Math.max(0, (f - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
const navy = "#263e57",
  cyan = "#00b9ec";
function Icon({ id, size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path fill="currentColor" fillRule="evenodd" d={paths[id]} />
    </svg>
  );
}
function Back({ dark }) {
  return (
    <AbsoluteFill
      style={{
        background: dark
          ? "radial-gradient(ellipse at 70% 0%,#235277,#101e31 70%)"
          : "linear-gradient(132deg,#c4eaff,#f4fcff 48%,#addefa)",
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            "url(" +
            staticFile("facets-" + (dark ? "dark" : "light") + ".svg") +
            ")",
          backgroundSize: "480px 416px",
          opacity: 0.78,
        }}
      />
    </AbsoluteFill>
  );
}
function Brand() {
  const f = useCurrentFrame(),
    p = ease(f, 0, 14);
  return (
    <AbsoluteFill style={{ ...row, color: "#e1edf8" }}>
      <Back dark />
      {[650, 850, 1070].map((r, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: r,
            height: r,
            border: "2px solid #ffffff22",
            borderRadius: "50%",
            transform: "scale(" + (p * 0.14 + 0.86 + f * 0.001) + ")",
          }}
        />
      ))}
      <div
        style={{
          textAlign: "center",
          transform: `translateY(${(1 - p) * 42}px) scale(${0.92 + p * 0.08 + f * 0.00065})`,
        }}
      >
        <div style={{ fontSize: 25, letterSpacing: 7, fontWeight: 700 }}>
          UNOFFICIAL FAN THEME
        </div>
        <div
          style={{
            ...row,
            fontStyle: "italic",
            fontSize: 218,
            fontWeight: 900,
            letterSpacing: -11,
            lineHeight: 1.18,
          }}
        >
          <span style={{ color: "#67d5f4" }}>Blue</span>YT
          <div
            style={{
              transform: "rotate(-12deg)",
              color: cyan,
              marginLeft: 24,
              ...row,
            }}
          >
            <Icon id="play" size={130} />
          </div>
        </div>
        <div
          style={{
            height: 7,
            background:
              "linear-gradient(100deg,#01bbee 90%,transparent 90% 91%,#01bbee 91% 95%,transparent 95% 96%,#01bbee 96%)",
            transform: "scaleX(" + p + ")",
          }}
        />
        <div
          style={{
            marginTop: 33,
            fontSize: 36,
            fontWeight: 600,
            opacity: ease(f, 5, 18),
          }}
        >
          Blue Archive-inspired Stylus theme for YouTube
        </div>
      </div>
    </AbsoluteFill>
  );
}
import layout from "./layout.json";
const { clip, center, crop, player } = layout;
const shot = (name) => staticFile("shots/" + name + ".png");
const W = clip.width,
  H = (W * 9) / 16;
function Capture({ dark, f }) {
  const typed = [6, 11, 15, 19, 25, 30].filter((t) => f >= t).length;
  const reveal = ease(f, 362, 392);
  const edge = -200 + reveal * (W + 400);
  const bar = (56 * W) / 1270;
  const open = ease(f, 49, 75);
  const y = ((H - bar) / 2) * (1 - open);
  return (
    <AbsoluteFill
      style={{
        clipPath: dark
          ? `polygon(0 0,${edge + 150}px 0,${edge - 150}px 100%,0 100%)`
          : undefined,
      }}
    >
      <Back dark={dark} />
      <div
        style={{
          ...box(0, bar + 10 + (1 - open) * H, W, H),
          overflow: "hidden",
        }}
      >
        <Img
          src={shot(dark ? "dark" : "light")}
          style={box(0, 0, W, clip.height)}
        />
        {f >= 315 && (
          <Img
            src={shot((dark ? "like" : "day") + Math.min(30, f - 315))}
            style={box(crop.x, crop.y, crop.width, crop.height)}
          />
        )}
        <div
          style={{
            ...box(player.x, 0, player.width, player.y + player.height),
            overflow: "hidden",
            borderRadius: "14px",
            background: "#19559c",
          }}
        >
          <Coast frame={f} />
        </div>
      </div>
      <div
        style={{
          ...box(0, y, W, bar),
          overflow: "hidden",
          boxShadow: "0 5px 22px #002d541c",
        }}
      >
        <Img src={shot(dark ? "night" : "home" + typed)} width={W} />
      </div>
    </AbsoluteFill>
  );
}
function Demo({ offset = 0 }) {
  const f = useCurrentFrame() + offset;
  const zoom = ease(f, 190, 242),
    detail = ease(f, 263, 296);
  const pull = ease(f, 346, 362);
  const t = ease(f, 0, 31) - ease(f, 45, 70);
  const left = ease(f, 96, 132) * (1 - zoom);
  const scale =
    1 + 3.8 * t + 1.51 * left + (1 - pull) * (2.22 * zoom + 3.25 * detail);
  const cx =
    W / 2 -
    240 * t -
    (1 - zoom) * (W / 2 - W / (2 * (1 + 1.51 * ease(f, 96, 132)))) +
    (1 - pull) * ((931 - W / 2) * zoom + (center.x + 24 - 931) * detail);
  const cy = Math.min(
    H - H / (2 * scale),
    H / 2 +
      191 * left +
      (1 - pull) * ((center.y + (56 * W) / 1270 + 10 - H / 2) * zoom),
  );
  const move = ease(f, 274, 310),
    leave = ease(f, 318, 342);
  const px = center.x + 98 * (1 - move) + 63 * leave + 4;
  const py = center.y + (56 * W) / 1270 + 10 + 46 * (1 - move) + 43 * leave + 5;
  return (
    <AbsoluteFill style={{ background: navy }}>
      <div
        style={{
          ...box(960, 540, W, H),
          transformOrigin: "0 0",
          transform: `scale(${(scale * 1920) / W}) translate(${-cx}px,${-cy}px)`,
        }}
      >
        {f < 392 && <Capture f={f} dark={false} />}
        {f >= 362 && <Capture f={f} dark />}
        {f > 270 && f < 345 && (
          <svg
            style={{
              ...box(px, py, 13, 16),
              opacity: ease(f, 275, 290) - leave,
              transform:
                "scale(" + (1 - 0.25 * Math.exp(-(((f - 315) / 2) ** 2))) + ")",
              transformOrigin: "top left",
              filter: "drop-shadow(0 1px 1px #00244488)",
            }}
            viewBox="0 0 52 58"
          >
            <path
              d="M4 4L45 32L26 34L16 51Z"
              fill="white"
              stroke="#142b49"
              strokeWidth="4"
            />
          </svg>
        )}
      </div>
    </AbsoluteFill>
  );
}
function Film() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: "Exo" }}>
      <style>
        {["normal", "italic"]
          .map(
            (s) =>
              "@font-face{font-family:Exo;font-style:" +
              s +
              ";font-weight:100 900;src:url(" +
              staticFile("exo-2-latin-wght-" + s + ".woff2") +
              ")}",
          )
          .join("")}
      </style>
      <Sequence durationInFrames={108} name="YouTube captures">
        <Demo />
      </Sequence>
      <Sequence from={108} durationInFrames={325} name="Custom icons">
        <Icons Back={Back} />
      </Sequence>
      <Sequence from={433} durationInFrames={379} name="Watch and Like">
        <Demo offset={106} />
      </Sequence>
      <Sequence from={812} name="Signature">
        <Brand />
      </Sequence>
      {[108, 433, 812].map((cut) =>
        [0, 1, 2].map((i) => (
          <div
            key={cut + i}
            style={{
              ...box(
                -2650 + 4960 * ease(f, cut - 20 + i * 3, cut + 14 + i * 3),
                0,
                2370,
                1080,
              ),
              background: (cut === 812
                ? ["#00b9ec", "#204662", "#10253e"]
                : ["#00b9ec", "#fff", "#a5eeff"])[i],
              transform: "skewX(-16deg)",
            }}
          />
        )),
      )}
      <Audio src={staticFile("score.wav")} />
    </AbsoluteFill>
  );
}
registerRoot(() => (
  <Composition
    id="BlueYT"
    component={Film}
    durationInFrames={900}
    fps={30}
    width={1920}
    height={1080}
  />
));
