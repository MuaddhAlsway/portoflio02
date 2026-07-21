"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

const regions = [
  { name: "North America", x: 25, y: 35, offices: 3, users: "4.2M" },
  { name: "Europe", x: 52, y: 28, offices: 2, users: "2.8M" },
  { name: "Asia Pacific", x: 75, y: 38, offices: 3, users: "2.1M" },
  { name: "Latin America", x: 30, y: 58, offices: 1, users: "0.6M" },
  { name: "Middle East", x: 58, y: 42, offices: 1, users: "0.3M" },
];

export default function GlobalImpact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeRegion, setActiveRegion] = useState<number | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll(".global-reveal"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true } }
    );
  }, []);

  return (
    <section ref={sectionRef} className="section" style={{ position: "relative" }}>
      <div className="global__bg" />

      <div className="container global__inner">
        <div className="global__header">
          <div className="section-header__label global-reveal" style={{ justifyContent: "center", opacity: 0 }}>
            <div className="section-header__line" />
            <span className="text-label text-electric">Global Impact</span>
            <div className="section-header__line" />
          </div>
          <h2 className="heading-lg global-reveal" style={{ opacity: 0 }}>
            Worldwide <span className="text-gradient">presence.</span>
          </h2>
          <p className="global__desc global-reveal" style={{ opacity: 0 }}>
            From Silicon Valley to Singapore, our infrastructure and teams
            span the globe — delivering local expertise with global scale.
          </p>
        </div>

        <div className="global__map global-reveal" style={{ opacity: 0 }}>
          <div className="global__map-bg" />
          <div className="global__map-inner">
            <div style={{ position: "relative", width: "100%", aspectRatio: "2/1", minHeight: 300 }}>
              <svg viewBox="0 0 100 60" style={{ width: "100%", height: "100%" }} fill="none">
                <ellipse cx="50" cy="30" rx="48" ry="28" stroke="rgba(255,255,255,0.04)" strokeWidth="0.3" />
                <ellipse cx="50" cy="30" rx="35" ry="20" stroke="rgba(255,255,255,0.03)" strokeWidth="0.3" />
                <ellipse cx="50" cy="30" rx="22" ry="12" stroke="rgba(255,255,255,0.03)" strokeWidth="0.3" />
                {regions.map((region, i) => (
                  <g key={i}>
                    <circle
                      cx={region.x} cy={region.y}
                      r={activeRegion === i ? 2 : 1.2}
                      fill={activeRegion === i ? "rgba(59,130,246,0.8)" : "rgba(59,130,246,0.3)"}
                      style={{ cursor: "pointer", transition: "all 300ms" }}
                      onMouseEnter={() => setActiveRegion(i)}
                      onMouseLeave={() => setActiveRegion(null)}
                    />
                    {activeRegion === i && (
                      <circle cx={region.x} cy={region.y} r="4" fill="none" stroke="rgba(59,130,246,0.2)" strokeWidth="0.3">
                        <animate attributeName="r" from="2" to="6" dur="1.5s" repeatCount="indefinite" />
                        <animate attributeName="opacity" from="0.5" to="0" dur="1.5s" repeatCount="indefinite" />
                      </circle>
                    )}
                  </g>
                ))}
              </svg>

              {activeRegion !== null && (
                <div style={{
                  position: "absolute", left: `${regions[activeRegion].x}%`, top: `${regions[activeRegion].y - 8}%`,
                  transform: "translate(-50%, -100%)", background: "var(--obsidian)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "var(--radius-lg)", padding: "0.75rem 1.25rem", pointerEvents: "none",
                }}>
                  <p style={{ color: "var(--ivory)", fontWeight: 600, fontSize: "0.875rem" }}>{regions[activeRegion].name}</p>
                  <p style={{ color: "var(--platinum-dim)", fontSize: "0.75rem" }}>{regions[activeRegion].offices} offices · {regions[activeRegion].users} users</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="global__regions">
          {regions.map((region, index) => (
            <div
              key={index}
              className={`global__region global-reveal ${activeRegion === index ? "global__region--active" : ""}`}
              style={{ opacity: 0 }}
              onMouseEnter={() => setActiveRegion(index)}
              onMouseLeave={() => setActiveRegion(null)}
            >
              <p className="global__region-name">{region.name}</p>
              <p className="global__region-offices">{region.offices} offices</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
