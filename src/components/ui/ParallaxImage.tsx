"use client";

import { useRef, useEffect, ReactNode } from "react";
import gsap from "gsap";

interface ParallaxImageProps {
  children: ReactNode;
  className?: string;
  speed?: number;
}

export default function ParallaxImage({
  children,
  className = "",
  speed = 0.2,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!innerRef.current || !containerRef.current) return;

    gsap.to(innerRef.current, {
      y: () => speed * -120,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  }, [speed]);

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden ${className}`}
    >
      <div
        ref={innerRef}
        className="w-full h-[120%] -mt-[10%]"
      >
        {children}
      </div>
    </div>
  );
}
