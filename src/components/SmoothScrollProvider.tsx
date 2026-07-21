"use client";

import { useEffect, useRef, ReactNode } from "react";
import { registerGSAP } from "@/lib/gsap-registration";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScrollProvider({
  children,
}: {
  children: ReactNode;
}) {
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    registerGSAP();

    try {
      const Lenis = require("lenis").default;
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 2,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const raf = (time: number) => {
        lenis.raf(time * 1000);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    } catch (e) {
      console.warn("Lenis failed to initialize, using native scroll:", e);
      gsap.ticker.lagSmoothing(0);
    }
  }, []);

  return <>{children}</>;
}
