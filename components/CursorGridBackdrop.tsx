"use client";

import { lazy, Suspense } from "react";
import { useBackdropMotion } from "./react-bits/useBackdropMotion";

const CursorGrid = lazy(() =>
  import("./react-bits/CursorGrid").catch(() => ({
    default: () => <></>,
  })),
);

export default function CursorGridBackdrop({
  variant,
}: {
  variant: "awareness" | "audience";
}) {
  const { ref, active } = useBackdropMotion("180px");

  return (
    <div
      ref={ref}
      className={`cursor-grid-backdrop ${variant}-grid`}
      aria-hidden="true"
    >
      {active && (
        <Suspense fallback={null}>
          <CursorGrid
            gridStyle="dashed"
            color="#ba9bff"
            gridColor="#9b8caf"
            cellSize={48}
            radius={130}
            gridOpacity={0.13}
            maxOpacity={variant === "awareness" ? 0.48 : 0.36}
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
