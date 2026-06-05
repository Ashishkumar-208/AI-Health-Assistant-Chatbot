import React, { useState } from 'react';
import AIChat        from './AIChat';
import Appointments  from './Appointments';
import DoctorList    from './DoctorList';
import HospitalList  from './HospitalList';
import Profile       from './Profile';
import './Dashboard.css';

const navItems = [
  { id: 'chat',         label: 'AI Chat',       icon: ChatIcon },
  { id: 'doctors',      label: 'Find Doctors',   icon: DoctorIcon },
  { id: 'hospitals',    label: 'Hospitals',      icon: HospitalIcon },
  { id: 'appointments', label: 'Appointments',   icon: CalendarIcon },
  { id: 'profile',      label: 'Profile',        icon: UserIcon },
];

export default function Dashboard({ user, onLogout, onUpdateUser }) {
  const [active, setActive]       = useState('chat');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (active) {
      case 'chat':         return <AIChat user={user} />;
      case 'doctors':      return <DoctorList />;
      case 'hospitals':    return <HospitalList />;
      case 'appointments': return <Appointments />;
      case 'profile':      return <Profile user={user} onUpdateUser={onUpdateUser} />;
      default:             return <AIChat user={user} />;
    }
  };

  const handleNav = (id) => { setActive(id); setSidebarOpen(false); };

  return (
    <div className="dash">
      {sidebarOpen && <div className="dash-overlay" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className={`dash-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="sidebar-logo">
            <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="8" fill="white"/>
              <path d="M14 7v14M7 14h14" stroke="url(#dbl)" strokeWidth="3" strokeLinecap="round"/>
              <defs><linearGradient id="dbl" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop stopColor="#ec4899"/><stop offset="1" stopColor="#8b5cf6"/>
              </linearGradient></defs>
            </svg>
          </div>
          <div>
            <div className="sidebar-brand-name">AI Health</div>
            <div className="sidebar-brand-sub">Chatbot</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`sidebar-item ${active === id ? 'active' : ''}`}
              onClick={() => handleNav(id)}
            >
              <Icon />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="sidebar-avatar">{user?.name?.charAt(0).toUpperCase() || 'U'}</div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{user?.name || 'User'}</div>
              <div className="sidebar-user-email">{user?.email || ''}</div>
            </div>
          </div>
          <button className="sidebar-logout" onClick={onLogout} title="Logout">
            <LogoutIcon />
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="dash-main">
        <div className="dash-topbar">
          <button className="topbar-menu" onClick={() => setSidebarOpen(true)}><MenuIcon /></button>
          <div className="topbar-title">{navItems.find(n => n.id === active)?.label || 'Dashboard'}</div>
          <div className="topbar-avatar">{user?.name?.charAt(0).toUpperCase() || 'U'}</div>
        </div>
        <div className="dash-content">{renderContent()}</div>
      </div>
    </div>
  );
}

// ── Icons ─────────────────────────────────────────────────────────────────
function ChatIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
}
function DoctorIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
}
function HospitalIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M12 7v6m-3-3h6"/></svg>;
}
function CalendarIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
}
function UserIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
}
function LogoutIcon() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>;
}
function MenuIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>;
}
