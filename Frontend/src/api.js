import { API_URL } from './config';

/**
 * Small fetch wrapper used everywhere. Sends the login cookie, parses JSON, and throws an Error
 * with `status`, `code` and `field` copied from the server's response.
 */
export async function api(path, { method = 'GET', body } = {}) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      credentials: 'include',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    const err = new Error('Cannot reach the server. Check your internet connection and try again.');
    err.status = 0;
    throw err;
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || 'Request failed');
    err.field = data.field;
    err.status = res.status;
    err.code = data.code;
    throw err;
  }
  return data;
}
