"use client";

import { lazy, Suspense } from "react";
import { useBackdropMotion } from "./react-bits/useBackdropMotion";

const DarkVeil = lazy(() =>
  import("./react-bits/DarkVeil").catch(() => ({
    default: () => <></>,
  })),
);

export default function VeilBackdrop() {
  const { ref, active } = useBackdropMotion("100px");

  return (
    <div className="about-veil" ref={ref} aria-hidden="true">
      {active && (
        <Suspense fallback={null}>
          <DarkVeil
            color="#8d63d9"
            speed={0.38}
            rotation={-16}
            variation={0.32}
            scale={1.14}
            brightness={0.85}
            warp={0.15}
            mouseStrength={0.38}
            quality={0.3}
            fade={0.12}
            opacity={0.53}
            intro={false}
            dpr={0.75}
          />
        </Suspense>
      )}
    </div>
  );
}
