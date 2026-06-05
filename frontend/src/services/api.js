import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// ── Token helpers ─────────────────────────────────────────────────────────
const TOKEN_KEY = 'aha_token';
const USER_KEY  = 'aha_user';
const LOGIN_KEY = 'aha_login_time';
const EXPIRY_MS = 2 * 24 * 60 * 60 * 1000;

export const getToken       = () => localStorage.getItem(TOKEN_KEY);
export const getUser        = () => { try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch { return null; } };
export const isTokenExpired = () => { const t = localStorage.getItem(LOGIN_KEY); return !t || (Date.now() - parseInt(t, 10)) >= EXPIRY_MS; };
export const setAuthData    = (token, user) => { localStorage.setItem(TOKEN_KEY, token); localStorage.setItem(USER_KEY, JSON.stringify(user)); localStorage.setItem(LOGIN_KEY, Date.now().toString()); };
export const clearAuthData  = () => { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(USER_KEY); localStorage.removeItem(LOGIN_KEY); };

// ── Interceptors ──────────────────────────────────────────────────────────
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const isAuth = err.config?.url?.startsWith('/api/auth/');
    if (err.response?.status === 401 && !isAuth) { clearAuthData(); window.location.href = '/login'; }
    return Promise.reject(err);
  }
);

// ── Auth ──────────────────────────────────────────────────────────────────
export const authAPI = {
  signup: async (name, email, password, phone = null) => {
    const { data } = await api.post('/api/auth/signup', { name, email, password, phone });
    setAuthData(data.access_token, data.user);
    return data;
  },
  login: async (email, password) => {
    const { data } = await api.post('/api/auth/login', { email, password });
    setAuthData(data.access_token, data.user);
    return data;
  },
  logout: () => clearAuthData(),
  getMe:  async () => (await api.get('/api/auth/me')).data,
  isAuthenticated: () => !!getToken(),
};

// ── Chat ──────────────────────────────────────────────────────────────────
export const chatAPI = {
  createChat:  async ()            => (await api.post('/api/chats')).data,
  getAllChats:  async ()            => (await api.get('/api/chats')).data,
  getChat:     async (id)          => (await api.get(`/api/chats/${id}`)).data,
  deleteChat:  async (id)          => (await api.delete(`/api/chats/${id}`)).data,
  sendMessage: async (id, content) => (await api.post(`/api/chats/${id}/messages`, { content })).data,
};

// ── Profile ───────────────────────────────────────────────────────────────
export const profileAPI = {
  getProfile:     async ()     => (await api.get('/api/profile')).data,
  updateProfile:  async (data) => {
    const res = await api.put('/api/profile', data);
    const user = getUser();
    if (user) setAuthData(getToken(), { ...user, ...data });
    return res.data;
  },
  updatePassword: async (current_password, new_password) =>
    (await api.put('/api/profile/password', { current_password, new_password })).data,
};

// ── Appointments ──────────────────────────────────────────────────────────
export const appointmentsAPI = {
  create:  async (data)          => (await api.post('/api/appointments', data)).data,
  getAll:  async (status = null) => (await api.get('/api/appointments', { params: status ? { status_filter: status } : {} })).data,
  getOne:  async (id)            => (await api.get(`/api/appointments/${id}`)).data,
  update:  async (id, data)      => (await api.put(`/api/appointments/${id}`, data)).data,
  cancel:  async (id)            => (await api.delete(`/api/appointments/${id}`)).data,
};

// ── Doctors ───────────────────────────────────────────────────────────────
export const doctorsAPI = {
  getAll:             async (specialization = null) =>
    (await api.get('/api/doctors', { params: specialization ? { specialization } : {} })).data,
  getOne:             async (id) => (await api.get(`/api/doctors/${id}`)).data,
  getSpecializations: async ()   => (await api.get('/api/doctors/specializations')).data,
};

// ── Hospitals ─────────────────────────────────────────────────────────────
export const hospitalsAPI = {
  getAll: async (filters = {}) => {
    const params = {};
    if (filters.city)           params.city = filters.city;
    if (filters.specialization) params.specialization = filters.specialization;
    if (filters.emergencyOnly)  params.emergency_only = true;
    return (await api.get('/api/hospitals', { params })).data;
  },
  getOne:    async (id) => (await api.get(`/api/hospitals/${id}`)).data,
  getCities: async ()   => (await api.get('/api/hospitals/cities')).data,
};

export default api;
