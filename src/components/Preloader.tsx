"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 600);
      },
    });

    const counter = { value: 0 };

    tl.to(counter, {
      value: 100,
      duration: 2.5,
      ease: "power2.inOut",
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = String(
            Math.round(counter.value)
          ).padStart(3, "0");
        }
      },
    })
      .to(
        textRef.current,
        {
          y: -40,
          opacity: 0,
          duration: 0.6,
          ease: "power3.in",
        },
        "-=0.8"
      )
      .to(containerRef.current, {
        yPercent: -100,
        duration: 1,
        ease: "power4.inOut",
      });
  }, [onComplete]);

  return (
    <div ref={containerRef} className="preloader">
      <div className="noise-bg" style={{ position: "absolute", inset: 0, opacity: 0.3 }} />

      <div ref={textRef} className="preloader__inner">
        <div className="preloader__badge">
          <div className="preloader__dot" />
          <span className="preloader__label">Initializing Experience</span>
        </div>

        <div className="preloader__counter">
          <span ref={counterRef} className="preloader__number">000</span>
          <span className="preloader__percent">%</span>
        </div>

        <div className="preloader__bar">
          <div className="preloader__bar-fill" />
        </div>
      </div>

      <div className="preloader__brand">
        <span className="preloader__brand-text">Nexus Technologies</span>
      </div>
    </div>
  );
}
