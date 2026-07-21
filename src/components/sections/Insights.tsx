"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { articles } from "@/data/content";

export default function Insights() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll(".insight-item"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true } }
    );
  }, []);

  return (
    <section ref={sectionRef} className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-header__label insight-item" style={{ opacity: 0 }}>
              <div className="section-header__line" />
              <span className="text-label text-electric">Insights</span>
            </div>
            <h2 className="heading-lg insight-item" style={{ opacity: 0 }}>
              Thought <span className="text-gradient">leadership.</span>
            </h2>
          </div>
          <a href="#" className="insight-item" style={{ opacity: 0, display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", color: "var(--platinum-dim)", transition: "color 300ms" }}>
            <span>View All Insights</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 13L13 1M13 1H5M13 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </div>

        <div className="insights__grid">
          {articles.map((article, index) => (
            <article key={index} className="insights__card insight-item" style={{ opacity: 0 }}>
              <a href={`/insights/${article.slug}`} style={{ display: "contents" }}>
              <div className="insights__card-image">
                <div className="insights__card-image-bg" />
                <span className="insights__card-num">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="insights__card-body">
                <div className="insights__card-meta">
                  <span className="insights__card-category">{article.category}</span>
                  <div className="insights__card-dot" />
                  <span className="insights__card-date">{article.date}</span>
                </div>
                <h3 className="insights__card-title">{article.title}</h3>
                <p className="insights__card-excerpt">{article.excerpt}</p>
                <div className="insights__card-footer">
                  <span className="insights__card-time">{article.readTime}</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="insights__card-arrow">
                    <path d="M2 14L14 2M14 2H6M14 2V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
