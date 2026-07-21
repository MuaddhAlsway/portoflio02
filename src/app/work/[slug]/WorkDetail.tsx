"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import Link from "next/link";
import { getCaseStudy } from "@/data/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import CustomCursor from "@/components/CustomCursor";
import ScrollToTop from "@/components/ScrollToTop";

export default function WorkDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const study = getCaseStudy(slug);

  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo(heroRef.current.children, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "power3.out" });

    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.querySelectorAll(".work-paragraph"),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: contentRef.current, start: "top 80%", once: true } }
      );
    }
  }, []);

  if (!study) {
    notFound();
  }

  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <ScrollToTop />
      <Navbar />

      <main style={{ paddingTop: "8rem" }}>
        <article className="detail-page">
          <div className="container" style={{ maxWidth: 960 }}>
            <div ref={heroRef}>
              <div className="section-header__label">
                <div className="section-header__line" />
                <span className="text-label text-electric">Case Study</span>
              </div>

              <div className="detail-meta" style={{ marginBottom: "1rem" }}>
                <span className="cases__item-year">{study.year}</span>
                <span className="cases__item-dot" />
                <span className="cases__item-client">{study.client}</span>
                <span className="cases__item-dot" />
                <span style={{ color: "var(--platinum-dim)", fontSize: "0.875rem" }}>{study.industry}</span>
              </div>

              <h1 className="heading-xl" style={{ marginBottom: "3rem" }}>
                {study.title}
              </h1>

              <div className="detail-stats-grid">
                {study.stats.map((stat, i) => (
                  <div key={i} className="detail-stat">
                    <span className="detail-stat__value">{stat.value}</span>
                    <span className="detail-stat__label">{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className="detail-divider" />
            </div>

            <div ref={contentRef} className="detail-content">
              <div className="detail-section">
                <h2 className="detail-section__title">The Challenge</h2>
                <p className="detail-paragraph work-paragraph">{study.challenge}</p>
              </div>

              <div className="detail-section">
                <h2 className="detail-section__title">Our Strategy</h2>
                <p className="detail-paragraph work-paragraph">{study.strategy}</p>
              </div>

              <div className="detail-section">
                <h2 className="detail-section__title">Execution</h2>
                <p className="detail-paragraph work-paragraph">{study.execution}</p>
              </div>

              <div className="detail-section">
                <h2 className="detail-section__title">The Story</h2>
                {study.content.map((paragraph, i) => (
                  <p key={i} className="detail-paragraph work-paragraph">{paragraph}</p>
                ))}
              </div>

              <div className="detail-tags">
                {study.tags.map((tag) => (
                  <span key={tag} className="cases__aside-tag">{tag}</span>
                ))}
              </div>
            </div>

            <div className="detail-footer">
              <div className="detail-divider" />
              <Link href="/#work" className="btn btn--secondary">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M13 1L1 13M1 1H9M1 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Back to Work</span>
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </SmoothScrollProvider>
  );
}
