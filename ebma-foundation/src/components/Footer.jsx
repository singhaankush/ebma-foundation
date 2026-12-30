import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, MapPin, Heart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Footer({ onOpenDonate }) {
  const footerRef = useRef(null);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".footer-grid > div", {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 95%",
          once: true,
        },
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link
              to="/"
              style={{
                background: "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                padding: "8px 14px",
                borderRadius: 10,
                marginBottom: 16,
              }}
            >
              <img
                src="/logo.png"
                alt="EBMA Foundation"
                style={{ height: 48, width: "auto", display: "block" }}
              />
            </Link>
            <p
              style={{
                fontSize: "0.92rem",
                lineHeight: 1.65,
                marginBottom: 18,
              }}
            >
              Eliza Begum & Mahammad Ali Foundation (EBMA Foundation) uplifts
              underserved communities across India through free cleft
              reconstructive care, rural schooling, and pediatric nutrition.
            </p>
            <button className="btn btn-donate" onClick={onOpenDonate}>
              <Heart size={15} fill="currentColor" /> Support Our Mission
            </button>

            <div className="footer-socials" aria-label="Social media links" style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="footer-social-link"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99C18.34 21.13 22 16.99 22 12z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="footer-social-link"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="footer-social-link"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="footer-social-link"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
                </svg>
              </a>
              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="footer-social-link"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4>About & Impact</h4>
            <ul className="footer-links">
              <li>
                <Link to="/about">About EBMA Foundation</Link>
              </li>
              <li>
                <Link to="/health-care">Health Care</Link>
              </li>
              <li>
                <Link to="/education">Education</Link>
              </li>
              <li>
                <Link to="/our-story">Our Story (Since 2014)</Link>
              </li>
              <li>
                <Link to="/resources">Annual & Audit Reports</Link>
              </li>
              <li>
                <Link to="/blog">Field Stories & Blog</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Policies</h4>
            <ul className="footer-links">
              <li>
                <Link to="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/donation-policy">Donations Policy</Link>
              </li>
              <li>
                <Link to="/donation-refund-policy">Donations Refund Policy</Link>
              </li>
              <li>
                <Link to="/terms-and-conditions">Terms and Conditions</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Head Office</h4>
            <ul className="footer-links">
              <li style={{ display: "flex", gap: 8 }}>
                <MapPin size={18} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>Dalgaon, District Darrang, Assam – 784116, India</span>
              </li>
              <li style={{ display: "flex", gap: 8 }}>
                <Phone size={16} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>+91 96200 02481</span>
              </li>
              <li style={{ display: "flex", gap: 8 }}>
                <Mail size={16} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>reza@ebmafoundation.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            paddingTop: 22,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            fontSize: "0.84rem",
            color: "#94a3b8",
          }}
        >
          <span>
            © {new Date().getFullYear()} EBMA Foundation. All rights reserved.
          </span>
          <span>
            Registered under Societies Registration Act XXI of 1860 • 12A • 80G
            • CSR-1
          </span>
        </div>
      </div>
    </footer>
  );
}
