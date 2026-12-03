import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ToastProvider } from '../context/ToastContext.jsx';
import { SiteSettingsProvider } from '../context/SiteSettingsContext.jsx';
import { Home } from '../pages/Home.jsx';
import { AdminSettings } from '../pages/admin/AdminSettings.jsx';
import { ReturnPolicy } from '../pages/static/ReturnPolicy.jsx';
import { Contact } from '../pages/static/Contact.jsx';
import { api } from '../services/api.js';

vi.mock('../services/api.js', () => ({
  api: {
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
  },
}));

vi.mock('../context/AuthContext.jsx', () => ({
  useAuth: () => ({
    isAuthenticated: false,
    isAdmin: false,
    user: null,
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

function ShopProbe() {
  const loc = useLocation();
  return <div>Shop Search: {loc.search}</div>;
}

describe('Home Search Console & Admin Store/Policy Settings', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('submits Home search console to /shop?search=... and renders live matches', async () => {
    api.get.mockImplementation((url) => {
      if (url.includes('search=rose')) {
        return Promise.resolve({
          success: true,
          data: [{ id: 'p-1', name: 'Rose Diya', slug: 'rose-diya', price: 79900, images: [] }],
        });
      }
      return Promise.resolve({ success: true, data: [] });
    });

    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={['/']}>
          <ToastProvider>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<ShopProbe />} />
            </Routes>
          </ToastProvider>
        </MemoryRouter>
      </HelmetProvider>
    );

    const searchInput = screen.getByRole('searchbox', { name: /search products/i });
    fireEvent.change(searchInput, { target: { value: 'rose' } });

    expect(await screen.findByText('Rose Diya')).toBeInTheDocument();

    fireEvent.submit(searchInput.closest('form'));
    expect(await screen.findByText('Shop Search: ?search=rose')).toBeInTheDocument();
  });

  it('allows admin to update store details and policies and renders custom policy live', async () => {
    api.get.mockImplementation((url) => {
      if (url === '/admin/settings') {
        return Promise.resolve({
          success: true,
          data: {
            shippingFee: 0,
            freeShippingThreshold: 0,
            announcementText: 'HELLO',
            storeName: 'That Jalta Diya',
            supportEmail: 'thatjaltadiya@gmail.com',
            returnPolicyText: '',
          },
        });
      }
      if (url === '/admin/demo-status') {
        return Promise.resolve({ success: true, data: { hasDemoData: false, counts: { products: 0, categories: 0, testimonials: 0 } } });
      }
      if (url === '/settings/public') {
        return Promise.resolve({
          success: true,
          data: {
            storeName: 'Custom Diya Store',
            returnPolicyText: 'My custom return policy rule.',
          },
        });
      }
      return Promise.resolve({ success: true, data: {} });
    });

    api.patch.mockResolvedValue({ success: true, data: [] });

    render(
      <HelmetProvider>
        <MemoryRouter>
          <ToastProvider>
            <SiteSettingsProvider>
              <AdminSettings />
              <ReturnPolicy />
              <Contact />
            </SiteSettingsProvider>
          </ToastProvider>
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(await screen.findByText('My custom return policy rule.')).toBeInTheDocument();
    expect(screen.queryByLabelText(/instagram handle/i)).not.toBeInTheDocument();
    expect(screen.getByText('Phone / WhatsApp')).toBeInTheDocument();
    const phoneLink = screen.getByRole('link', { name: '7488040540' });
    expect(phoneLink).toHaveAttribute('href', 'tel:7488040540');
    const instaLink = screen.getByRole('link', { name: /@thatjaltadiya/i });
    expect(instaLink).toHaveAttribute('href', 'https://www.instagram.com/thatjaltadiya/');

    const storeNameInput = screen.getByLabelText(/store name/i);
    fireEvent.change(storeNameInput, { target: { value: 'Updated Store' } });
    fireEvent.click(screen.getByRole('button', { name: /save store details/i }));

    await waitFor(() => {
      expect(api.patch).toHaveBeenCalledWith(
        '/admin/settings',
        expect.objectContaining({
          settings: expect.objectContaining({ storeName: 'Updated Store' }),
        })
      );
    });

    const returnPolicyBox = screen.getByLabelText(/return & refund policy/i);
    fireEvent.change(returnPolicyBox, { target: { value: 'New Return Rules' } });
    fireEvent.click(screen.getByRole('button', { name: /save policies/i }));

    await waitFor(() => {
      expect(api.patch).toHaveBeenCalledWith(
        '/admin/settings',
        expect.objectContaining({
          settings: expect.objectContaining({ returnPolicyText: 'New Return Rules' }),
        })
      );
    });
  });
});
