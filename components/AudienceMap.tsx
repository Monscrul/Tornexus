"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { audiences } from "../lib/content";

// Coordinates are the ground-level centers of buildings on the isometric grid.
const districts = [
  { x: 126, y: 221, floors: 4, width: 38 },
  { x: 216, y: 176, floors: 9, width: 33 },
  { x: 300, y: 306, floors: 3, width: 62 },
  { x: 301, y: 134, floors: 12, width: 34 },
  { x: 475, y: 219, floors: 5, width: 43 },
  { x: 387, y: 262, floors: 10, width: 37 },
];

function Building({ width, floors }: { width: number; floors: number }) {
  const height = floors * 8;
  const roof = `M-${width} 0 0 -${width / 2} ${width} 0 0 ${width / 2}Z`;
  return (
    <g stroke="currentColor" strokeLinejoin="round">
      <path
        fill="#0a0b0e"
        d={`M-${width} 0v-${height}h${width * 2}v${height}L0 ${width / 2}Z`}
      />
      <path
        fill="currentColor"
        fillOpacity=".1"
        stroke="none"
        d={`M-${width} 0v-${height}l${width} ${width / 2}v${height}Z`}
      />
      {Array.from({ length: floors }, (_, i) => (
        <path
          key={i}
          d={`M-${width} ${-i * 8}l${width} ${width / 2} ${width} -${width / 2}`}
          strokeOpacity=".68"
        />
      ))}
      <path d={`M0 ${width / 2}v-${height}`} />
      <g transform={`translate(0 -${height})`}>
        <path d={roof} fill="#121419" />
        <path
          d={roof}
          fill="currentColor"
          fillOpacity=".16"
          transform="scale(.7)"
        />
      </g>
    </g>
  );
}

export default function AudienceMap() {
  const [active, setActive] = useState(0);
  const { x, y } = districts[active];
  // Turn at the intersection of the two isometric grid lines.
  const turnX = (x + 300) / 2 + 350 - y;
  const turnY = 350 - (turnX - 300) / 2;
  return (
    <div className="split audience-layout">
      <div className="audience-intro">
        <p>
          We work with businesses that need practical cybersecurity guidance,
          especially those without a dedicated security team.
        </p>
        <svg
          className="city"
          data-section-art=""
          viewBox="0 -30 600 406"
          fill="none"
          aria-hidden="true"
        >
          <g stroke="#626575" strokeWidth=".8">
            {Array.from({ length: 13 }, (_, i) => (
              <path
                key={i}
                d={`M${300 - i * 22} ${86 + i * 11}l264 132M${300 + i * 22} ${86 + i * 11}l-264 132`}
              />
            ))}
            <path d="M300 86 564 218 300 350 36 218Z M36 218v8l264 132 264 -132v-8M300 350v8" />
          </g>
          <path
            className="city-link"
            key={active}
            stroke="var(--accent)"
            strokeWidth="2"
            pathLength="1"
            d={`M300 350L${turnX} ${turnY}L${x} ${y}`}
          />
          <g className="city-backdrop">
            <g transform="translate(390 176)">
              <Building width={30} floors={5} />
            </g>
            <g transform="translate(300 218)">
              <Building width={41} floors={6} />
            </g>
            <g transform="translate(212 262)">
              <Building width={29} floors={3} />
            </g>
          </g>
          {districts.map(({ x, y, width, floors }, i) => (
            <g
              key={i}
              transform={`translate(${x} ${y})`}
              className={active === i ? "district selected" : "district"}
            >
              <Building width={width} floors={floors} />
              <g
                className="city-marker"
                transform={`translate(0 ${-floors * 8})`}
              >
                <path
                  d="M0 0v-43"
                  stroke="currentColor"
                  strokeDasharray="3 3"
                />
                <circle r="4" fill="currentColor" />
                <circle r="9" stroke="currentColor" />
                <path d="M-12 -43h24l-12 9Z" fill="currentColor" />
              </g>
            </g>
          ))}
        </svg>
      </div>
      <div className="audience-list">
        {audiences.map(([title, copy], i) => (
          <details
            className="row"
            key={title}
            onToggle={(event) => {
              if (event.currentTarget.open) setActive(i);
            }}
          >
            <summary
              onFocus={() => setActive(i)}
              onPointerEnter={() => setActive(i)}
              className={active === i ? "selected" : undefined}
            >
              {title}
              <Plus className="plus" size={18} aria-hidden="true" />
            </summary>
            <p>{copy}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
