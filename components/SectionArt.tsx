export function StageDiagram({ stage }: { stage: string }) {
  const lines = Array.from({ length: 15 }, (_, index) => {
    const offset = index - 7;
    switch (stage) {
      case "Discover":
        return (
          <ellipse
            key={index}
            rx={48 * Math.cos((index + 1) * 0.1)}
            ry="48"
            transform="rotate(30)"
          />
        );
      case "Assess":
        return (
          <path
            key={index}
            d="M0 -25 53 0 0 25 -53 0Z"
            transform={`translate(0 ${offset * 3.8})`}
          />
        );
      case "Strategize":
        return (
          <path
            key={index}
            d={`M-56 ${offset * 3.8} C-28 -96 28 96 56 ${-offset * 3.8}`}
          />
        );
      case "Strengthen":
        return (
          <path
            key={index}
            d="M0 -51 44 -33V0Q44 30 0 54Q-44 30 -44 0V-33Z"
            transform={`scale(${1 - index * 0.056})`}
          />
        );
      default:
        return (
          <ellipse
            key={index}
            cx="31"
            rx="20"
            ry="31"
            transform={`rotate(${index * 24})`}
          />
        );
    }
  });
  return (
    <svg
      className="stage-diagram"
      data-section-art=""
      viewBox="-80 -68 160 136"
      fill="none"
      aria-hidden="true"
    >
      <path stroke="#555961" d="M-74 -55h6m-3 -3v6M68 55h6m-3 -3v6" />
      <g stroke="currentColor" strokeWidth=".85">
        {lines}
        {stage === "Discover" && <circle r="48" />}
      </g>
      <path
        className="stage-scan"
        d="M-68 0H68"
        stroke="var(--accent)"
        strokeDasharray="3 3"
      />
    </svg>
  );
}

export function EmblemField() {
  return (
    <div
      className="emblem-field grid-bg"
      data-section-art=""
      aria-hidden="true"
    >
      <svg
        viewBox="-320 -180 640 360"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="currentColor" strokeWidth=".8">
          {Array.from({ length: 48 }, (_, i) => (
            <path
              key={i}
              transform={`rotate(${i * 0.72 - 22}) scale(${0.72 + i * 0.044})`}
              d="M-148 0C-166 -68 -122 -85 -34 -95S96 -125 139 -46 177 31 128 71 10 97 -68 80 -128 74 -148 0Z"
            />
          ))}
        </g>
        <path
          d="M-320 0H320M0 -180V180"
          stroke="#aaa"
          strokeOpacity=".48"
          strokeDasharray="2 7"
        />
        <path
          d="M-89 -42v-10h10M79 -52h10v10M89 42v10h-10M-79 52h-10v-10"
          stroke="var(--accent)"
          strokeWidth="2"
        />
        <image
          href="/tornexus-icon-white.svg"
          x="-70"
          y="-40"
          width="140"
          height="80"
        />
      </svg>
    </div>
  );
}
