import React, { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';

const EBMA_EMAIL = 'reza@ebmafoundation.org';

export default function Newsletter() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const first = firstName.trim();
    const last = lastName.trim();
    const mail = email.trim();
    if (!first || !mail) return;

    const fullName = [first, last].filter(Boolean).join(' ');
    const subject = encodeURIComponent(`New Subscriber: ${fullName}`);
    const body = encodeURIComponent(
      `Hello EBMA Foundation,\n\nI would like to subscribe to updates and impact reports.\n\nName: ${fullName}\nEmail: ${mail}\n\nThank you!`
    );

    // Open email addressed to EBMA Foundation with the subscriber's name & email
    window.location.href = `mailto:${EBMA_EMAIL}?subject=${subject}&body=${body}`;

    setSubmittedName(fullName);
    setFirstName('');
    setLastName('');
    setEmail('');
  };

  return (
    <section
      aria-label="Subscribe to EBMA Foundation updates"
      style={{
        background: 'var(--cream-soft)',
        borderTop: '1px solid var(--line)',
        borderBottom: '1px solid var(--line)',
        padding: 'clamp(44px, 6vw, 68px) 0',
      }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)',
              fontWeight: 600,
              color: 'var(--aqua-dark)',
              marginBottom: 8,
            }}
          >
            Be part of our journey!
          </h2>
          <p
            style={{
              fontFamily: "'Poppins', system-ui, sans-serif",
              fontSize: '0.96rem',
              color: 'var(--aqua-deep)',
              fontWeight: 500,
            }}
          >
            Get inspiring stories, updates, and impact reports. We promise not to spam you.
          </p>
        </div>

        {submittedName ? (
          <div
            style={{
              maxWidth: 680,
              margin: '0 auto',
              background: 'var(--white)',
              border: '1px solid var(--line)',
              borderRadius: 'var(--r-md)',
              padding: '24px 28px',
              textAlign: 'center',
              boxShadow: '0 10px 26px rgba(11, 79, 74, 0.06)',
            }}
          >
            <CheckCircle2 size={36} color="var(--aqua-deep)" style={{ marginBottom: 10 }} />
            <h3 style={{ fontSize: '1.35rem', color: 'var(--ink)', marginBottom: 6 }}>
              Thank you, {submittedName}!
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)', marginBottom: 16 }}>
              Your email app has been opened with your details ready to send to{' '}
              <strong style={{ color: 'var(--aqua-deep)' }}>{EBMA_EMAIL}</strong>.
            </p>
            <button
              type="button"
              className="btn btn-emerald"
              onClick={() => setSubmittedName('')}
            >
              Subscribe Another Email
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="newsletter-form-grid">
            <div className="newsletter-field">
              <label htmlFor="nl-first-name" className="newsletter-label">
                First Name
              </label>
              <input
                id="nl-first-name"
                type="text"
                className="newsletter-input"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>

            <div className="newsletter-field">
              <label htmlFor="nl-last-name" className="newsletter-label">
                Last name
              </label>
              <input
                id="nl-last-name"
                type="text"
                className="newsletter-input"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>

            <div className="newsletter-field">
              <label htmlFor="nl-email" className="newsletter-label">
                Email
              </label>
              <input
                id="nl-email"
                type="email"
                className="newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="newsletter-submit-btn">
              <Mail size={16} /> Subscribe
            </button>
          </form>
        )}
      </div>

      <style>{`
        .newsletter-form-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr)) minmax(180px, 1fr);
          gap: 14px;
          align-items: end;
          max-width: 1120px;
          margin: 0 auto;
        }
        .newsletter-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .newsletter-label {
          font-family: 'Poppins', system-ui, sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--ink);
        }
        .newsletter-input {
          width: 100%;
          height: 46px;
          padding: 10px 14px;
          border: 1px solid var(--line-strong);
          border-radius: var(--r-sm);
          background: var(--white);
          color: var(--ink);
          font-family: 'Poppins', system-ui, sans-serif;
          font-size: 0.92rem;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .newsletter-input:focus {
          border-color: var(--aqua);
          box-shadow: 0 0 0 3px rgba(13, 148, 136, 0.14);
        }
        .newsletter-submit-btn {
          height: 46px;
          padding: 0 24px;
          border: none;
          border-radius: var(--r-sm);
          background: var(--aqua-dark);
          color: var(--white);
          font-family: 'Poppins', system-ui, sans-serif;
          font-size: 0.94rem;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
        }
        .newsletter-submit-btn:hover {
          background: var(--aqua-deep);
          transform: translateY(-1px);
          box-shadow: 0 8px 18px rgba(11, 79, 74, 0.18);
        }
        @media (max-width: 900px) {
          .newsletter-form-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 560px) {
          .newsletter-form-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
