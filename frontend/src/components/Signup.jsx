import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './Auth.css';

export default function Signup({ onSignup }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'', confirm:'', phone:'' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) { setError('Passwords do not match'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    if (!agreed) { setError('Please agree to Terms of Use and Privacy Policy'); return; }
    setLoading(true);
    try {
      const data = await authAPI.signup(form.name, form.email, form.password, form.phone || null);
      onSignup(data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      {/* Top hero */}
      <div className="auth-hero signup-hero">
        <div className="hero-blobs">
          <div className="blob blob1" /><div className="blob blob2" /><div className="blob blob3" />
        </div>
        <div className="hero-inner">
          <div className="hero-brand">
            <div className="hero-logo">
              <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="7" fill="white"/>
                <path d="M14 7v14M7 14h14" stroke="url(#sl)" strokeWidth="3" strokeLinecap="round"/>
                <defs><linearGradient id="sl" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#ec4899"/><stop offset="1" stopColor="#8b5cf6"/>
                </linearGradient></defs>
              </svg>
            </div>
            <span>AI Health Chatbot</span>
          </div>

          <div className="hero-illustration signup-ill">
            <div className="robot-wrap">
              <div className="robot-body">
                <div className="robot-head">
                  <div className="robot-eyes"><span/><span/></div>
                  <div className="robot-mouth"/>
                </div>
                <div className="robot-torso">
                  <div className="robot-cross">+</div>
                </div>
                <div className="robot-arms">
                  <div className="arm arm-l"/><div className="arm arm-r"/>
                </div>
              </div>
            </div>
            <div className="float-icon fi1">❤️</div>
            <div className="float-icon fi2">🛡️</div>
            <div className="float-icon fi3">💊</div>
          </div>

          <h1 className="hero-title">Create Your<br/><span className="title-grad">Healthier Future</span></h1>
          <p className="hero-sub">Join AI Health Assistant and take the first step towards a better you.</p>

          <div className="hero-features">
            <div className="hf-item"><span>🤖</span> AI Insights</div>
            <div className="hf-item"><span>🔒</span> Secure & Safe</div>
            <div className="hf-item"><span>🔔</span> Smart Reminders</div>
            <div className="hf-item"><span>📊</span> Health Tracking</div>
          </div>
        </div>
      </div>

      {/* Bottom form */}
      <div className="auth-form-section">
        <div className="auth-card">
          <h2>Sign Up</h2>
          <p className="form-sub">Let's create your account</p>

          {error && <div className="auth-error">⚠️ {error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="input-field">
              <span className="field-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
              </span>
              <input type="text" name="name" value={form.name}
                onChange={handleChange} placeholder="Full Name" required autoFocus />
            </div>

            <div className="input-field">
              <span className="field-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </span>
              <input type="email" name="email" value={form.email}
                onChange={handleChange} placeholder="Email Address" required />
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

            <div className="input-field">
              <span className="field-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </span>
              <input type="password" name="confirm" value={form.confirm}
                onChange={handleChange} placeholder="Confirm Password" required />
            </div>

            <label className="agree-row">
              <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
              <span>I agree to the <a href="#">Terms of Use</a> and <a href="#">Privacy Policy</a></span>
            </label>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? <span className="auth-spinner" /> : <>Create Account <span>→</span></>}
            </button>
          </form>

          <p className="auth-switch">Already have an account? <Link to="/login">Login</Link></p>
        </div>
      </div>
    </div>
  );
}