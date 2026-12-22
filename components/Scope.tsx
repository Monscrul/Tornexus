"use client";
import { useEffect, useRef } from "react";
import Eye from "./Eye";
const tau = Math.PI * 2;
function draw(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const size = (canvas.width = canvas.height = innerWidth <= 960 ? 960 : 2000);
  ctx.translate(size / 2, size / 2);
  ctx.scale(size / 1000, size / 1000);
  let seed = 29;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function line(points: number[][], alpha: number, width = 0.6) {
    ctx.beginPath();
    points.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.strokeStyle = "rgba(227,233,241," + alpha + ")";
    ctx.lineWidth = width;
    ctx.stroke();
  }
  function point(t: number, v: number) {
    const twist = 3 * t + 0.55 * Math.sin(t * 2) + v;
    const r =
      270 +
      26 * Math.sin(3 * t + 0.6) +
      73 * Math.cos(twist) +
      22 * Math.sin(5 * t - v);
    const a = t + 0.165 * Math.sin(twist);
    return [r * Math.cos(a), r * Math.sin(a) * 0.94 + 39 * Math.sin(twist)];
  }
  for (let j = 0; j < 150; j++) {
    const v = (tau * j) / 150;
    line(
      Array.from({ length: 601 }, (_, i) => point((i * tau) / 600, v)),
      0.12 + 0.24 * rand(),
      j % 19 === 0 ? 1 : 0.54,
    );
  }
  for (let i = 0; i < 240; i++)
    line(
      Array.from({ length: 81 }, (_, j) =>
        point((i * tau) / 240, (j * tau) / 80),
      ),
      0.16,
      0.46,
    );
  for (let i = 0; i < 6000; i++) {
    const [x, y] = point(rand() * tau, rand() * tau),
      s = rand() ** 6 * 1.6 + 0.35;
    ctx.fillStyle = "rgba(255,255,255," + rand() * 0.85 + ")";
    ctx.fillRect(x + (rand() - 0.5) * 95, y + (rand() - 0.5) * 95, s, s);
  }
}
export default function Scope() {
  const mesh = useRef<HTMLCanvasElement>(null),
    network = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    draw(mesh.current!);
    const canvas = network.current!,
      ctx = canvas.getContext("2d")!;
    const hero = canvas.parentElement!,
      reduce = matchMedia(
        "(prefers-reduced-motion: reduce), (max-width: 960px)",
      );
    const accent = getComputedStyle(hero).getPropertyValue("--accent").trim();
    let id = 0,
      time = 0,
      visible = true,
      x = 0,
      y = 0;
    const nodes = Array.from({ length: innerWidth <= 960 ? 52 : 125 }, () => [
      Math.random(),
      Math.random(),
      Math.random(),
    ]);
    function render() {
      clearTimeout(id);
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      const positions = nodes.map(([a, b, c]) => [
        a * w + 15 * Math.sin(time + c * 44),
        b * h + 12 * Math.cos(time + c * 19),
        c,
      ]);
      positions.forEach(([a, b, c], i) => {
        for (let j = 0; j < i; j++) {
          const [u, v] = positions[j],
            dist = Math.hypot(a - u, b - v) / Math.min(w * 0.19, 210);
          if (dist > 1) continue;
          ctx.beginPath();
          ctx.moveTo(a, b);
          ctx.lineTo(u, v);
          ctx.strokeStyle = "rgba(201,209,222," + 0.39 * (1 - dist) + ")";
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(a, b, 0.6 + c ** 6 * 2.1, 0, tau);
        ctx.fillStyle =
          i % 22 === 0 ? accent : "rgba(255,255,255," + (0.3 + c * 0.7) + ")";
        ctx.fill();
      });
      if (
        reduce.matches ||
        !visible ||
        document.documentElement.classList.contains("paused")
      )
        return;
      hero.style.setProperty("--dx", x + "px");
      hero.style.setProperty("--dy", y + "px");
      time += 0.009;
      id = window.setTimeout(render, 55);
    }
    function restart() {
      clearTimeout(id);
      render();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      hero.classList.toggle("offscreen", !visible);
      restart();
    });
    observer.observe(hero);
    function move(e: PointerEvent) {
      if (
        reduce.matches ||
        document.documentElement.classList.contains("paused")
      )
        return;
      x = (e.clientX / innerWidth - 0.5) * 13;
      y = (e.clientY / innerHeight - 0.5) * 13;
      hero.style.setProperty("--light", e.clientX + "px " + e.clientY + "px");
    }
    function resetPointer() {
      x = y = 0;
      hero.style.removeProperty("--light");
      hero.style.removeProperty("--dx");
      hero.style.removeProperty("--dy");
    }
    hero.addEventListener("pointerleave", resetPointer);
    window.addEventListener("motionchange", restart);
    window.addEventListener("resize", restart);
    reduce.addEventListener("change", restart);
    hero.addEventListener("pointermove", move);
    return () => {
      clearTimeout(id);
      observer.disconnect();
      window.removeEventListener("motionchange", restart);
      window.removeEventListener("resize", restart);
      reduce.removeEventListener("change", restart);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", resetPointer);
    };
  }, []);
  return (
    <>
      <canvas aria-hidden ref={network} className="field" />
      <div aria-hidden className="scope">
        <canvas ref={mesh} className="mesh" />
        <svg
          viewBox="-400 -400 800 800"
          fill="none"
          stroke="#dadde3"
          className="dial"
        >
          {[144, 159, 175, 303, 344, 369].map((r, i) => (
            <circle
              key={r}
              r={r}
              opacity={i === 1 ? 0.75 : 0.38}
              strokeDasharray={i % 2 ? "2 6" : "none"}
            />
          ))}
          <path
            opacity=".35"
            d="M-400 0H400M0 -400V400"
            strokeDasharray="6 5"
          />
          <g className="ticks">
            {Array.from({ length: 360 }, (_, i) => (
              <path
                key={i}
                transform={"rotate(" + i + ")"}
                d={"M0 -338v" + (i % 15 ? (i % 5 ? 4 : 9) : 18)}
                opacity={i % 5 ? 0.45 : 1}
              />
            ))}
            <circle
              r="349"
              strokeWidth="3"
              strokeDasharray="72 318 14 102 35 450"
            />
            <circle
              r="169"
              strokeWidth="2"
              strokeDasharray="72 195"
              stroke="var(--accent)"
            />
          </g>
          {[0, 90, 180, 270].map((i) => (
            <g key={i} transform={"rotate(" + i + ")"}>
              <path d="M0 -378v28m-8 -19H8" />
              <path
                stroke="var(--accent)"
                d="M-5 -317h10l-5 7z"
                fill="var(--accent)"
              />
            </g>
          ))}
          <g stroke="#fff" strokeWidth="1.5">
            {[-1, 1].flatMap((a) =>
              [-1, 1].map((b) => (
                <path
                  key={a + "," + b}
                  transform={"scale(" + a + " " + b + ")"}
                  d="M105 70v12H93"
                />
              )),
            )}
          </g>
        </svg>
        <div className="core">
          <Eye />
        </div>
        <span className="tag mono">FIG. 01 &nbsp; // &nbsp; TX–EYE</span>
        <span className="tag lower mono">[ SIMULATION ]</span>
      </div>
    </>
  );
}
