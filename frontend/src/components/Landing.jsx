import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

const features = [
  { icon: '💬', title: 'AI Health Chat',        desc: 'Get instant answers to your health questions.',           color: 'pink' },
  { icon: '📅', title: 'Appointment Booking',   desc: 'Book, manage and track appointments easily.',             color: 'purple' },
  { icon: '📋', title: 'Health Records',        desc: 'Store and access your chat history securely.',           color: 'teal' },
  { icon: '📊', title: 'Health Analytics',      desc: 'Track your health stats with smart insights.',           color: 'blue' },
  { icon: '🔒', title: 'Secure & Private',      desc: 'Your data is encrypted with JWT authentication and advanced security.', color: 'indigo' },
];

const steps = [
  { num: '1', icon: '🔍', title: 'Ask or Search',  desc: 'Ask your health question or search symptoms.' },
  { num: '2', icon: '✨', title: 'AI Analysis',    desc: 'Our AI analyzes and provides accurate guidance.' },
  { num: '3', icon: '❤️', title: 'Get Better',     desc: 'Follow recommendations and stay healthy.' },
];

export default function Landing() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="landing">
      {/* ── Navbar ── */}
      <nav className={`land-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="land-nav-inner">
          <div className="land-brand">
            <div className="land-logo-pill">
              <svg width="18" height="18" viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="8" fill="white"/>
                <path d="M14 7v14M7 14h14" stroke="url(#nl)" strokeWidth="3" strokeLinecap="round"/>
                <defs><linearGradient id="nl" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#ec4899"/><stop offset="1" stopColor="#8b5cf6"/>
                </linearGradient></defs>
              </svg>
            </div>
            <span className="land-brand-name">AI Health Chatbot</span>
          </div>
          <div className="land-nav-links">
            <a href="#features">Features</a>
            <a href="#how">How It Works</a>
            <a href="#about">About</a>
          </div>
          <div className="land-nav-actions">
            <button className="nav-signin" onClick={() => navigate('/login')}>Sign In</button>
            <button className="nav-getstarted" onClick={() => navigate('/signup')}>Get Started</button>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="land-hero">
        {/* BG blobs */}
        <div className="hero-blob blob-1" />
        <div className="hero-blob blob-2" />
        <div className="hero-blob blob-3" />

        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-star">⭐</span>
            Powered by Google Gemini AI
          </div>
          <h1 className="hero-h1">
            Your Personal<br/>
            <span className="hero-gradient-text">AI Health Chatbot</span>
          </h1>
          <p className="hero-desc">
            Get instant health guidance, book doctor appointments,<br/>
            and manage your healthcare journey — all in one platform.
          </p>
          <div className="hero-btns">
            <button className="hero-btn-primary" onClick={() => navigate('/signup')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="10"/>
                <polygon points="10 8 16 12 10 16 10 8" fill="white"/>
              </svg>
              Start for Free
            </button>
            <button className="hero-btn-secondary" onClick={() => navigate('/signup')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polygon points="10 8 16 12 10 16 10 8"/>
              </svg>
              Watch Demo
            </button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="stat-num pink">100%</span>
              <span className="stat-lbl">Secure</span>
            </div>
            <div className="stat-divider"/>
            <div className="hero-stat">
              <span className="stat-num purple">AI</span>
              <span className="stat-lbl">Powered</span>
            </div>
            <div className="stat-divider"/>
            <div className="hero-stat">
              <span className="stat-num blue">24/7</span>
              <span className="stat-lbl">Available</span>
            </div>
          </div>
        </div>

        {/* 3D Doctor illustration (CSS-based) */}
        <div className="hero-illustration">
          <div className="hero-ill-glow" />
          <div className="hero-doctor-card">
            <div className="doctor-figure">
              <div className="doctor-head">
                <div className="doctor-face">
                  <div className="doctor-hair" />
                  <div className="doctor-eyes">
                    <div className="eye"/><div className="eye"/>
                  </div>
                  <div className="doctor-smile"/>
                </div>
              </div>
              <div className="doctor-body">
                <div className="doctor-coat">
                  <div className="coat-collar" />
                  <div className="stethoscope" />
                  <div className="doctor-tablet">
                    <div className="tablet-screen">
                      <div className="tablet-line" />
                      <div className="tablet-line short" />
                      <div className="tablet-line" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Floating icons */}
            <div className="float-icon fi-chat">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <div className="float-icon fi-heart">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </div>
            <div className="float-icon fi-pill">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M10.5 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H20a2 2 0 0 1 2 2v3"/>
                <circle cx="18" cy="18" r="3"/>
                <path d="M18 15v6"/>
              </svg>
            </div>
            <div className="float-icon fi-shield">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="land-features" id="features">
        <div className="section-inner">
          <h2 className="section-h2">Everything you need for your health</h2>
          <p className="section-sub">A complete healthcare management platform at zero cost</p>
          <div className="features-grid">
            {features.map(f => (
              <div className={`feat-card fc-${f.color}`} key={f.title}>
                <div className={`feat-icon-wrap fi-${f.color}`}>
                  <span>{f.icon}</span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="land-how" id="how">
        <div className="section-inner">
          <h2 className="section-h2">How it works</h2>
          <p className="section-sub">Simple steps to better health</p>
          <div className="steps-row">
            {steps.map((s, i) => (
              <React.Fragment key={s.num}>
                <div className="step-card">
                  <div className="step-num">{s.num}</div>
                  <div className="step-icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="step-arrow">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="url(#sarrow)" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12 5 19 12 12 19"/>
                      <defs><linearGradient id="sarrow" x1="0" y1="0" x2="24" y2="0" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#ec4899"/><stop offset="1" stopColor="#8b5cf6"/>
                      </linearGradient></defs>
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="land-cta">
        <div className="cta-blob cta-blob-l" />
        <div className="cta-blob cta-blob-r" />
        <div className="cta-inner">
          <h2>Join thousands of users taking charge of their health</h2>
          <button className="cta-btn" onClick={() => navigate('/signup')}>
            Create Free Account →
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="land-footer">
        <div className="footer-inner">
          <div className="footer-badges">
            <span>🛡️ Trusted by 10,000+ users</span>
            <span>🔒 HIPAA Compliant</span>
            <span>✅ 100% Data Protection</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
