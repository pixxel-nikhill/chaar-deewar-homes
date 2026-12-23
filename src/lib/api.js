const TOKEN_KEY = 'cdh_admin_token';

// Leave empty in local dev so Vite's /api proxy handles requests.
// In production (when frontend & backend are hosted separately), set:
//   VITE_API_URL=https://your-backend-domain.com
export const API_BASE_URL = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');

export function apiUrl(path = '') {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${normalized}`;
}

export function resolveMediaUrl(url = '') {
  if (!url) return '';
  if (url.startsWith('/api/')) return apiUrl(url);
  return url;
}

export function normalizeProperty(property) {
  if (!property) return property;
  return {
    ...property,
    images: Array.isArray(property.images)
      ? property.images.map((img) => ({ ...img, url: resolveMediaUrl(img.url) }))
      : [],
  };
}

export function normalizeSettings(settings) {
  if (!settings) return settings;
  return {
    ...settings,
    logoUrl: resolveMediaUrl(settings.logoUrl),
    logoFullUrl: resolveMediaUrl(settings.logoFullUrl),
  };
}

export function getAdminToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setAdminToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage restriction
  }
}

async function handleResponse(res) {
  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await res.json() : null;
  if (!res.ok) {
    const error = new Error(data?.error || `Request failed (${res.status})`);
    error.status = res.status;
    throw error;
  }
  return data;
}

export async function apiGet(path, { auth = false } = {}) {
  const headers = {};
  if (auth) {
    const token = getAdminToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(apiUrl(path), { headers });
  return handleResponse(res);
}

export async function apiJson(path, method, body, { auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) {
    const token = getAdminToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(apiUrl(path), {
    method,
    headers,
    body: JSON.stringify(body),
  });
  return handleResponse(res);
}

export async function apiUpload(path, formData, { auth = true } = {}) {
  const headers = {};
  if (auth) {
    const token = getAdminToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(apiUrl(path), {
    method: 'POST',
    headers,
    body: formData,
  });
  return handleResponse(res);
}
