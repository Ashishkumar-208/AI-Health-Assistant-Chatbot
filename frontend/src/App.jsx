import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './components/Landing';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import { getUser, isTokenExpired, clearAuthData } from './services/api';

const ProtectedRoute = ({ children, user }) =>
  user ? children : <Navigate to="/login" replace />;

function App() {
  const [user, setUser] = useState(() => {
    if (isTokenExpired()) { clearAuthData(); return null; }
    return getUser();
  });

  const handleAuth   = (u) => setUser(u);
  const handleLogout = () => { clearAuthData(); setUser(null); };

  return (
    <Router>
      <Routes>
        <Route path="/"       element={user ? <Navigate to="/dashboard" replace /> : <Landing />} />
        <Route path="/login"  element={user ? <Navigate to="/dashboard" replace /> : <Login  onLogin={handleAuth} />} />
        <Route path="/signup" element={user ? <Navigate to="/dashboard" replace /> : <Signup onSignup={handleAuth} />} />
        <Route path="/dashboard" element={
          <ProtectedRoute user={user}>
            <Dashboard user={user} onLogout={handleLogout} onUpdateUser={setUser} />
          </ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
