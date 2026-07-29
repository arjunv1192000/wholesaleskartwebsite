"use client";

import { type RefObject, useEffect } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type ParallaxOptions = {
  rootRef: RefObject<HTMLElement | null>;
  selector?: string;
};

export function useMouseParallax({ rootRef, selector = "[data-parallax]" }: ParallaxOptions) {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const root = rootRef.current;

    if (!root || reducedMotion) {
      return;
    }

    let frame = 0;

    const handlePointerMove = (event: PointerEvent) => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const rect = root.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        root.querySelectorAll<HTMLElement>(selector).forEach((element) => {
          const depth = Number(element.dataset.parallaxDepth ?? "1");
          element.style.setProperty("--parallax-x", `${x * depth * 18}px`);
          element.style.setProperty("--parallax-y", `${y * depth * 18}px`);
        });
      });
    };

    const resetParallax = () => {
      root.querySelectorAll<HTMLElement>(selector).forEach((element) => {
        element.style.setProperty("--parallax-x", "0px");
        element.style.setProperty("--parallax-y", "0px");
      });
    };

    root.addEventListener("pointermove", handlePointerMove);
    root.addEventListener("pointerleave", resetParallax);

    return () => {
      window.cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", handlePointerMove);
      root.removeEventListener("pointerleave", resetParallax);
    };
  }, [reducedMotion, rootRef, selector]);
}
