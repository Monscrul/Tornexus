import { useEffect, useRef, useState } from "react";
import { useMotionEnabled } from "./useMotionEnabled";

export function useBackdropMotion(rootMargin: string) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useMotionEnabled();
  const [nearby, setNearby] = useState(false);

  useEffect(() => {
    const backdrop = ref.current;
    if (!backdrop) return;
    const observer = new IntersectionObserver(
      ([entry]) => setNearby(entry.isIntersecting),
      { rootMargin },
    );
    observer.observe(backdrop);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, active: enabled && nearby };
}
