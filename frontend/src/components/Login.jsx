import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './Auth.css';

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await authAPI.login(form.email, form.password);
      onLogin(data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Top hero section */}
      <div className="auth-hero login-hero">
        <div className="hero-blobs">
          <div className="blob blob1" /><div className="blob blob2" /><div className="blob blob3" />
        </div>
        <div className="hero-inner">
          <div className="hero-brand">
            <div className="hero-logo">
              <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="7" fill="white"/>
                <path d="M14 7v14M7 14h14" stroke="url(#hl)" strokeWidth="3" strokeLinecap="round"/>
                <defs><linearGradient id="hl" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#ec4899"/><stop offset="1" stopColor="#8b5cf6"/>
                </linearGradient></defs>
              </svg>
            </div>
            <span>AI Health Chatbot</span>
          </div>

          <div className="hero-illustration login-ill">
            <div className="brain-wrap">🧠</div>
            <div className="float-card fc1"><span>❤️</span><div><div className="fc-label">Heart Rate</div><div className="fc-val">72 bpm</div></div></div>
            <div className="float-card fc2"><span>🏃</span><div><div className="fc-label">Steps</div><div className="fc-val">8,432</div></div></div>
            <div className="float-card fc3"><span>😴</span><div><div className="fc-label">Sleep</div><div className="fc-val">8.5 hrs</div></div></div>
          </div>

          <h1 className="hero-title">Welcome Back 👋</h1>
          <p className="hero-sub">Login to continue your health journey with AI Health Assistant.</p>
        </div>
      </div>

      {/* Bottom form card */}
      <div className="auth-form-section">
        <div className="auth-card">
          <h2>Login</h2>
          <p className="form-sub">Welcome back! Please login to your account</p>

          {error && <div className="auth-error">⚠️ {error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="input-field">
              <span className="field-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </span>
              <input type="email" name="email" value={form.email}
                onChange={handleChange} placeholder="Email Address" required autoFocus />
            </div>

            <div className="input-field">
              <span className="field-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </span>
              <input type={showPass ? 'text' : 'password'} name="password"
                value={form.password} onChange={handleChange} placeholder="Password" required />
              <button type="button" className="eye-btn" onClick={() => setShowPass(!showPass)}>
                {showPass
                  ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                }
              </button>
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? <span className="auth-spinner" /> : <>Login <span>→</span></>}
            </button>
          </form>

          <p className="auth-switch">Don't have an account? <Link to="/signup">Sign Up</Link></p>
        </div>
      </div>
    </div>
  );
}