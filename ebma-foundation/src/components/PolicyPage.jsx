import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

export default function PolicyPage({ title, effectiveDate, lastUpdated, sections, footerNote }) {
  return (
    <section className="section-pad section-cream" style={{ minHeight: '65vh' }}>
      <div className="container" style={{ maxWidth: 920 }}>
        <div style={{ marginBottom: 24 }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              color: 'var(--aqua-deep)',
              fontWeight: 600,
              fontSize: '0.92rem',
            }}
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </div>

        <div
          className="surface-card"
          style={{
            padding: 'clamp(24px, 4vw, 48px)',
            borderRadius: 'var(--r-lg)',
            background: 'var(--white)',
            border: '1px solid var(--line)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span className="kicker" style={{ margin: 0 }}>
              <ShieldCheck size={15} /> Official Governance
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.6rem)', marginBottom: 12 }}>
            {title}
          </h1>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 16,
              fontSize: '0.9rem',
              color: 'var(--ink-muted)',
              paddingBottom: 20,
              marginBottom: 28,
              borderBottom: '1px solid var(--line)',
            }}
          >
            <span>
              <strong>Effective Date:</strong> {effectiveDate}
            </span>
            <span>
              <strong>Last Updated:</strong> {lastUpdated}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            {sections.map((sec, idx) => (
              <div key={idx}>
                {sec.heading && (
                  <h2
                    style={{
                      fontSize: '1.35rem',
                      marginBottom: 10,
                      color: 'var(--aqua-dark)',
                    }}
                  >
                    {sec.heading}
                  </h2>
                )}
                {sec.paragraphs &&
                  sec.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      style={{
                        color: 'var(--ink)',
                        lineHeight: 1.75,
                        marginBottom: 10,
                        fontSize: '0.98rem',
                      }}
                    >
                      {p}
                    </p>
                  ))}
                {sec.items && sec.items.length > 0 && (
                  <ul
                    style={{
                      paddingLeft: 22,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 7,
                      color: 'var(--ink)',
                      lineHeight: 1.7,
                      fontSize: '0.96rem',
                    }}
                  >
                    {sec.items.map((item, iIdx) => (
                      <li key={iIdx}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {footerNote && (
            <div
              style={{
                marginTop: 32,
                padding: '16px 20px',
                borderRadius: 'var(--r-md)',
                background: 'var(--aqua-wash)',
                border: '1px solid var(--line-strong)',
                color: 'var(--aqua-dark)',
                fontWeight: 500,
                fontSize: '0.95rem',
              }}
            >
              {footerNote}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
