import { useEffect, useState } from "react";

// Pointer effects and the WebGL backdrop share the site's motion control.
export function useMotionEnabled() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const media = matchMedia(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 961px)",
    );
    function update() {
      setEnabled(
        media.matches && !document.documentElement.classList.contains("paused"),
      );
    }
    update();
    media.addEventListener("change", update);
    window.addEventListener("motionchange", update);
    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener("motionchange", update);
    };
  }, []);
  return enabled;
}
