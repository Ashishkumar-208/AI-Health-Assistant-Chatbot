import React, { useState } from 'react';
import { profileAPI } from '../services/api';
import './Profile.css';

export default function Profile({ user, onUpdateUser }) {
  const [tab, setTab] = useState('info');
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [pwForm, setPwForm] = useState({ current_password: '', new_password: '', confirm: '' });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });

  const showMsg = (type, text) => { setMsg({ type, text }); setTimeout(() => setMsg({ type:'', text:'' }), 4000); };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await profileAPI.updateProfile({ name: form.name, phone: form.phone });
      onUpdateUser({ ...user, ...updated });
      showMsg('success', 'Profile updated successfully!');
    } catch { showMsg('error', 'Failed to update profile.'); }
    finally { setSaving(false); }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (pwForm.new_password !== pwForm.confirm) { showMsg('error', 'New passwords do not match.'); return; }
    if (pwForm.new_password.length < 6) { showMsg('error', 'Password must be at least 6 characters.'); return; }
    setSaving(true);
    try {
      await profileAPI.updatePassword(pwForm.current_password, pwForm.new_password);
      showMsg('success', 'Password changed successfully!');
      setPwForm({ current_password: '', new_password: '', confirm: '' });
    } catch (err) {
      showMsg('error', err.response?.data?.detail || 'Failed to change password.');
    } finally { setSaving(false); }
  };

  const initials = user?.name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'U';

  return (
    <div className="profile-page">
      {/* Header card */}
      <div className="profile-hero">
        <div className="profile-hero-bg" />
        <div className="profile-avatar-wrap">
          <div className="profile-avatar">{initials}</div>
          <div className="profile-avatar-ring" />
        </div>
        <div className="profile-hero-info">
          <h2>{user?.name}</h2>
          <p>{user?.email}</p>
          {user?.phone && <span className="profile-phone-badge">📞 {user.phone}</span>}
        </div>
        <div className="profile-joined">
          <span>Member since {user?.created_at ? new Date(user.created_at).toLocaleDateString('en-IN', { month:'long', year:'numeric' }) : '—'}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="profile-tabs">
        <button className={`profile-tab ${tab === 'info' ? 'active' : ''}`} onClick={() => setTab('info')}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
          </svg>
          Personal Info
        </button>
        <button className={`profile-tab ${tab === 'security' ? 'active' : ''}`} onClick={() => setTab('security')}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          Security
        </button>
      </div>

      {msg.text && (
        <div className={`profile-alert ${msg.type === 'success' ? 'alert-success' : 'alert-error'}`}>
          {msg.type === 'success' ? '✅' : '⚠️'} {msg.text}
        </div>
      )}

      {tab === 'info' && (
        <div className="profile-card">
          <h3>Personal Information</h3>
          <form onSubmit={handleSaveProfile} className="profile-form">
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" value={user?.email || ''} disabled className="input-disabled" />
                <span className="field-note">Email cannot be changed</span>
              </div>
            </div>
            <div className="form-group" style={{ maxWidth: '340px' }}>
              <label>Phone Number <span className="optional">(optional)</span></label>
              <input
                type="tel"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98765 43210"
              />
            </div>
            <button type="submit" className="profile-save-btn" disabled={saving}>
              {saving ? <span className="spinner-sm" /> : 'Save Changes'}
            </button>
          </form>
        </div>
      )}

      {tab === 'security' && (
        <div className="profile-card">
          <h3>Change Password</h3>
          <p className="profile-card-desc">Choose a strong password to keep your account secure.</p>
          <form onSubmit={handleChangePassword} className="profile-form">
            <div className="form-group" style={{ maxWidth: '380px' }}>
              <label>Current Password</label>
              <input
                type="password"
                value={pwForm.current_password}
                onChange={e => setPwForm({ ...pwForm, current_password: e.target.value })}
                placeholder="Enter current password"
                required
              />
            </div>
            <div className="form-group" style={{ maxWidth: '380px' }}>
              <label>New Password</label>
              <input
                type="password"
                value={pwForm.new_password}
                onChange={e => setPwForm({ ...pwForm, new_password: e.target.value })}
                placeholder="At least 6 characters"
                required
              />
            </div>
            <div className="form-group" style={{ maxWidth: '380px' }}>
              <label>Confirm New Password</label>
              <input
                type="password"
                value={pwForm.confirm}
                onChange={e => setPwForm({ ...pwForm, confirm: e.target.value })}
                placeholder="Repeat new password"
                required
              />
            </div>
            <button type="submit" className="profile-save-btn" disabled={saving}>
              {saving ? <span className="spinner-sm" /> : 'Update Password'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
