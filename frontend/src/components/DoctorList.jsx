import React, { useState, useEffect } from 'react';
import { doctorsAPI, appointmentsAPI } from '../services/api';
import './DoctorList.css';

function StarRating({ rating }) {
  return (
    <div className="star-rating">
      {[1,2,3,4,5].map(s => (
        <svg key={s} width="13" height="13" viewBox="0 0 24 24"
          fill={s <= Math.round(rating) ? '#f59e0b' : 'none'}
          stroke="#f59e0b" strokeWidth="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
      <span>{rating.toFixed(1)}</span>
    </div>
  );
}

function BookingModal({ doctor, onClose, onBooked }) {
  const [form, setForm] = useState({
    appointment_date: '',
    appointment_time: '',
    reason: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await appointmentsAPI.create({
        doctor_name:      doctor.name,
        specialization:   doctor.specialization,
        appointment_date: form.appointment_date,
        appointment_time: form.appointment_time,
        reason:           form.reason || null,
        doctor_id:        doctor.id,
        hospital_name:    doctor.hospital_name || null,
      });
      onBooked();
    } catch (err) {
      setError(err.response?.data?.detail || 'Booking failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-doc-info">
            <div className="modal-avatar" style={{ background: doctor.image_placeholder || '#8b5cf6' }}>
              {doctor.name.charAt(4).toUpperCase()}
            </div>
            <div>
              <h3>{doctor.name}</h3>
              <p>{doctor.specialization}</p>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        {error && <div className="modal-error">{error}</div>}

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Appointment Date</label>
            <input type="date" min={today} value={form.appointment_date}
              onChange={e => setForm({ ...form, appointment_date: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Preferred Time</label>
            <input type="time" value={form.appointment_time}
              onChange={e => setForm({ ...form, appointment_time: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Reason <span className="optional">(optional)</span></label>
            <textarea rows={3} placeholder="Describe your concern..."
              value={form.reason} onChange={e => setForm({ ...form, reason: e.target.value })} />
          </div>
          <div className="modal-fee-row">
            <span>Consultation Fee</span>
            <span className="modal-fee">₹{doctor.consultation_fee}</span>
          </div>
          <button type="submit" className="modal-book-btn" disabled={loading}>
            {loading ? <span className="spin-sm" /> : '✅ Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  );
}

function DoctorCard({ doctor, onBook }) {
  const days = doctor.available_days?.split(',') || [];
  return (
    <div className="doc-card">
      <div className="doc-card-top">
        <div className="doc-avatar" style={{ background: doctor.image_placeholder || '#8b5cf6' }}>
          {doctor.name.split(' ').slice(-1)[0]?.charAt(0) || 'D'}
        </div>
        <div className="doc-badge">
          {doctor.is_available ? <span className="badge-avail">● Available</span> : <span className="badge-unavail">● Busy</span>}
        </div>
      </div>
      <div className="doc-card-body">
        <h3 className="doc-name">{doctor.name}</h3>
        <p className="doc-spec">{doctor.specialization}</p>
        {doctor.hospital_name && (
          <p className="doc-hospital">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            </svg>
            {doctor.hospital_name}
          </p>
        )}
        <p className="doc-qual">{doctor.qualification}</p>
        <div className="doc-stats-row">
          <div className="doc-stat">
            <span className="ds-val">{doctor.experience_years}+</span>
            <span className="ds-lbl">Years Exp</span>
          </div>
          <div className="doc-stat-divider" />
          <div className="doc-stat">
            <span className="ds-val">{(doctor.patients_count / 1000).toFixed(1)}k</span>
            <span className="ds-lbl">Patients</span>
          </div>
          <div className="doc-stat-divider" />
          <div className="doc-stat">
            <span className="ds-val">₹{doctor.consultation_fee}</span>
            <span className="ds-lbl">Fee</span>
          </div>
        </div>
        <StarRating rating={doctor.rating} />
        <div className="doc-days">
          {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => (
            <span key={d} className={`day-chip ${days.includes(d) ? 'day-on' : 'day-off'}`}>{d}</span>
          ))}
        </div>
        <p className="doc-time">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
          {doctor.available_time}
        </p>
      </div>
      <div className="doc-card-footer">
        <button className="doc-book-btn" onClick={() => onBook(doctor)} disabled={!doctor.is_available}>
          {doctor.is_available ? 'Book Appointment' : 'Not Available'}
        </button>
      </div>
    </div>
  );
}

export default function DoctorList() {
  const [doctors, setDoctors]           = useState([]);
  const [filtered, setFiltered]         = useState([]);
  const [specializations, setSpecializations] = useState([]);
  const [selectedSpec, setSelectedSpec] = useState('');
  const [search, setSearch]             = useState('');
  const [loading, setLoading]           = useState(true);
  const [bookingDoc, setBookingDoc]     = useState(null);
  const [successMsg, setSuccessMsg]     = useState('');

  useEffect(() => {
    (async () => {
      try {
        const [docs, specs] = await Promise.all([
          doctorsAPI.getAll(),
          doctorsAPI.getSpecializations(),
        ]);
        setDoctors(docs);
        setFiltered(docs);
        setSpecializations(specs.specializations || []);
      } catch { /* silent */ }
      finally { setLoading(false); }
    })();
  }, []);

  useEffect(() => {
    let res = doctors;
    if (selectedSpec) res = res.filter(d => d.specialization === selectedSpec);
    if (search)       res = res.filter(d =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialization.toLowerCase().includes(search.toLowerCase()) ||
      (d.hospital_name || '').toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(res);
  }, [selectedSpec, search, doctors]);

  const handleBooked = () => {
    setBookingDoc(null);
    setSuccessMsg('Appointment booked successfully! Check your Appointments tab.');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="doclist-page">
      <div className="doclist-header">
        <div>
          <h2>Find Doctors</h2>
          <p>{doctors.length} doctors available across India</p>
        </div>
      </div>

      {successMsg && <div className="doclist-success">{successMsg}</div>}

      {/* Filters */}
      <div className="doclist-filters">
        <div className="search-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="Search by name, specialization, hospital..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && <button className="search-clear" onClick={() => setSearch('')}>×</button>}
        </div>
        <select
          value={selectedSpec}
          onChange={e => setSelectedSpec(e.target.value)}
          className="filter-select"
        >
          <option value="">All Specializations</option>
          {specializations.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="doclist-loading"><span className="spin-lg" /></div>
      ) : filtered.length === 0 ? (
        <div className="doclist-empty">
          <div style={{ fontSize: 48 }}>👨‍⚕️</div>
          <p>No doctors found matching your search.</p>
          <button onClick={() => { setSearch(''); setSelectedSpec(''); }}>Clear Filters</button>
        </div>
      ) : (
        <div className="doclist-grid">
          {filtered.map(doc => (
            <DoctorCard key={doc.id} doctor={doc} onBook={setBookingDoc} />
          ))}
        </div>
      )}

      {bookingDoc && (
        <BookingModal
          doctor={bookingDoc}
          onClose={() => setBookingDoc(null)}
          onBooked={handleBooked}
        />
      )}
    </div>
  );
}
