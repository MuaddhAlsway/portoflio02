"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

const stats = [
  { value: 247, suffix: "+", label: "Projects Delivered", description: "Enterprise solutions across 12 industries" },
  { value: 10, suffix: "M+", label: "Active Users", description: "Across 40+ countries worldwide" },
  { value: 40, suffix: "+", label: "Countries Reached", description: "Global infrastructure, local expertise" },
  { value: 99, suffix: ".9%", label: "Client Success Rate", description: "Long-term partnerships built on results" },
  { value: 3, suffix: ".2x", label: "Avg. ROI Delivered", description: "Measurable impact on every engagement" },
  { value: 98, suffix: "%", label: "Client Retention", description: "Trust earned through consistent excellence" },
];

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const obj = { value: 0 };
    gsap.to(obj, {
      value: target,
      duration: 2.5,
      ease: "power2.out",
      scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
      onUpdate: () => {
        if (ref.current) {
          ref.current.textContent = Math.round(obj.value).toLocaleString();
        }
      },
    });
  }, [target]);

  return (
    <span className="text-mono">
      <span ref={ref}>0</span>
      {suffix}
    </span>
  );
}

export default function Numbers() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll(".number-item"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true } }
    );
  }, []);

  return (
    <section ref={sectionRef} className="section" style={{ position: "relative" }}>
      <div className="numbers__bg" />
      <div className="numbers__bg-overlay" />

      <div className="container numbers__inner">
        <div className="numbers__header">
          <div className="numbers__label number-item">
            <div className="numbers__label-line" />
            <span className="text-label text-electric">Numbers That Matter</span>
            <div className="numbers__label-line" />
          </div>
          <h2 className="heading-lg number-item" style={{ opacity: 0 }}>
            Impact at <span className="text-gradient">scale.</span>
          </h2>
        </div>

        <div className="numbers__grid">
          {stats.map((stat, index) => (
            <div key={index} className="numbers__card number-item" style={{ opacity: 0 }}>
              <div className="numbers__value">
                <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              </div>
              <h3 className="numbers__label-text">{stat.label}</h3>
              <p className="numbers__desc">{stat.description}</p>
              <div className="numbers__card-line" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
