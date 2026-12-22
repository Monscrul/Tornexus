"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useMotionEnabled } from "./react-bits/useMotionEnabled";

const FaultyTerminal = lazy(() =>
  import("./react-bits/FaultyTerminal").catch(() => ({
    default: () => <></>,
  })),
);

export default function TerminalBackdrop({
  variant,
}: {
  variant: "footer" | "services";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useMotionEnabled();
  const [nearby, setNearby] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      ([entry]) => setNearby(entry.isIntersecting),
      { rootMargin: "240px" },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, [enabled]);

  return (
    <div
      ref={ref}
      className={`terminal-backdrop ${variant}-terminal`}
      aria-hidden="true"
    >
      {enabled && nearby && (
        <Suspense fallback={null}>
          <FaultyTerminal
            tint="#a855f7"
            glyphs="characters"
            scale={1.15}
            gridMul={variant === "services" ? [7.6, 5.8] : [2.6, 1.25]}
            brightness={0.85}
            timeScale={0.34}
            flickerAmount={0.7}
            glitchAmount={0.6}
            mouseStrength={0.16}
            clickEffect="none"
            pageLoadAnimation={false}
            dpr={variant === "services" ? 0.75 : 1}
          />
        </Suspense>
      )}
    </div>
  );
}
