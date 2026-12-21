import React from "react";
import { useCurrentFrame } from "remotion";
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
export function Coast({ frame }) {
  const f = frame;
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 1500 610"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#2177e0" />
          <stop offset=".62" stopColor="#89edff" />
          <stop offset="1" stopColor="#fffadc" />
        </linearGradient>
        <linearGradient id="sea" x2="0" y2="1">
          <stop stopColor="#318dd7" />
          <stop offset="1" stopColor="#51e6ec" />
        </linearGradient>
      </defs>
      <rect width="1500" height="400" fill="url(#sky)" />
      <circle cx="1060" cy="172" r="99" fill="#fffee9" />
      <g transform={`translate(${-f * 0.22},0)`}>
        {[
          [80, 265, 1.3],
          [485, 330, 0.6],
          [1420, 295, 1.5],
          [840, 345, 0.32],
        ].map(([x, y, s], k) => (
          <g key={k} transform={`translate(${x} ${y}) scale(${s})`} fill="#fff">
            {repeat(22, (i) => (
              <circle
                key={i}
                cx={i * 19 - 200}
                cy={-72 * Math.sin(i * 0.15) ** 2 + 16 * Math.sin(i * 1.42)}
                r={24 + Math.sin(i * 0.15) ** 4 * 62 + 14 * Math.cos(i * 1.8)}
              />
            ))}
            <path
              d="M-240 15Q-150 3-80-12Q-50-74 23-39Q60-43 80-9L240 19V170H-240Z"
              fill="#c5edff"
            />
          </g>
        ))}
      </g>
      <path
        fill="#65afda"
        d="M0 254L180 298L234 287L426 363L629 371L754 400H0M950 400L1150 360L1240 369L1440 282L1500 298V400"
      />
      <rect y="382" width="1500" height="230" fill="url(#sea)" />
      {repeat(100, (i) => (
        <rect
          key={i}
          x={(i * 173) % 1500}
          y={387 + ((i * 37) % 180)}
          width={10 + (i % 39)}
          height="3"
          fill="white"
          opacity={0.34 + 0.31 * Math.sin(i + f * 0.09)}
        />
      ))}
      {repeat(8, (i) => (
        <path
          key={i}
          transform={`translate(${520 + i * 68 - f * 0.72} ${130 + 40 * Math.sin(i * 4)}) scale(${0.45 + i * 0.06})`}
          d="M-22-8Q-9-9 0 0Q10-14 26-14Q9-9 0 6Z"
          fill="#184d87"
        />
      ))}
      <g transform={`translate(${f * 3.4 - 825},0)`}>
        {repeat(4, (i) => (
          <g key={i} transform={`translate(${i * 318},0)`}>
            <rect y="426" width="324" height="81" fill="#182f59" />
            <rect y="395" width="315" height="97" rx="10" fill="#fff9e6" />
            <rect x="36" y="387" width="198" height="8" fill="#98afc8" />
            <path d="M0 460H315V482H0" fill="#148dba" />
            <path d="M0 462H315" stroke="#62edf4" strokeWidth="5" />
            {repeat(10, (j) => (
              <rect
                key={j}
                x={9 + j * 30}
                y="409"
                rx="3"
                width="24"
                height="39"
                fill={j % 3 ? "#244b7e" : "#3a689d"}
              />
            ))}
            {[38, 248].map((x) => (
              <rect
                key={x}
                x={x}
                y="403"
                width="28"
                height="86"
                fill="none"
                stroke="#8298aa"
                strokeWidth="2"
              />
            ))}
          </g>
        ))}
      </g>
      {repeat(7, (i) => (
        <g
          key={i}
          transform={`translate(${i * 350 - 290 - ((f * 1.7) % 350)},0)`}
          stroke="#203859"
          fill="none"
        >
          <path strokeWidth="8" d="M0 504V171M-42 202H68L0 260" />
          <path
            strokeWidth="3"
            d="M0 194Q175 259 350 194M0 212Q175 283 350 212M0 312H350"
          />
          <path strokeWidth="36" d="M0 512H350M50 526V650" />
          <path strokeWidth="9" d="M0 539H350M50 600L137 526M50 600L-37 526" />
        </g>
      ))}
    </svg>
  );
}
