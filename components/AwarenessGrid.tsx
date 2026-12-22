"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useMotionEnabled } from "./react-bits/useMotionEnabled";

const CursorGrid = lazy(() =>
  import("./react-bits/CursorGrid").catch(() => ({
    default: () => <></>,
  })),
);

export default function AwarenessGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useMotionEnabled();
  const [nearby, setNearby] = useState(false);

  useEffect(() => {
    const field = ref.current;
    if (!enabled || !field) return;
    const observer = new IntersectionObserver(
      ([entry]) => setNearby(entry.isIntersecting),
      { rootMargin: "180px" },
    );
    observer.observe(field);
    return () => observer.disconnect();
  }, [enabled]);

  return (
    <div ref={ref} className="awareness-grid" aria-hidden="true">
      {enabled && nearby && (
        <Suspense fallback={null}>
          <CursorGrid
            gridStyle="dashed"
            color="#ba9bff"
            gridColor="#9b8caf"
            cellSize={48}
            radius={130}
            gridOpacity={0.13}
            maxOpacity={0.48}
            fillOpacity={0.04}
            spotlight={0.28}
            holdTime={95}
            fadeDuration={590}
            edgeFade={0.15}
            intro={false}
            dpr={1}
          />
        </Suspense>
      )}
    </div>
  );
}
