"use client";

import { lazy, Suspense } from "react";
import { useBackdropMotion } from "./react-bits/useBackdropMotion";

const FaultyTerminal = lazy(() =>
  import("./react-bits/FaultyTerminal").catch(() => ({
    default: () => <></>,
  })),
);

const gridDensity = {
  footer: [2.6, 1.25],
  services: [7.6, 5.8],
  approach: [7.2, 3.8],
} satisfies Record<string, [number, number]>;

export default function TerminalBackdrop({
  variant,
}: {
  variant: keyof typeof gridDensity;
}) {
  const { ref, active } = useBackdropMotion(
    variant === "approach" ? "100px" : "240px",
  );

  return (
    <div
      ref={ref}
      className={`terminal-backdrop ${variant}-terminal`}
      aria-hidden="true"
    >
      {active && (
        <Suspense fallback={null}>
          <FaultyTerminal
            tint="#a855f7"
            glyphs="characters"
            scale={1.15}
            gridMul={gridDensity[variant]}
            brightness={0.85}
            timeScale={0.34}
            flickerAmount={0.7}
            glitchAmount={0.6}
            mouseStrength={0.16}
            clickEffect="none"
            pageLoadAnimation={false}
            dpr={variant === "footer" ? 1 : 0.75}
          />
        </Suspense>
      )}
    </div>
  );
}
