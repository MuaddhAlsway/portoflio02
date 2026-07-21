"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { products } from "@/data/content";

export default function ProductEcosystem() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeProduct, setActiveProduct] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll(".product-reveal"),
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true } }
    );
  }, []);

  useEffect(() => {
    if (!contentRef.current) return;
    gsap.fromTo(contentRef.current.children, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
  }, [activeProduct]);

  const active = products[activeProduct];

  return (
    <section id="products" ref={sectionRef} className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-header__label product-reveal" style={{ opacity: 0 }}>
            <div className="section-header__line" />
            <span className="text-label text-electric">Product Ecosystem</span>
          </div>
          <h2 className="heading-lg product-reveal" style={{ opacity: 0 }}>
            Products designed as <span className="text-gradient">premium experiences.</span>
          </h2>
        </div>

        <div className="products__grid">
          <div className="products__list">
            {products.map((product, index) => (
              <a key={product.slug} href={`/products/${product.slug}`} style={{ display: "contents" }}>
                <div
                  className={`products__item product-reveal ${activeProduct === index ? "products__item--active" : ""}`}
                  style={{ opacity: 0 }}
                  onClick={() => setActiveProduct(index)}
                >
                  <div className="products__item-header">
                    <span className="products__item-num">{product.icon}</span>
                    <div className="products__item-dot" />
                  </div>
                  <h3 className="products__item-name">{product.name}</h3>
                  <p className="products__item-tagline">{product.tagline}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="products__showcase" style={{ background: active.color }}>
            <div className="products__showcase-bg" />
            <div className="products__showcase-num">{active.icon}</div>

            <div ref={contentRef} className="products__showcase-content">
              <div className="products__tags">
                {active.features.map((f) => (
                  <span key={f} className="products__tag">{f}</span>
                ))}
              </div>
              <h3 className="products__showcase-title">{active.name}</h3>
              <p className="products__showcase-desc">{active.description}</p>
              <a href={`/products/${active.slug}`} className="btn btn--primary">
                <span>Learn More</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="btn__icon">
                  <path d="M1 13L13 1M13 1H5M13 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
