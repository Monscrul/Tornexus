// All five drawings share a 120 × 88 grid and a highlighted signal path.
function diagram(index: number) {
  switch (index) {
    case 0:
      return (
        <>
          {[29, 91].map((x) => (
            <g key={x} transform={`translate(${x} 44)`}>
              {[9, 15, 21].map((r) => (
                <circle key={r} r={r} />
              ))}
              <circle r="3" className="signal-node" />
            </g>
          ))}
          <path
            d="M29 20Q60 -2 91 20M29 68Q60 90 91 68"
            strokeDasharray="2 4"
          />
          <path
            className="signal-path"
            d="M29 44H43L48 36 54 57 61 24 67 52 73 40 77 44H91"
          />
        </>
      );
    case 1:
      return (
        <>
          {[12, 23, 34].map((r) => (
            <circle key={r} cx="60" cy="44" r={r} />
          ))}
          <path
            d="M60 4V84M20 44H100M36 20L84 68M36 68L84 20"
            strokeOpacity=".6"
          />
          <g className="radar-arm">
            <path
              d="M60 44L60 10A34 34 0 0 1 90 28Z"
              fill="var(--accent)"
              fillOpacity=".18"
              stroke="none"
            />
            <path d="M60 44L90 28" stroke="var(--accent)" strokeWidth="2" />
          </g>
          <circle cx="77" cy="35" r="3" className="signal-node" />
          <circle cx="48" cy="58" r="2.5" className="signal-node" />
        </>
      );
    case 2:
      return (
        <>
          {[0, 10, 20, 30]
            .map((y) => (
              <path
                key={y}
                transform={`translate(0 ${y})`}
                fill="#111217"
                d="M16 29 60 8 104 29 60 50Z"
              />
            ))
            .reverse()}
          <path d="M16 29V59M104 29V59M60 50V80" strokeDasharray="2 3" />
          <path className="signal-path" d="M16 29 60 8 104 29 60 50Z" />
          <path
            d="M45 28L56 34 75 24"
            stroke="var(--accent)"
            strokeWidth="2.6"
          />
        </>
      );
    case 3:
      return (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M6 44Q60 ${-16 + i * 10} 114 44Q60 ${104 - i * 10} 6 44Z`}
            />
          ))}
          <circle cx="60" cy="44" r="20" fill="#0e0e12" />
          <circle cx="60" cy="44" r="13" className="signal-path" />
          <circle cx="60" cy="44" r="5" className="signal-node" />
        </>
      );
    default:
      return (
        <>
          {[-10, 0, 10].map((y) => (
            <path
              key={y}
              transform={`translate(0 ${y})`}
              d="M12 62L39 35 68 53 106 16"
            />
          ))}
          <path d="M12 72H106V16M39 35V72M68 53V72" strokeDasharray="2 4" />
          <path className="signal-path" d="M12 62L39 35 68 53 106 16" />
          {[
            [12, 62],
            [39, 35],
            [68, 53],
            [106, 16],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="4" className="signal-node" />
          ))}
        </>
      );
  }
}

export default function ServiceDiagram({ index }: { index: number }) {
  return (
    <span className="service-target" aria-hidden="true">
      <svg
        viewBox="0 0 120 88"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      >
        {diagram(index)}
      </svg>
    </span>
  );
}
