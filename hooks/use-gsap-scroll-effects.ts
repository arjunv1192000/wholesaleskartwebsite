"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useIsHydrated } from "@/hooks/use-is-hydrated";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export function useGsapScrollEffects() {
  const pathname = usePathname();
  const hydrated = useIsHydrated();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    let frame = 0;
    let cleanup: (() => void) | undefined;

    const startEffects = () => {
      const context = gsap.context(() => {
        if (reducedMotion) {
          gsap.set("[data-animate-section], [data-animate-card]", { clearProps: "all" });
          return;
        }

        gsap.utils.toArray<HTMLElement>("[data-animate-section]").forEach((section) => {
          gsap.fromTo(
            section,
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              immediateRender: false,
              scrollTrigger: {
                trigger: section,
                start: "top 82%",
                once: true
              }
            }
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-card-group]").forEach((group) => {
          const cards = group.querySelectorAll("[data-animate-card]");

          gsap.fromTo(
            cards,
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.64,
              ease: "power3.out",
              immediateRender: false,
              stagger: 0.08,
              scrollTrigger: {
                trigger: group,
                start: "top 80%",
                once: true
              }
            }
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-counter-to]").forEach((counter) => {
          const target = Number(counter.dataset.counterTo ?? "0");
          const suffix = counter.dataset.counterSuffix ?? "";
          const decimals = Number(counter.dataset.counterDecimals ?? "0");
          const state = { value: 0 };

          gsap.to(state, {
            value: target,
            duration: 1.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: counter,
              start: "top 86%",
              once: true
            },
            onUpdate: () => {
              counter.textContent = `${state.value.toFixed(decimals)}${suffix}`;
            }
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-horizontal-showcase]").forEach((showcase) => {
          const track = showcase.querySelector<HTMLElement>("[data-horizontal-track]");

          if (!track || track.scrollWidth <= showcase.clientWidth) {
            return;
          }

          gsap.to(track, {
            x: () => -(track.scrollWidth - showcase.clientWidth),
            ease: "none",
            scrollTrigger: {
              trigger: showcase,
              scrub: 0.65,
              start: "top 78%",
              end: "bottom top",
              invalidateOnRefresh: true
            }
          });
        });

        ScrollTrigger.refresh();
      });

      cleanup = () => context.revert();
    };

    frame = window.requestAnimationFrame(() => {
      frame = window.requestAnimationFrame(startEffects);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      cleanup?.();
    };
  }, [hydrated, pathname, reducedMotion]);
}
