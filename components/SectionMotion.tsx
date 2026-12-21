"use client";

import { useEffect } from "react";

// Start each sequence when the artwork itself is visible, including on long phone layouts.
export default function SectionMotion() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle(
            "in-frame",
            entry.isIntersecting && entry.intersectionRatio >= 0.2,
          );
        }
      },
      { threshold: 0.2 },
    );
    document
      .querySelectorAll("[data-section-art]")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
