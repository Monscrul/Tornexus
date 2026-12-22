"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { useMotionEnabled } from "./react-bits/useMotionEnabled";

export default function HeroGlitchText({ text }: { text: string }) {
  const enabled = useMotionEnabled();
  const fadeTimer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(fadeTimer.current), []);

  function trackPointer(event: PointerEvent<HTMLSpanElement>) {
    if (!enabled || event.pointerType === "touch") return;
    const target = event.currentTarget;
    const bounds = target.getBoundingClientRect();
    target.style.setProperty("--glitch-x", `${event.clientX - bounds.left}px`);
    target.style.setProperty("--glitch-y", `${event.clientY - bounds.top}px`);
    target.dataset.glitch = "";
    window.clearTimeout(fadeTimer.current);
    fadeTimer.current = window.setTimeout(() => {
      delete target.dataset.glitch;
    }, 190);
  }

  return (
    <span
      className="hero-threat"
      onPointerEnter={trackPointer}
      onPointerMove={trackPointer}
    >
      {text}
      {enabled && (
        <span className="hero-glitch" aria-hidden="true">
          <span>{text}</span>
          <span>{text}</span>
        </span>
      )}
    </span>
  );
}
