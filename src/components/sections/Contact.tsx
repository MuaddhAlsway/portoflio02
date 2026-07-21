"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll(".contact-reveal"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true } }
    );
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="section" style={{ position: "relative" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 600, background: "rgba(59,130,246,0.03)", borderRadius: "50%", filter: "blur(150px)" }} />

      <div className="container" style={{ position: "relative", zIndex: 10 }}>
        <div className="contact__grid">
          <div className="contact__left">
            <div className="section-header__label contact-reveal" style={{ opacity: 0 }}>
              <div className="section-header__line" />
              <span className="text-label text-electric">Contact</span>
            </div>

            <h2 className="heading-lg contact-reveal" style={{ marginBottom: "2rem", opacity: 0 }}>
              Let&apos;s Build The <span className="text-gradient">Future Together.</span>
            </h2>

            <p className="contact__intro contact-reveal" style={{ opacity: 0 }}>
              Whether you&apos;re envisioning a new product, transforming an existing
              platform, or exploring what&apos;s possible with AI — we&apos;re here to
              make it happen.
            </p>

            <div className="contact__details contact-reveal" style={{ opacity: 0 }}>
              <div>
                <span className="contact__detail-label">General Inquiries</span>
                <p className="contact__detail-value">hello@nexustech.com</p>
              </div>
              <div>
                <span className="contact__detail-label">New Business</span>
                <p className="contact__detail-value">partnerships@nexustech.com</p>
              </div>
              <div>
                <span className="contact__detail-label">Careers</span>
                <p className="contact__detail-value">careers@nexustech.com</p>
              </div>
            </div>
          </div>

          <form className="contact__form contact-reveal" style={{ opacity: 0 }} onSubmit={(e) => e.preventDefault()}>
            <div className="contact__form-row">
              <div className="contact__field">
                <label className="contact__label">Name</label>
                <input className="contact__input" type="text" placeholder="John Doe" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div className="contact__field">
                <label className="contact__label">Email</label>
                <input className="contact__input" type="email" placeholder="john@company.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              </div>
            </div>

            <div className="contact__field">
              <label className="contact__label">Company</label>
              <input className="contact__input" type="text" placeholder="Company Name" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} />
            </div>

            <div className="contact__field">
              <label className="contact__label">Tell Us About Your Vision</label>
              <textarea className="contact__textarea" rows={4} placeholder="Describe your project, goals, and timeline..." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
            </div>

            <MagneticButton strength={0.1}>
              <button type="submit" className="btn btn--submit">
                <span>Send Message</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="btn__icon">
                  <path d="M1 13L13 1M13 1H5M13 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </MagneticButton>
          </form>
        </div>
      </div>
    </section>
  );
}
