"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import Link from "next/link";
import { getArticle } from "@/data/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import CustomCursor from "@/components/CustomCursor";
import ScrollToTop from "@/components/ScrollToTop";

export default function ArticleDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const article = getArticle(slug);

  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo(heroRef.current.children, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "power3.out" });

    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.querySelectorAll(".article-paragraph"),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: contentRef.current, start: "top 80%", once: true } }
      );
    }
  }, []);

  if (!article) {
    notFound();
  }

  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <ScrollToTop />
      <Navbar />

      <main style={{ paddingTop: "8rem" }}>
        <article className="detail-page">
          <div className="container" style={{ maxWidth: 800 }}>
            <div ref={heroRef}>
              <div className="section-header__label">
                <div className="section-header__line" />
                <span className="text-label text-electric">{article.category}</span>
              </div>

              <h1 className="heading-xl" style={{ marginBottom: "2rem" }}>
                {article.title}
              </h1>

              <div className="detail-meta">
                <div className="detail-meta__author">
                  <div className="detail-meta__avatar">{article.author[0]}</div>
                  <div>
                    <p className="detail-meta__name">{article.author}</p>
                    <p className="detail-meta__role">{article.authorRole}</p>
                  </div>
                </div>
                <div className="detail-meta__info">
                  <span>{article.date}</span>
                  <span className="detail-meta__dot" />
                  <span>{article.readTime}</span>
                </div>
              </div>

              <p className="detail-excerpt">{article.excerpt}</p>

              <div className="detail-divider" />
            </div>

            <div ref={contentRef} className="detail-content">
              {article.content.map((paragraph, i) => (
                <p key={i} className="article-paragraph detail-paragraph">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="detail-footer">
              <div className="detail-divider" />
              <Link href="/#insights" className="btn btn--secondary">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M13 1L1 13M1 1H9M1 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Back to Insights</span>
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </SmoothScrollProvider>
  );
}
