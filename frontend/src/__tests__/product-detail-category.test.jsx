import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ToastProvider } from '../context/ToastContext.jsx';
import { ProductDetail } from '../pages/ProductDetail.jsx';
import { api } from '../services/api.js';

vi.mock('../services/api.js', () => ({
  api: {
    get: vi.fn(),
  },
}));

vi.mock('../context/AuthContext.jsx', () => ({
  useAuth: () => ({
    isAuthenticated: true,
    isAdmin: false,
    user: { id: 'u1', role: 'CUSTOMER' },
  }),
}));

vi.mock('../context/CartContext.jsx', () => ({
  useCart: () => ({
    addToCart: vi.fn(),
    isAddingToCart: () => false,
  }),
}));

vi.mock('../context/WishlistContext.jsx', () => ({
  useWishlist: () => ({
    isWishlisted: () => false,
    toggleWishlist: vi.fn(),
  }),
}));

describe('ProductDetail same-category products section', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('displays other products from the same category excluding the current product', async () => {
    api.get.mockResolvedValue({
      success: true,
      data: {
        product: {
          id: 'p-1',
          name: 'Rose Candle Bouquet',
          slug: 'rose-candle-bouquet',
          sku: 'SKU-1',
          price: 99900,
          stock: 5,
          images: [],
          variants: [],
          category: { id: 'c-1', name: 'Candle Bouquets', slug: 'candle-bouquets' },
        },
        relatedProducts: [
          { id: 'p-1', name: 'Rose Candle Bouquet', slug: 'rose-candle-bouquet', price: 99900, stock: 5, images: [] },
          { id: 'p-2', name: 'Lavender Candle Bouquet', slug: 'lavender-candle-bouquet', price: 119900, stock: 4, images: [] },
          { id: 'p-3', name: 'Sunflower Diya Bouquet', slug: 'sunflower-diya-bouquet', price: 89900, stock: 6, images: [] },
        ],
      },
    });

    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={['/product/rose-candle-bouquet']}>
          <ToastProvider>
            <Routes>
              <Route path="/product/:slug" element={<ProductDetail />} />
            </Routes>
          </ToastProvider>
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(await screen.findByText('More in Candle Bouquets')).toBeInTheDocument();
    expect(screen.getByText('Lavender Candle Bouquet')).toBeInTheDocument();
    expect(screen.getByText('Sunflower Diya Bouquet')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /wishlist lavender candle bouquet/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /share lavender candle bouquet/i })).toBeInTheDocument();
    // Current product must NOT appear inside related cards (<h4> headings)
    expect(screen.queryByRole('heading', { level: 4, name: 'Rose Candle Bouquet' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 4, name: 'Lavender Candle Bouquet' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 4, name: 'Sunflower Diya Bouquet' })).toBeInTheDocument();
  });
});
