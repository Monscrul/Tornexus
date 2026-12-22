"use client";
import { useEffect, useId, useRef, useState } from "react";
import { Cloud, Monitor, Blocks, Users, Database, Globe } from "lucide-react";
const nodes = [
  [
    "Endpoints",
    Monitor,
    18,
    27,
    "An old laptop still has access to shared files after being retired.",
  ],
  [
    "Cloud infrastructure",
    Cloud,
    49,
    14,
    "A shared folder allows anyone with the link to read its contents.",
  ],
  [
    "Applications",
    Blocks,
    80,
    32,
    "A connected app retains permissions it no longer needs.",
  ],
  [
    "User accounts",
    Users,
    22,
    71,
    "A former contractor’s account is still active.",
  ],
  [
    "Databases",
    Database,
    54,
    86,
    "Backup copies are accessible to everyone in the workspace.",
  ],
  [
    "External connections",
    Globe,
    83,
    66,
    "A supplier connection remains active after the contract ends.",
  ],
] as const;
const edges = [
  [0, 1],
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 4],
  [2, 5],
  [0, 3],
  [3, 4],
  [4, 5],
  [0, 2],
  [3, 5],
];
export default function Network() {
  const [selected, set] = useState(0);
  const edgeMaskId = useId();
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!,
      ctx = el.getContext("2d")!;
    const motion = matchMedia(
      "(prefers-reduced-motion: reduce), (max-width: 760px)",
    );
    let frame = 0,
      active = false,
      disposed = false;
    let draw: (t: number) => void;
    function start() {
      cancelAnimationFrame(frame);
      if (active && draw) draw(performance.now());
    }
    const obs = new IntersectionObserver(async ([entry]) => {
      active = entry.isIntersecting;
      if (active && !draw) {
        const { IcosahedronGeometry, WireframeGeometry } =
          await import("three");
        if (disposed) return;
        const globe = new IcosahedronGeometry(160, 3),
          geometry = new WireframeGeometry(globe);
        const points = geometry.getAttribute("position");
        draw = (t) => {
          const run =
            !motion.matches &&
            !document.documentElement.classList.contains("paused");
          const a = run ? t * 0.0001 : 0;
          ctx.clearRect(-250, -250, 500, 500);
          ctx.beginPath();
          for (let i = 0; i < points.count; i++) {
            const x =
                points.getX(i) * Math.cos(a) + points.getZ(i) * Math.sin(a),
              y = points.getY(i);
            if (i % 2) ctx.lineTo(x, y);
            else ctx.moveTo(x, y);
          }
          ctx.strokeStyle = "#ffffff26";
          ctx.stroke();
          if (run) frame = requestAnimationFrame(draw);
        };
      }
      start();
    });
    ctx.setTransform(1, 0, 0, 1, 250, 250);
    obs.observe(el);
    window.addEventListener("motionchange", start);
    motion.addEventListener("change", start);
    return () => {
      disposed = true;
      obs.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", start);
      window.removeEventListener("motionchange", start);
    };
  }, []);
  return (
    <div className="split simulation">
      <div className="map">
        <canvas ref={ref} width="500" height="500" aria-hidden />
        <svg width="100%" height="100%" aria-hidden>
          <mask id={edgeMaskId} maskUnits="userSpaceOnUse">
            <rect width="100%" height="100%" fill="white" />
            {nodes.map(([name, , x, y]) => (
              <svg key={name} x={x + "%"} y={y + "%"} overflow="visible">
                <rect x="-31" y="-31" width="62" height="62" fill="black" />
              </svg>
            ))}
          </mask>
          <g mask={`url(#${edgeMaskId})`}>
            {edges.map(([a, b]) => (
              <line
                key={a + ":" + b}
                x1={nodes[a][2] + "%"}
                x2={nodes[b][2] + "%"}
                y1={nodes[a][3] + "%"}
                y2={nodes[b][3] + "%"}
                stroke={
                  selected === a || selected === b ? "var(--accent)" : "#555"
                }
              />
            ))}
          </g>
        </svg>
        {nodes.map(([name, Icon, x, y], i) => (
          <button
            key={name}
            aria-pressed={selected === i}
            aria-label={name}
            onClick={() => set(i)}
            style={{ left: x + "%", top: y + "%" }}
          >
            <Icon />
            <span>{name}</span>
          </button>
        ))}
      </div>
      <div>
        <div className="mono">Illustration only / No live monitoring</div>
        <p>Select a node to see an example of a potential risk.</p>
        <div aria-live="polite" aria-atomic="true">
          <h3 key={selected}>{nodes[selected][0]}</h3>
          <p>{nodes[selected][4]}</p>
        </div>
      </div>
    </div>
  );
}
