import React, { useState, useEffect } from 'react';
import { hospitalsAPI } from '../services/api';
import './HospitalList.css';

function StarRating({ rating }) {
  return (
    <div className="star-rating">
      {[1,2,3,4,5].map(s => (
        <svg key={s} width="12" height="12" viewBox="0 0 24 24"
          fill={s <= Math.round(rating) ? '#f59e0b' : 'none'}
          stroke="#f59e0b" strokeWidth="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
      <span>{rating.toFixed(1)}</span>
    </div>
  );
}

function HospitalCard({ hospital }) {
  const specs = hospital.specializations?.split(',').map(s => s.trim()).filter(Boolean) || [];

  return (
    <div className="hosp-card">
      {/* Color bar */}
      <div className="hosp-color-bar" style={{ background: hospital.image_color }} />

      <div className="hosp-card-body">
        <div className="hosp-top-row">
          <div className="hosp-icon" style={{ background: hospital.image_color + '22', color: hospital.image_color }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <path d="M12 7v6m-3-3h6"/>
            </svg>
          </div>
          <div className="hosp-badges">
            {hospital.emergency_available && (
              <span className="badge-emergency">🚨 Emergency</span>
            )}
            <span className={`badge-type type-${hospital.type.toLowerCase()}`}>{hospital.type}</span>
          </div>
        </div>

        <h3 className="hosp-name">{hospital.name}</h3>

        <div className="hosp-info-row">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          <span>{hospital.city}</span>
        </div>

        <p className="hosp-address">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          {hospital.address}
        </p>

        <div className="hosp-stats-row">
          <div className="hosp-stat">
            <span className="hs-val">{hospital.beds}</span>
            <span className="hs-lbl">Beds</span>
          </div>
          {hospital.established && (
            <>
              <div className="hs-divider" />
              <div className="hosp-stat">
                <span className="hs-val">{new Date().getFullYear() - hospital.established}+</span>
                <span className="hs-lbl">Years</span>
              </div>
            </>
          )}
          <div className="hs-divider" />
          <div className="hosp-stat">
            <StarRating rating={hospital.rating} />
            <span className="hs-lbl">Rating</span>
          </div>
        </div>

        {specs.length > 0 && (
          <div className="hosp-specs">
            {specs.slice(0, 4).map(s => (
              <span key={s} className="spec-tag">{s}</span>
            ))}
            {specs.length > 4 && (
              <span className="spec-tag spec-more">+{specs.length - 4} more</span>
            )}
          </div>
        )}

        <div className="hosp-contact">
          {hospital.phone && (
            <a href={`tel:${hospital.phone}`} className="hosp-contact-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.13 6.13l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              {hospital.phone}
            </a>
          )}
          {hospital.email && (
            <a href={`mailto:${hospital.email}`} className="hosp-contact-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              {hospital.email}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function HospitalList() {
  const [hospitals, setHospitals] = useState([]);
  const [filtered, setFiltered]   = useState([]);
  const [cities, setCities]       = useState([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [emergencyOnly, setEmergencyOnly] = useState(false);
  const [search, setSearch]       = useState('');
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [hosps, citiesData] = await Promise.all([
          hospitalsAPI.getAll(),
          hospitalsAPI.getCities(),
        ]);
        setHospitals(hosps);
        setFiltered(hosps);
        setCities(citiesData.cities || []);
      } catch { /* silent */ }
      finally { setLoading(false); }
    })();
  }, []);

  useEffect(() => {
    let res = hospitals;
    if (selectedCity)  res = res.filter(h => h.city === selectedCity);
    if (emergencyOnly) res = res.filter(h => h.emergency_available);
    if (search)        res = res.filter(h =>
      h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.city.toLowerCase().includes(search.toLowerCase()) ||
      (h.specializations || '').toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(res);
  }, [selectedCity, emergencyOnly, search, hospitals]);

  return (
    <div className="hosplist-page">
      <div className="hosplist-header">
        <div>
          <h2>Hospitals</h2>
          <p>{hospitals.length} hospitals across India</p>
        </div>
      </div>

      {/* Filters */}
      <div className="hosplist-filters">
        <div className="search-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="Search by name, city, specialization..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && <button className="search-clear" onClick={() => setSearch('')}>×</button>}
        </div>
        <select
          value={selectedCity}
          onChange={e => setSelectedCity(e.target.value)}
          className="filter-select"
        >
          <option value="">All Cities</option>
          {cities.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <label className="emergency-toggle">
          <input type="checkbox" checked={emergencyOnly} onChange={e => setEmergencyOnly(e.target.checked)} />
          <span>Emergency Only</span>
        </label>
      </div>

      {loading ? (
        <div className="hosplist-loading"><span className="spin-lg" /></div>
      ) : filtered.length === 0 ? (
        <div className="hosplist-empty">
          <div style={{ fontSize: 48 }}>🏥</div>
          <p>No hospitals found matching your search.</p>
          <button onClick={() => { setSearch(''); setSelectedCity(''); setEmergencyOnly(false); }}>
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="hosplist-grid">
          {filtered.map(h => <HospitalCard key={h.id} hospital={h} />)}
        </div>
      )}
    </div>
  );
}
