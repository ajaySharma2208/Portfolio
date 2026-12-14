const rawApiBase = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
const API_BASE =
  rawApiBase && !/^https?:\/\//i.test(rawApiBase) && !rawApiBase.startsWith('/')
    ? `https://${rawApiBase}`
    : rawApiBase;

const TOKEN_KEY = 'admin_jwt_token';
const USER_KEY = 'admin_username';

export const getAuthToken = () => sessionStorage.getItem(TOKEN_KEY) || '';

export const setAuthSession = (token, username) => {
  sessionStorage.setItem(TOKEN_KEY, token);
  sessionStorage.setItem(USER_KEY, username);
};

export const clearAuthSession = () => {
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
  sessionStorage.removeItem('isAdminAuthenticated');
};

export const getAuthUsername = () => sessionStorage.getItem(USER_KEY) || 'ajay_sharma';

const request = async (path, options = {}) => {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const isHostedWithoutApiBase =
      res.status === 405 &&
      !API_BASE &&
      typeof window !== 'undefined' &&
      !['localhost', '127.0.0.1'].includes(window.location.hostname);

    const message = isHostedWithoutApiBase
      ? 'Backend API URL (VITE_API_URL) is not configured in Vercel or needs a Redeploy.'
      : data.message || `Request failed (${res.status})`;

    const err = new Error(message);
    err.status = res.status;
    throw err;
  }
  return data;
};

export const api = {
  // Health
  health: () => request('/api/health'),

  // Auth
  login: (username, password) =>
    request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  verifyToken: () => request('/api/auth/me'),
  changePassword: (currentPassword, newPassword) =>
    request('/api/auth/change-password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),

  // Portfolio CMS
  getPortfolio: () => request('/api/portfolio'),
  replacePortfolio: (portfolioData) =>
    request('/api/portfolio', {
      method: 'PUT',
      body: JSON.stringify(portfolioData),
    }),
  updatePortfolioSection: (sectionKey, data) =>
    request(`/api/portfolio/${encodeURIComponent(sectionKey)}`, {
      method: 'PATCH',
      body: JSON.stringify({ data }),
    }),
  resetPortfolio: (sectionKey) =>
    request('/api/portfolio/reset', {
      method: 'POST',
      body: JSON.stringify(sectionKey ? { sectionKey } : {}),
    }),

  // Contact Messages
  submitMessage: (payload) =>
    request('/api/messages', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getMessages: () => request('/api/messages'),
  toggleMessageRead: (id, read) =>
    request(`/api/messages/${encodeURIComponent(id)}/read`, {
      method: 'PATCH',
      body: JSON.stringify(read !== undefined ? { read } : {}),
    }),
  deleteMessage: (id) =>
    request(`/api/messages/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),
};
