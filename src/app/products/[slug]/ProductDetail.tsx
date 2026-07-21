"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import Link from "next/link";
import { getProduct } from "@/data/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import CustomCursor from "@/components/CustomCursor";
import ScrollToTop from "@/components/ScrollToTop";
import MagneticButton from "@/components/ui/MagneticButton";

export default function ProductDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = getProduct(slug);

  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo(heroRef.current.children, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "power3.out" });

    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.querySelectorAll(".product-reveal-item"),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: contentRef.current, start: "top 80%", once: true } }
      );
    }
  }, []);

  if (!product) {
    notFound();
  }

  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <ScrollToTop />
      <Navbar />

      <main style={{ paddingTop: "8rem" }}>
        <div className="detail-page">
          <div className="container" style={{ maxWidth: 960 }}>
            <div ref={heroRef}>
              <div className="section-header__label">
                <div className="section-header__line" />
                <span className="text-label text-electric">Product</span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1rem" }}>
                <span className="text-mono" style={{ fontSize: "3rem", fontWeight: 800, color: "rgba(255,255,255,0.06)" }}>{product.icon}</span>
                <div>
                  <h1 className="heading-xl" style={{ marginBottom: "0.5rem" }}>{product.name}</h1>
                  <p style={{ color: "var(--platinum-dim)", fontSize: "1.25rem" }}>{product.tagline}</p>
                </div>
              </div>

              <div className="products__tags" style={{ margin: "2rem 0" }}>
                {product.features.map((f) => (
                  <span key={f} className="products__tag">{f}</span>
                ))}
              </div>

              <div className="detail-stats-grid" style={{ marginTop: "3rem" }}>
                {product.metrics.map((m, i) => (
                  <div key={i} className="detail-stat">
                    <span className="detail-stat__value">{m.value}</span>
                    <span className="detail-stat__label">{m.label}</span>
                  </div>
                ))}
              </div>

              <div className="detail-divider" />
            </div>

            <div ref={contentRef} className="detail-content">
              {product.longDescription.map((p, i) => (
                <p key={i} className="detail-paragraph product-reveal-item">{p}</p>
              ))}

              <div className="detail-section product-reveal-item">
                <h2 className="detail-section__title">Capabilities</h2>
                <ul className="detail-capabilities">
                  {product.capabilities.map((cap, i) => (
                    <li key={i} className="detail-capability">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8L7 12L13 4" stroke="var(--electric)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="product-reveal-item" style={{ marginTop: "3rem" }}>
                <MagneticButton strength={0.1}>
                  <Link href="/#contact" className="btn btn--primary">
                    <span>Get Started</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="btn__icon">
                      <path d="M1 13L13 1M13 1H5M13 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </MagneticButton>
              </div>
            </div>

            <div className="detail-footer">
              <div className="detail-divider" />
              <Link href="/#products" className="btn btn--secondary">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M13 1L1 13M1 1H9M1 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Back to Products</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </SmoothScrollProvider>
  );
}
