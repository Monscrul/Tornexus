"use client";

import { useEffect } from "react";

export default function ScrollbarVisibility() {
  useEffect(() => {
    const root = document.documentElement;
    const desktop = matchMedia("(any-hover: hover) and (any-pointer: fine)");
    let hideTimer: number | undefined;

    function hide() {
      window.clearTimeout(hideTimer);
      root.removeAttribute("data-scrollbar-visible");
    }

    function show() {
      if (!desktop.matches) return;
      window.clearTimeout(hideTimer);
      root.setAttribute("data-scrollbar-visible", "");
      hideTimer = window.setTimeout(hide, 1000);
    }

    function revealAtEdge(event: PointerEvent) {
      if (
        event.pointerType === "mouse" &&
        event.clientX >= root.clientWidth - 20
      ) {
        show();
      }
    }

    root.setAttribute("data-auto-hide-scrollbar", "");
    window.addEventListener("scroll", show, { passive: true });
    window.addEventListener("pointermove", revealAtEdge, { passive: true });

    return () => {
      window.removeEventListener("scroll", show);
      window.removeEventListener("pointermove", revealAtEdge);
      root.removeAttribute("data-auto-hide-scrollbar");
      hide();
    };
  }, []);

  return null;
}
