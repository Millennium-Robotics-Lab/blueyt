import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
const ease = (t, a, b) => {
  const x = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
function Panel({ name, width, left, top, focus, delay }) {
  const f = useCurrentFrame(),
    entry = ease(f, delay, delay + 24);
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width,
        borderRadius: 20,
        overflow: "hidden",
        opacity: entry,
        transform: `translateY(${(1 - entry) * 120}px)`,
        boxShadow: "0 14px 45px #14538825,0 0 0 3px white",
      }}
    >
      <Img
        src={staticFile("shots/" + name + ".png")}
        style={{ display: "block", width: "100%" }}
      />
      <AbsoluteFill
        style={{ background: "#e2f5ff", opacity: 0.38 * (1 - focus) }}
      />
    </div>
  );
}
export function Icons({ Back }) {
  const f = useCurrentFrame(),
    right = ease(f, 89, 127),
    down = ease(f, 196, 238),
    end = ease(f, 255, 286);
  const z = 1 + 0.14 * ease(f, 25, 62) + 0.04 * down + 0.04 * end;
  const x = (1 - down) * (166 * ease(f, 25, 62) - 320 * right);
  const y = -30 * ease(f, 25, 62) - 755 * down - 30 * end;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Back />
      <div
        style={{
          position: "absolute",
          width: 1920,
          height: 1080,
          transform: `translate(${x}px,${y}px) scale(${z})`,
        }}
      >
        <Panel
          name="guide"
          width={548}
          left={317}
          top={280}
          delay={8}
          focus={1 - right}
        />
        <Panel
          name="menu"
          width={680}
          left={923}
          top={280}
          delay={15}
          focus={1 - ease(f, 25, 62) + right - down}
        />
        <Panel
          name="more"
          width={548}
          left={317}
          top={1020}
          delay={30}
          focus={down}
        />
        <Panel
          name="settings"
          width={680}
          left={923}
          top={1065}
          delay={37}
          focus={down}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 0,
          width: 1920,
          height: 252,
          background: "linear-gradient(#e2f6ff 40%,#e2f6ffed 70%,transparent)",
          opacity: 1 - down,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "100%",
          top: 60,
          textAlign: "center",
          fontWeight: 850,
          fontStyle: "italic",
          letterSpacing: -4,
          fontSize: 104,
          color: "#263e57",
          opacity: ease(f, 0, 16) * (1 - down),
          transform: `translateY(${(1 - ease(f, 0, 20)) * 25}px)`,
        }}
      >
        Custom <span style={{ color: "#009dd4", marginLeft: 12 }}>icons</span>
      </div>
    </AbsoluteFill>
  );
}
