import React, { useState, useEffect, useCallback } from 'react';
import { appointmentsAPI, doctorsAPI } from '../services/api';
import './Appointments.css';

const STATUS_CONFIG = {
  scheduled:  { label: 'Scheduled',  color: 'blue',  icon: '📅' },
  completed:  { label: 'Completed',  color: 'green', icon: '✅' },
  cancelled:  { label: 'Cancelled',  color: 'red',   icon: '❌' },
};

function AppointmentCard({ apt, onCancel }) {
  const cfg = STATUS_CONFIG[apt.status] || STATUS_CONFIG.scheduled;
  return (
    <div className={`apt-card apt-${cfg.color}`}>
      <div className="apt-card-header">
        <div className="apt-doctor">
          <div className="apt-doctor-avatar">{apt.doctor_name.charAt(3)?.toUpperCase() || 'D'}</div>
          <div>
            <div className="apt-doctor-name">{apt.doctor_name}</div>
            <div className="apt-doctor-spec">{apt.specialization}</div>
            {apt.hospital_name && (
              <div className="apt-hospital-name">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                </svg>
                {apt.hospital_name}
              </div>
            )}
          </div>
        </div>
        <span className={`apt-status status-${cfg.color}`}>{cfg.icon} {cfg.label}</span>
      </div>
      <div className="apt-card-body">
        <div className="apt-detail">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          <span>{apt.appointment_date} at {apt.appointment_time}</span>
        </div>
        {apt.reason && (
          <div className="apt-detail">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
            <span>{apt.reason}</span>
          </div>
        )}
      </div>
      {apt.status === 'scheduled' && (
        <div className="apt-card-footer">
          <button className="apt-cancel-btn" onClick={() => onCancel(apt.id)}>
            Cancel Appointment
          </button>
        </div>
      )}
    </div>
  );
}

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading]           = useState(true);
  const [activeTab, setActiveTab]       = useState('upcoming');
  const [showForm, setShowForm]         = useState(false);
  const [submitting, setSubmitting]     = useState(false);
  const [error, setError]               = useState('');
  const [success, setSuccess]           = useState('');
  const [doctors, setDoctors]           = useState([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [useDoctor, setUseDoctor]       = useState(false);
  const [form, setForm] = useState({
    doctor_name: '', specialization: '', appointment_date: '',
    appointment_time: '', reason: '',
  });

  const loadAppointments = useCallback(async () => {
    setLoading(true);
    try { const data = await appointmentsAPI.getAll(); setAppointments(data); }
    catch { /* silent */ }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadAppointments(); }, [loadAppointments]);

  // Load doctors for select
  useEffect(() => {
    if (showForm) {
      doctorsAPI.getAll().then(setDoctors).catch(() => {});
    }
  }, [showForm]);

  // Auto-fill form when doctor selected
  const handleDoctorSelect = (e) => {
    const id = e.target.value;
    setSelectedDoctorId(id);
    if (!id) return;
    const doc = doctors.find(d => String(d.id) === String(id));
    if (doc) {
      setForm(f => ({
        ...f,
        doctor_name: doc.name,
        specialization: doc.specialization,
      }));
    }
  };

  const now = new Date().toISOString().split('T')[0];
  const upcoming  = appointments.filter(a => a.status === 'scheduled' && a.appointment_date >= now);
  const past      = appointments.filter(a => a.status === 'completed' || (a.status === 'scheduled' && a.appointment_date < now));
  const cancelled = appointments.filter(a => a.status === 'cancelled');
  const tabData   = { upcoming, past, cancelled };
  const tabLabels = {
    upcoming:  `Upcoming (${upcoming.length})`,
    past:      `Past (${past.length})`,
    cancelled: `Cancelled (${cancelled.length})`,
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this appointment?')) return;
    try {
      await appointmentsAPI.cancel(id);
      setSuccess('Appointment cancelled.');
      loadAppointments();
      setTimeout(() => setSuccess(''), 3000);
    } catch { setError('Failed to cancel.'); setTimeout(() => setError(''), 3000); }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    setSubmitting(true);
    const selectedDoc = doctors.find(d => String(d.id) === String(selectedDoctorId));
    try {
      await appointmentsAPI.create({
        ...form,
        doctor_id:    selectedDoc?.id || null,
        hospital_name: selectedDoc?.hospital_name || null,
      });
      setSuccess('Appointment booked successfully! 🎉');
      setForm({ doctor_name:'', specialization:'', appointment_date:'', appointment_time:'', reason:'' });
      setSelectedDoctorId('');
      setShowForm(false);
      setActiveTab('upcoming');
      loadAppointments();
      setTimeout(() => setSuccess(''), 4000);
    } catch (err) {
      setError(err.response?.data?.detail || 'Booking failed. Please try again.');
    } finally { setSubmitting(false); }
  };

  const specializations = [
    'General Physician','Cardiologist','Dermatologist','Neurologist',
    'Orthopedic Surgeon','Pediatrician','Psychiatrist','Gynecologist',
    'Ophthalmologist','ENT Specialist','Endocrinologist','Gastroenterologist',
    'Pulmonologist','Urologist','Other',
  ];

  return (
    <div className="appointments">
      <div className="apt-header">
        <div>
          <h2>Appointments</h2>
          <p>Manage your healthcare appointments</p>
        </div>
        <button className="apt-book-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? '× Close' : '+ Book Appointment'}
        </button>
      </div>

      {error   && <div className="apt-alert apt-alert-error">⚠️ {error}</div>}
      {success && <div className="apt-alert apt-alert-success">✅ {success}</div>}

      {/* Booking Form */}
      {showForm && (
        <div className="apt-form-wrap">
          <h3>New Appointment</h3>

          {/* Toggle: pick from doctors list or manual */}
          <div className="apt-source-toggle">
            <button
              type="button"
              className={`source-btn ${useDoctor ? 'active' : ''}`}
              onClick={() => setUseDoctor(true)}
            >
              👨‍⚕️ Choose from Doctors
            </button>
            <button
              type="button"
              className={`source-btn ${!useDoctor ? 'active' : ''}`}
              onClick={() => { setUseDoctor(false); setSelectedDoctorId(''); }}
            >
              ✏️ Enter Manually
            </button>
          </div>

          <form onSubmit={handleSubmit} className="apt-form">
            {useDoctor && (
              <div className="form-group">
                <label>Select Doctor</label>
                <select value={selectedDoctorId} onChange={handleDoctorSelect} required={useDoctor}>
                  <option value="">— Choose a doctor —</option>
                  {doctors.map(d => (
                    <option key={d.id} value={d.id}>
                      {d.name} — {d.specialization} ({d.hospital_name || 'Independent'})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="apt-form-grid">
              <div className="form-group">
                <label>Doctor Name</label>
                <input
                  type="text" name="doctor_name"
                  value={form.doctor_name}
                  onChange={handleChange}
                  placeholder="Dr. Jane Smith"
                  required
                  readOnly={useDoctor && !!selectedDoctorId}
                />
              </div>
              <div className="form-group">
                <label>Specialization</label>
                {useDoctor && selectedDoctorId ? (
                  <input type="text" value={form.specialization} readOnly />
                ) : (
                  <select name="specialization" value={form.specialization} onChange={handleChange} required>
                    <option value="">Select specialization</option>
                    {specializations.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                )}
              </div>
              <div className="form-group">
                <label>Appointment Date</label>
                <input type="date" name="appointment_date" min={now}
                  value={form.appointment_date} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Appointment Time</label>
                <input type="time" name="appointment_time"
                  value={form.appointment_time} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Reason <span className="optional">(optional)</span></label>
              <textarea name="reason" rows={3}
                placeholder="Describe your reason..."
                value={form.reason} onChange={handleChange} />
            </div>

            <div className="apt-form-actions">
              <button type="button" className="apt-cancel-form-btn" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button type="submit" className="apt-submit-btn" disabled={submitting}>
                {submitting
                  ? <span className="auth-spinner" style={{width:'18px',height:'18px',borderWidth:'2px'}}/>
                  : '✅ Book Appointment'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tabs */}
      <div className="apt-tabs">
        {Object.keys(tabLabels).map(tab => (
          <button
            key={tab}
            className={`apt-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >{tabLabels[tab]}</button>
        ))}
      </div>

      {loading ? (
        <div className="apt-loading">
          <span className="auth-spinner" style={{ width:28, height:28, borderColor:'#ede9fe', borderTopColor:'#8b5cf6' }} />
        </div>
      ) : tabData[activeTab].length === 0 ? (
        <div className="apt-empty">
          <div className="apt-empty-icon">📋</div>
          <p>No {activeTab} appointments</p>
          {activeTab === 'upcoming' && (
            <button className="apt-book-btn" style={{ margin: '0 auto' }} onClick={() => setShowForm(true)}>
              Book your first appointment
            </button>
          )}
        </div>
      ) : (
        <div className="apt-list">
          {tabData[activeTab].map(apt => (
            <AppointmentCard key={apt.id} apt={apt} onCancel={handleCancel} />
          ))}
        </div>
      )}
    </div>
  );
}
