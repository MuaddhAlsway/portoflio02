"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

interface RevealTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function RevealText({
  text,
  className = "",
  delay = 0,
}: RevealTextProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const words = containerRef.current.querySelectorAll(".word");

    gsap.fromTo(
      words,
      { y: "110%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 1.2,
        delay,
        stagger: 0.04,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          once: true,
        },
      }
    );
  }, [delay]);

  const words = text.split(" ");

  return (
    <h2 ref={containerRef} className={`overflow-hidden ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.3em]">
          <span className="word inline-block translate-y-[110%]">{word}</span>
        </span>
      ))}
    </h2>
  );
}
