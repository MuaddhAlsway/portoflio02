"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

const partners = [
  "Microsoft", "Google Cloud", "AWS", "Stripe", "Notion",
  "Linear", "Vercel", "Figma", "Shopify", "Datadog",
  "Snowflake", "Databricks", "Palantir", "OpenAI", "Anthropic",
  "Nvidia", "Meta", "Apple", "Goldman Sachs", "JPMorgan",
];

const testimonials = [
  { quote: "Nexus didn't just build our platform — they reimagined what was possible. The result was a 10x improvement in our trading speed and a product our users love.", author: "Sarah Chen", role: "CTO, Quantum Finance", metric: "10x faster trading" },
  { quote: "Their ability to translate complex AI research into production-grade systems is unmatched. Nexus is the gold standard for technology partnerships.", author: "Marcus Rivera", role: "VP Engineering, Atlas Robotics", metric: "99.7% accuracy" },
  { quote: "Working with Nexus felt like having an elite internal team. Their design thinking and engineering rigor elevated our entire product organization.", author: "Dr. Aisha Patel", role: "Chief Digital Officer, Meridian Health", metric: "1M+ scans processed" },
];

export default function Clients() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      sectionRef.current.querySelectorAll(".client-reveal"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true } }
    );

    const marquee = sectionRef.current.querySelector(".clients__marquee-track");
    if (marquee) {
      gsap.to(marquee, { x: "-50%", duration: 30, ease: "none", repeat: -1 });
    }
  }, []);

  return (
    <section ref={sectionRef} className="section section--overflow">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-header__label client-reveal" style={{ opacity: 0 }}>
              <div className="section-header__line" />
              <span className="text-label text-electric">Trusted By</span>
            </div>
            <h2 className="heading-lg client-reveal" style={{ opacity: 0 }}>
              Partners in <span className="text-gradient">excellence.</span>
            </h2>
          </div>
        </div>
      </div>

      <div className="clients__marquee-wrap">
        <div className="clients__marquee-fade-left" />
        <div className="clients__marquee-fade-right" />
        <div className="clients__marquee-track">
          {[...partners, ...partners].map((partner, index) => (
            <div key={index} className="clients__marquee-item">
              <span className="clients__marquee-name">{partner}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="clients__testimonials">
          {testimonials.map((t, index) => (
            <div key={index} className="clients__testimonial client-reveal" style={{ opacity: 0 }}>
              <div className="clients__quote-mark">&ldquo;</div>
              <p className="clients__quote">{t.quote}</p>
              <div className="clients__testimonial-footer">
                <div>
                  <p className="clients__author-name">{t.author}</p>
                  <p className="clients__author-role">{t.role}</p>
                </div>
                <span className="clients__metric">{t.metric}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
