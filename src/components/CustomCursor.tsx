"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = cursorDotRef.current;
    const text = cursorTextRef.current;
    if (!cursor || !dot) return;

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: "power3.out",
      });
      gsap.to(dot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "none",
      });
    };

    const handleMouseEnter = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      const cursorType = target.dataset.cursor;

      gsap.to(cursor, { scale: 2, duration: 0.4, ease: "power2.out" });

      if (cursorType === "text" && text) {
        text.textContent = target.dataset.cursorText || "View";
        gsap.to(text, { opacity: 1, scale: 1, duration: 0.3 });
      }

      if (cursorType === "hide") {
        gsap.to(cursor, { opacity: 0, scale: 0, duration: 0.3 });
      }
    };

    const handleMouseLeave = () => {
      gsap.to(cursor, { scale: 1, duration: 0.4, ease: "power2.out" });
      if (text) {
        gsap.to(text, { opacity: 0, scale: 0.8, duration: 0.2 });
      }
    };

    document.addEventListener("mousemove", moveCursor);

    const interactives = document.querySelectorAll(
      "a, button, [data-cursor]"
    );

    interactives.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      document.removeEventListener("mousemove", moveCursor);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor-ring">
        <div ref={cursorTextRef} className="cursor-text" />
      </div>
      <div ref={cursorDotRef} className="cursor-dot" />
    </>
  );
}
