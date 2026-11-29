import { describe, it, expect, vi, afterEach } from 'vitest';
import { api } from '../services/api.js';

describe('API client non-JSON error handling', () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it('returns a clear 413 error message instead of throwing JSON parse SyntaxError', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 413,
      text: async () => 'Request Entity Too Large',
    });

    await expect(api.post('/admin/products/upload-images', new FormData())).rejects.toThrow(
      'Upload too large. Maximum allowed size is 3.5MB per photo.'
    );
  });

  it('returns readable status error when server responds with HTML error page', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 502,
      text: async () => '<html><body>Bad Gateway</body></html>',
    });

    await expect(api.post('/admin/products', { name: 'Test Candle' })).rejects.toThrow(
      'Unexpected server response (502). Please try again.'
    );
  });
});
