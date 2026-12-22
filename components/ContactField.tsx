"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useMotionEnabled } from "./react-bits/useMotionEnabled";

// The static ribbon still renders if the optional shader bundle can't load.
const Waves = lazy(() =>
  import("./react-bits/Waves").catch(() => ({ default: () => <></> })),
);

export default function ContactField() {
  const enabled = useMotionEnabled();
  const field = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (!enabled || loaded) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoaded(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" },
    );
    observer.observe(field.current!);
    return () => observer.disconnect();
  }, [enabled, loaded]);

  return (
    <div className="contact-field" ref={field} aria-hidden="true">
      <svg
        viewBox="0 0 620 280"
        fill="none"
        stroke="currentColor"
        strokeWidth=".8"
      >
        {Array.from({ length: 34 }, (_, i) => (
          <path
            key={i}
            d={`M-20 ${90 + i * 4} C150 ${365 - i * 7} 360 ${-140 + i * 12} 640 ${145 - i * 2}`}
          />
        ))}
      </svg>
      {enabled && loaded && (
        <Suspense fallback={null}>
          <Waves
            lineColor="#a299bc"
            accentColor="#ded9f7"
            rotation={74}
            spacing={10}
            amplitude={52}
            speed={0.35}
            mouseStrength={0.5}
            twist={1.2}
            dpr={1.25}
            clickRipple={false}
            intro={false}
          />
        </Suspense>
      )}
    </div>
  );
}
