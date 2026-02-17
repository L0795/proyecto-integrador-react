import { v4 as uuidv4 } from 'uuid';

export function getCorrelationId() {
  let id = sessionStorage.getItem('correlationId');
  if (!id) {
    id = uuidv4();
    sessionStorage.setItem('correlationId', id);
  }
  return id;
}

export async function apiFetch(path, options = {}) {
  const base = import.meta.env.VITE_API_BASE || '/api';
  const url = path.startsWith('http') ? path : `${base}${path}`;

  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  headers['X-Correlation-Id'] = options.correlationId || getCorrelationId();

  const token = sessionStorage.getItem('auth_token');
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(url, { ...options, headers });
  const ct = res.headers.get('content-type') || '';
  const isJson = ct.includes('application/json');
  const body = isJson ? await res.json().catch(() => null) : null;

  if (!res.ok) {
    const err = new Error(body?.message || res.statusText || 'Error');
    err.status = res.status;
    err.body = body;
    err.correlationId = res.headers.get('X-Correlation-Id') || headers['X-Correlation-Id'];
    throw err;
  }

  return { data: body, status: res.status, headers: res.headers };
}
