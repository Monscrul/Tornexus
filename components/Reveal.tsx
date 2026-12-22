"use client";
import { useRef, type CSSProperties } from "react";
import { inView } from "motion";
import { useEffect } from "react";
export default function Reveal({
  label,
  children,
}: {
  label: string;
  children: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!,
      text = el.querySelector("span")!;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number;
    function finish() {
      clearInterval(timer);
      text.textContent = label;
    }
    preference.addEventListener("change", finish);
    window.addEventListener("motionchange", finish);
    const stop = inView(el, () => {
      el.parentElement?.classList.add("shown");
      if (
        preference.matches ||
        document.documentElement.classList.contains("paused")
      )
        return;
      let i = 0;
      timer = window.setInterval(() => {
        i += 3;
        text.textContent =
          label.slice(0, i) +
          label
            .slice(i)
            .replace(/\w/g, () => Math.floor(Math.random() * 16).toString(16));
        if (i >= label.length) clearInterval(timer);
      }, 32);
    });
    return () => {
      stop();
      finish();
      preference.removeEventListener("change", finish);
      window.removeEventListener("motionchange", finish);
    };
  }, [label]);
  return (
    <div ref={ref} className="heading">
      <div className="mono" aria-label={label}>
        <span aria-hidden>{label}</span>
      </div>
      <h2>
        {children.split(" ").map((word, i) => (
          <span key={i} style={{ "--word": i } as CSSProperties}>
            {i ? " " : ""}
            {word}
          </span>
        ))}
      </h2>
    </div>
  );
}
