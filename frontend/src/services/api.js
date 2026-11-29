/**
 * Production-Grade API Client for That Jalta Diya
 * - Access token kept strictly in memory (never in localStorage to prevent XSS theft)
 * - Automatic silent refresh via httpOnly rotating cookie on 401
 * - Request queueing during token refresh
 * - Standardized CSRF headers
 */

let inMemoryAccessToken = null;
let inMemoryCsrfToken = null;
let isRefreshing = false;
let failedQueue = [];

function getCsrfTokenFromCookie() {
  if (typeof document === 'undefined') return inMemoryCsrfToken;
  const match = document.cookie.match(/(?:^|;\s*)csrfToken=([^;]+)/);
  return (match ? decodeURIComponent(match[1]) : null) || inMemoryCsrfToken;
}

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

async function parseResponseBody(response) {
  const text = await response.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return {
      success: false,
      error: {
        message:
          response.status === 413
            ? 'Upload too large. Maximum allowed size is 3.5MB per photo.'
            : `Unexpected server response (${response.status || 'network error'}). Please try again.`,
        code: `HTTP_${response.status || 500}`,
      },
    };
  }
}

function buildHttpError(response, json) {
  const error = new Error(json?.error?.message || 'Request failed');
  error.status = response.status;
  error.code = json?.error?.code;
  error.details = json?.error?.details;
  return error;
}

export const api = {
  getAccessToken: () => inMemoryAccessToken,
  setAccessToken: (token) => {
    inMemoryAccessToken = token;
  },
  setCsrfToken: (token) => {
    inMemoryCsrfToken = token || null;
  },
  clearAccessToken: () => {
    inMemoryAccessToken = null;
    inMemoryCsrfToken = null;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem('tjd_has_session');
      }
    } catch {
      // ignore storage errors
    }
  },

  async request(endpoint, options = {}) {
    const url = endpoint.startsWith('http') ? endpoint : `/api/v1${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest', // CSRF guard
      ...options.headers,
    };

    // If body is FormData (e.g. image uploads), let browser set Content-Type with boundary
    if (options.body instanceof FormData) {
      delete headers['Content-Type'];
    }

    const csrfToken = getCsrfTokenFromCookie();
    if (csrfToken) {
      headers['X-CSRF-Token'] = csrfToken;
    }

    if (inMemoryAccessToken) {
      headers['Authorization'] = `Bearer ${inMemoryAccessToken}`;
    }

    const config = {
      ...options,
      credentials: 'include',
      headers,
    };

    try {
      const response = await fetch(url, config);

      // Handle 401: Unauthorized -> attempt silent refresh
      if (response.status === 401 && !endpoint.includes('/auth/login') && !endpoint.includes('/auth/refresh')) {
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          }).then(async (token) => {
            config.headers['Authorization'] = `Bearer ${token}`;
            const retryRes = await fetch(url, config);
            const retryJson = await parseResponseBody(retryRes);
            if (!retryRes.ok) {
              throw buildHttpError(retryRes, retryJson);
            }
            return retryJson;
          });
        }

        isRefreshing = true;

        try {
          const refreshHeaders = {
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
          };
          const refreshCsrf = getCsrfTokenFromCookie();
          if (refreshCsrf) {
            refreshHeaders['X-CSRF-Token'] = refreshCsrf;
          }

          const refreshRes = await fetch('/api/v1/auth/refresh', {
            method: 'POST',
            credentials: 'include',
            headers: refreshHeaders,
          });

          if (refreshRes.ok) {
            const data = await refreshRes.json();
            const newToken = data.data.accessToken;
            api.setAccessToken(newToken);
            if (data.data.csrfToken) {
              api.setCsrfToken(data.data.csrfToken);
            }
            processQueue(null, newToken);

            // Replay original request
            config.headers['Authorization'] = `Bearer ${newToken}`;
            const retryRes = await fetch(url, config);
            const retryJson = await parseResponseBody(retryRes);
            if (!retryRes.ok) {
              throw buildHttpError(retryRes, retryJson);
            }
            return retryJson;
          } else {
            api.clearAccessToken();
            processQueue(new Error('Session expired'), null);
            const expiredJson = await parseResponseBody(response);
            throw buildHttpError(response, expiredJson);
          }
        } catch (refreshErr) {
          api.clearAccessToken();
          processQueue(refreshErr, null);
          throw refreshErr;
        } finally {
          isRefreshing = false;
        }
      }

      const json = await parseResponseBody(response);
      if (!response.ok) {
        throw buildHttpError(response, json);
      }

      return json;
    } catch (err) {
      throw err;
    }
  },

  get(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'GET' });
  },

  post(endpoint, body, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'POST',
      body: body instanceof FormData ? body : JSON.stringify(body),
    });
  },

  patch(endpoint, body, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'PATCH',
      body: body instanceof FormData ? body : JSON.stringify(body),
    });
  },

  delete(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'DELETE' });
  },
};
