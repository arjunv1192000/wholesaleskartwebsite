"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { useGsapScrollEffects } from "@/hooks/use-gsap-scroll-effects";
import { useLenis } from "@/hooks/use-lenis";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export function SiteExperience({ children }: { children: ReactNode }) {
  useLenis();
  useGsapScrollEffects();

  return (
    <>
      <InteractiveCursor />
      {children}
    </>
  );
}

function InteractiveCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const cursor = cursorRef.current;

    if (!cursor) {
      return;
    }

    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    const moveCursor = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      });
    };

    const setHover = (event: PointerEvent) => {
      const target = event.target;
      cursor.dataset.hover = target instanceof Element && Boolean(target.closest("a, button, [data-cursor-hover]")) ? "true" : "false";
    };

    window.addEventListener("pointermove", moveCursor, { passive: true });
    window.addEventListener("pointerover", setHover, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", moveCursor);
      window.removeEventListener("pointerover", setHover);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return <div ref={cursorRef} className="premium-cursor" aria-hidden="true" />;
}
