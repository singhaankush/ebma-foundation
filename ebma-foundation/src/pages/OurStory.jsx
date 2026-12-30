import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Heart,
  Calendar,
  ShieldCheck,
  Globe2,
  GraduationCap,
  Stethoscope,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { ABOUT_TEAM } from '../data/cleftData';
import CountUp from '../components/CountUp';

gsap.registerPlugin(ScrollTrigger);

const STORY_HIGHLIGHTS = [
  { icon: Calendar, label: 'Established', value: 2014, suffix: '', raw: '2014' },
  { icon: Sparkles, label: 'Years of Impact', value: 11, suffix: '+' },
  { icon: ShieldCheck, label: 'Registration', text: 'Assam Act 1860' },
  { icon: Globe2, label: 'Global Partner', text: 'Free To Smile' },
];

const STORY_CHAPTERS = [
  {
    id: 'foundation',
    step: '01',
    icon: ShieldCheck,
    eyebrow: 'Our Foundation',
    title: 'Rooted in Purpose Since 2014',
    accent: 'var(--aqua)',
    bg: 'var(--white)',
    text: 'The EBMA Foundation was established in 2014 and registered under Assam Societies Registration Act of 1860 with a mission to bring meaningful change in the areas of healthcare and education. For over 11 years, the foundation has been working closely with underserved communities, with a strong focus on healthcare and educational development. Building on our commitment to holistic development, the foundation has expanded its work into the healthcare sector, with a specific focus on cleft care. Today, we are proud to be actively engaged in cleft-related health programs across India, providing life-changing surgeries, pre- and post-operative care, and awareness programs to underserved populations.',
  },
  {
    id: 'evolution',
    step: '02',
    icon: GraduationCap,
    eyebrow: 'From Education to Cleft Care',
    title: 'Empowering Classrooms & Changing Lives',
    accent: 'var(--coral)',
    bg: 'var(--cream-soft)',
    text: 'Our journey began with the belief that education is the cornerstone of empowerment. Since then, we have supported hundreds of children and families by improving access to quality education, promoting school retention, and supporting inclusive learning environments. Our grassroots efforts in Darrang have helped uplift communities and inspire a culture of learning. While our commitment to education remains firm, the EBMA Foundation has evolved to respond to an equally urgent and life-changing cause: cleft lip and palate care. Millions of children in India are born with cleft conditions, facing social stigma, speech and feeding difficulties, and an uphill struggle for acceptance and inclusion.',
  },
  {
    id: 'today',
    step: '03',
    icon: Stethoscope,
    eyebrow: 'Where We Stand Today',
    title: 'Equity, Dignity & Compassion in Action',
    accent: 'var(--aqua-deep)',
    bg: 'var(--white)',
    text: 'Today, primary in healthcare we are focusing on cleft care driven by the same values of equity, dignity, and compassion that have always defined us. We work in collaboration with surgeons, hospitals, and international partners like Free To Smile Foundation to provide free, high-quality cleft surgeries and comprehensive support to children from low-income families. By addressing both education and healthcare disparities, EBMA Foundation strives to build a future where no child is left behind — whether in the classroom or in life.',
  },
];

export default function OurStory({ onOpenDonate }) {
  const pageRef = useRef(null);
  const progressRef = useRef(null);
  const timelineLineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Top reading progress bar
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: pageRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.25,
            },
          }
        );
      }

      // Hero entrance animation
      gsap.from('.story-hero-anim', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Gentle floating decorative shapes
      gsap.to('.story-float', {
        y: -14,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.6,
      });

      // Highlight stat cards stagger
      gsap.from('.story-stat-card', {
        y: 24,
        opacity: 0,
        scale: 0.96,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.story-stats-grid',
          start: 'top 85%',
          once: true,
        },
      });

      // Animated vertical timeline line
      if (timelineLineRef.current) {
        gsap.fromTo(
          timelineLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.story-timeline-wrap',
              start: 'top 75%',
              end: 'bottom 70%',
              scrub: 0.5,
            },
          }
        );
      }

      // Chapter cards slide/fade in
      gsap.utils.toArray('.story-chapter-card').forEach((card, i) => {
        gsap.from(card, {
          x: i % 2 === 0 ? -28 : 28,
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 84%',
            once: true,
          },
        });
      });

      // Team cards reveal
      gsap.from('.story-team-card', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.story-team-grid',
          start: 'top 82%',
          once: true,
        },
      });

      // CTA banner reveal
      gsap.from('.story-cta-banner', {
        y: 28,
        scale: 0.98,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.story-cta-banner',
          start: 'top 88%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="story-page">
      {/* Inline scoped styles matching site tokens & fonts */}
      <style>{`
        .story-progress {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--aqua) 0%, var(--coral) 100%);
          transform-origin: left center;
          z-index: 1200;
          pointer-events: none;
        }
        .story-hero {
          position: relative;
          overflow: hidden;
        }
        .story-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(2px);
        }
        .story-stat-card {
          transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
        }
        .story-stat-card:hover {
          transform: translateY(-4px);
          border-color: var(--line-strong);
          box-shadow: 0 12px 26px rgba(11, 79, 74, 0.10);
        }
        .story-timeline-wrap {
          position: relative;
          padding-left: 52px;
        }
        .story-timeline-track {
          position: absolute;
          left: 19px;
          top: 12px;
          bottom: 12px;
          width: 2px;
          background: var(--line);
          border-radius: 2px;
        }
        .story-timeline-fill {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(180deg, var(--aqua) 0%, var(--coral) 55%, var(--aqua-dark) 100%);
          transform-origin: top center;
          border-radius: 2px;
        }
        .story-chapter-card {
          position: relative;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .story-chapter-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 18px 40px rgba(11, 79, 74, 0.09);
        }
        .story-step-dot {
          position: absolute;
          left: -52px;
          top: 28px;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          font-size: 0.78rem;
          color: var(--white);
          box-shadow: 0 6px 16px rgba(11, 79, 74, 0.22);
          border: 3px solid var(--cream);
          z-index: 2;
        }
        .story-team-card {
          position: relative;
          overflow: hidden;
          transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
        }
        .story-team-card:hover {
          transform: translateY(-6px);
          border-color: var(--line-strong);
          box-shadow: 0 18px 36px rgba(11, 79, 74, 0.12);
        }
        .story-team-card .about-portrait-img {
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .story-team-card:hover .about-portrait-img {
          transform: scale(1.05);
        }
        .story-team-img-wrap {
          overflow: hidden;
          position: relative;
        }
        .story-team-accent {
          position: absolute;
          bottom: 0;
          left: 0;
          height: 3px;
          width: 0;
          background: linear-gradient(90deg, var(--aqua) 0%, var(--coral) 100%);
          transition: width 0.35s ease;
        }
        .story-team-card:hover .story-team-accent {
          width: 100%;
        }
        .story-cta-banner {
          position: relative;
          overflow: hidden;
        }
        @media (max-width: 640px) {
          .story-timeline-wrap {
            padding-left: 36px;
          }
          .story-timeline-track {
            left: 11px;
          }
          .story-step-dot {
            left: -36px;
            width: 24px;
            height: 24px;
            font-size: 0.62rem;
          }
        }
      `}</style>

      {/* Scroll Reading Progress Bar */}
      <div ref={progressRef} className="story-progress" />

      {/* Page Header */}
      <section className="page-header story-hero">
        <div
          className="story-orb story-float"
          style={{
            width: 220,
            height: 220,
            top: -70,
            right: '6%',
            background: 'radial-gradient(circle, rgba(13,148,136,0.16) 0%, rgba(13,148,136,0) 70%)',
          }}
        />
        <div
          className="story-orb story-float"
          style={{
            width: 160,
            height: 160,
            bottom: -50,
            left: '4%',
            background: 'radial-gradient(circle, rgba(217,107,67,0.14) 0%, rgba(217,107,67,0) 70%)',
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="kicker story-hero-anim">
            <span className="kicker-dot" /> Our Story
          </span>
          <h1 className="story-hero-anim">
            Over 11 Years of Healthcare, Education &amp; Hope
          </h1>
          <p className="story-hero-anim">
            From grassroots education in Darrang, Assam to life-changing cleft care
            across India.
          </p>
        </div>
      </section>

      {/* Highlight Facts Strip */}
      <section className="section-pad" style={{ paddingBottom: 24 }}>
        <div className="container">
          <div
            className="story-stats-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 16,
            }}
          >
            {STORY_HIGHLIGHTS.map(({ icon: Icon, label, value, suffix, text, raw }) => (
              <div
                key={label}
                className="story-stat-card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  background: 'var(--white)',
                  border: '1px solid var(--line)',
                  borderRadius: 'var(--r-md)',
                  padding: '18px 20px',
                  boxShadow: '0 8px 20px rgba(11, 79, 74, 0.04)',
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: 'var(--aqua-wash)',
                    color: 'var(--aqua-deep)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    border: '1px solid var(--line)',
                  }}
                >
                  <Icon size={20} />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      color: 'var(--ink-muted)',
                      fontWeight: 600,
                    }}
                  >
                    {label}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: '1.3rem',
                      fontWeight: 700,
                      color: 'var(--ink)',
                      lineHeight: 1.2,
                    }}
                  >
                    {raw ? raw : text ? text : <CountUp value={`${value}${suffix}`} plain />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Animated Timeline Narrative */}
      <section className="section-pad" style={{ paddingTop: 28 }}>
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="story-timeline-wrap">
            <div className="story-timeline-track">
              <div ref={timelineLineRef} className="story-timeline-fill" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              {STORY_CHAPTERS.map((chapter) => {
                const Icon = chapter.icon;
                return (
                  <article
                    key={chapter.id}
                    className="story-chapter-card"
                    style={{
                      background: chapter.bg,
                      border: '1px solid var(--line)',
                      borderTop: `3px solid ${chapter.accent}`,
                      borderRadius: 'var(--r-lg)',
                      padding: 'clamp(24px, 3.5vw, 38px)',
                      boxShadow: '0 12px 30px rgba(11, 79, 74, 0.05)',
                    }}
                  >
                    <div
                      className="story-step-dot"
                      style={{ background: chapter.accent }}
                    >
                      {chapter.step}
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: chapter.accent === 'var(--coral)' ? 'var(--coral)' : 'var(--aqua-deep)',
                        marginBottom: 8,
                      }}
                    >
                      <Icon size={15} /> {chapter.eyebrow}
                    </div>

                    <h2
                      style={{
                        fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)',
                        marginBottom: 14,
                        color: 'var(--ink)',
                      }}
                    >
                      {chapter.title}
                    </h2>

                    <p
                      style={{
                        fontSize: '1rem',
                        lineHeight: 1.85,
                        color: 'var(--ink)',
                      }}
                    >
                      {chapter.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="section-pad-tint">
        <div className="container">
          <div style={{ marginBottom: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className="kicker">
                <span className="kicker-dot" /> Our Team
              </span>
              <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.35rem)', marginBottom: 6 }}>
                People Behind Our Mission
              </h2>
              <p style={{ color: 'var(--ink-muted)', maxWidth: 600 }}>
                Meet the dedicated leaders and field team working every day to bring
                healthcare and education closer to underserved families.
              </p>
            </div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: '0.8rem',
                fontWeight: 600,
                color: 'var(--aqua-deep)',
                background: 'var(--white)',
                border: '1px solid var(--line)',
                borderRadius: 999,
                padding: '6px 14px',
              }}
            >
              <Sparkles size={14} /> {ABOUT_TEAM.length} Dedicated Members
            </span>
          </div>

          <div className="grid-3 story-team-grid">
            {ABOUT_TEAM.map((member) => (
              <article key={member.name} className="photo-card story-team-card">
                <div className="story-team-img-wrap">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="about-portrait-img"
                  />
                </div>
                <div className="photo-card-body" style={{ position: 'relative' }}>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: 4 }}>{member.name}</h3>
                  <p
                    style={{
                      fontSize: '0.88rem',
                      color: 'var(--emerald)',
                      fontWeight: 600,
                    }}
                  >
                    {member.role}
                  </p>
                  <div className="story-team-accent" />
                </div>
              </article>
            ))}
          </div>

          {/* Animated Call to Action Banner */}
          <div
            className="story-cta-banner"
            style={{
              marginTop: 52,
              background: 'linear-gradient(135deg, var(--aqua-dark) 0%, var(--aqua-deep) 100%)',
              borderRadius: 'var(--r-lg)',
              padding: 'clamp(30px, 4vw, 48px) clamp(24px, 4vw, 42px)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 24,
              color: 'var(--white)',
              boxShadow: '0 22px 46px rgba(11, 79, 74, 0.22)',
            }}
          >
            <div
              className="story-orb story-float"
              style={{
                width: 240,
                height: 240,
                right: -60,
                top: -80,
                background: 'rgba(255, 255, 255, 0.08)',
              }}
            />
            <div style={{ maxWidth: 600, position: 'relative', zIndex: 1 }}>
              <h3
                style={{
                  color: 'var(--white)',
                  fontSize: 'clamp(1.45rem, 2.8vw, 2rem)',
                  marginBottom: 8,
                }}
              >
                Join Us in Building a Future Where No Child Is Left Behind
              </h3>
              <p style={{ color: '#d6efec', fontSize: '0.96rem' }}>
                Your support helps provide free cleft care, nutrition, and education
                across underserved communities.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-coral"
              onClick={() => onOpenDonate(1500)}
              style={{ position: 'relative', zIndex: 1 }}
            >
              <Heart size={15} fill="currentColor" /> Support Our Mission
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
