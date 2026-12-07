import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ToastProvider } from '../context/ToastContext.jsx';
import { AdminProducts } from '../pages/admin/AdminProducts.jsx';
import { api } from '../services/api.js';

vi.mock('../services/api.js', () => ({
  api: {
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
  },
}));

describe('AdminProducts product creation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('auto-selects category when categories finish loading after Add modal opens', async () => {
    let resolveCategories;
    const deferredCategories = new Promise((resolve) => {
      resolveCategories = resolve;
    });

    api.get.mockImplementation((url) => {
      if (url.startsWith('/admin/products')) {
        return Promise.resolve({ success: true, data: [] });
      }
      if (url === '/categories') {
        return deferredCategories;
      }
      return Promise.resolve({ success: true, data: [] });
    });
    api.post.mockResolvedValue({ success: true, data: { id: 'prod-1' } });

    render(
      <ToastProvider>
        <AdminProducts />
      </ToastProvider>
    );

    // Click Add New Product BEFORE categories finish loading
    fireEvent.click(screen.getByRole('button', { name: /add new product/i }));

    // Categories resolve while modal is open
    resolveCategories({
      success: true,
      data: [{ id: '11111111-1111-4111-8111-111111111111', name: 'Bouquet', slug: 'bouquet' }],
    });

    const categorySelect = await screen.findByLabelText(/category \*/i);
    await waitFor(() => {
      expect(categorySelect).toHaveValue('11111111-1111-4111-8111-111111111111');
    });

    fireEvent.change(screen.getByPlaceholderText(/lavender blossom candle bouquet/i), {
      target: { value: 'Flower Bouquet' },
    });
    fireEvent.change(screen.getByPlaceholderText('999'), {
      target: { value: '34' },
    });

    fireEvent.submit(screen.getByRole('button', { name: /create product/i }).closest('form'));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith(
        '/admin/products',
        expect.objectContaining({
          name: 'Flower Bouquet',
          price: 3400,
          categoryId: '11111111-1111-4111-8111-111111111111',
        })
      );
    });
  });
});
