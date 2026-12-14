import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Navbar } from '../components/layout/Navbar.jsx';
import { Footer } from '../components/layout/Footer.jsx';
import { AdminLayout } from '../components/layout/AdminLayout.jsx';
import { AdminCategories } from '../pages/admin/AdminCategories.jsx';
import { Home } from '../pages/Home.jsx';
import { ReturnPolicy } from '../pages/static/ReturnPolicy.jsx';
import { Contact } from '../pages/static/Contact.jsx';
import { FAQ } from '../pages/static/FAQ.jsx';
import { About } from '../pages/static/About.jsx';
import { SiteSettingsProvider } from '../context/SiteSettingsContext.jsx';
import { CategoriesProvider } from '../context/CategoriesContext.jsx';
import { ToastProvider } from '../context/ToastContext.jsx';
import { api } from '../services/api.js';

const mockAuthState = {
  user: null,
  isAuthenticated: false,
  isAdmin: false,
  loading: false,
  hasSessionHint: false,
  logout: vi.fn(),
};

vi.mock('../services/api.js', () => ({
  api: {
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
  },
}));

vi.mock('../context/AuthContext.jsx', () => ({
  useAuth: () => mockAuthState,
}));

vi.mock('../context/CartContext.jsx', () => ({
  useCart: () => ({
    cart: { items: [], subtotal: 0, totalItems: 2 },
    addToCart: vi.fn(),
    isAddingToCart: () => false,
  }),
}));

vi.mock('../context/WishlistContext.jsx', () => ({
  useWishlist: () => ({
    wishlistItems: [],
    isWishlisted: () => false,
    toggleWishlist: vi.fn(),
  }),
}));

describe('Storefront Copy, Dynamic Navbar Menu, Footer, Cards, Contact & Admin Fixes', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockAuthState.user = null;
    mockAuthState.isAuthenticated = false;
    mockAuthState.isAdmin = false;
  });

  it('builds Navbar menu dynamically when categories are updated in Admin and hides cart when signed out', async () => {
    let categoryList = [
      { id: '1', name: 'Candles', slug: 'candles' },
      { id: '2', name: 'Bouquets', slug: 'bouquets' },
      { id: '3', name: 'Crochet', slug: 'crochet' },
      { id: '4', name: 'Miniature flowers', slug: 'miniature-flowers' },
      { id: '5', name: 'Gift Hampers', slug: 'gift-hampers' },
    ];

    api.get.mockImplementation((url) => {
      if (url === '/categories') {
        return Promise.resolve({ success: true, data: categoryList });
      }
      if (url === '/settings/public') {
        return Promise.resolve({ success: true, data: {} });
      }
      return Promise.resolve({ success: true, data: [] });
    });

    api.post.mockImplementation((url) => {
      if (url === '/admin/categories') {
        categoryList = [...categoryList, { id: '6', name: 'Wax Melts', slug: 'wax-melts' }];
        return Promise.resolve({ success: true, data: { id: '6', name: 'Wax Melts', slug: 'wax-melts' } });
      }
      return Promise.resolve({ success: true, data: {} });
    });

    render(
      <HelmetProvider>
        <MemoryRouter>
          <ToastProvider>
            <SiteSettingsProvider>
              <CategoriesProvider>
                <Navbar />
                <AdminCategories />
              </CategoriesProvider>
            </SiteSettingsProvider>
          </ToastProvider>
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(screen.queryByText('Other Gifts')).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /view shopping cart/i })).not.toBeInTheDocument();
    expect(await screen.findByText('Miniature flowers')).toBeInTheDocument();
    expect(
      screen.getAllByText(/Handmade candles, crochet & gifts • Free delivery on all orders above ₹999 • Custom hampers on request • Order on WhatsApp 9007495070/i).length
    ).toBeGreaterThan(0);

    // Add a new category in Admin and verify Navbar updates immediately
    fireEvent.click(screen.getByRole('button', { name: /add category/i }));
    fireEvent.change(screen.getByPlaceholderText(/floral arrangements/i), {
      target: { value: 'Wax Melts' },
    });
    fireEvent.submit(screen.getByRole('button', { name: /save category/i }).closest('form'));

    expect(await screen.findByRole('link', { name: 'Wax Melts' })).toBeInTheDocument();
  });

  it('shows cart icon in Navbar only for signed-in non-admin users', async () => {
    mockAuthState.isAuthenticated = true;
    mockAuthState.user = { id: 'u-1', name: 'Priya', email: 'priya@example.com', role: 'CUSTOMER' };
    api.get.mockResolvedValue({ success: true, data: [] });

    render(
      <HelmetProvider>
        <MemoryRouter>
          <Navbar />
        </MemoryRouter>
      </HelmetProvider>
    );

    await waitFor(() => {
      const cartLink = screen.getByRole('link', { name: /view shopping cart/i });
      expect(cartLink).toHaveAttribute('href', '/cart');
    });
  });

  it('renders product badges, Add to cart button, updated 3-icon strip, Footer columns & Return Policy naming', async () => {
    api.get.mockImplementation((url) => {
      if (url === '/categories') {
        return Promise.resolve({
          success: true,
          data: [
            { id: 'c1', name: 'Crochet', slug: 'crochet', _count: { products: 1 } },
            { id: 'c2', name: 'Candles', slug: 'candles', _count: { products: 2 } },
          ],
        });
      }
      if (url.startsWith('/products')) {
        return Promise.resolve({
          success: true,
          data: [
            {
              id: 'p-1',
              name: 'Rose Candle',
              slug: 'rose-candle',
              price: 49900,
              stock: 5,
              isBestseller: true,
              isNew: true,
              images: [],
              category: { name: 'Candles' },
            },
            {
              id: 'p-2',
              name: 'Lavender Mini',
              slug: 'lavender-mini',
              price: 29900,
              stock: 0,
              isBestseller: false,
              isNew: false,
              images: [],
              category: { name: 'Candles' },
            },
          ],
        });
      }
      return Promise.resolve({ success: true, data: {} });
    });

    render(
      <HelmetProvider>
        <MemoryRouter>
          <ToastProvider>
            <SiteSettingsProvider>
              <Home />
              <ReturnPolicy />
              <Footer />
            </SiteSettingsProvider>
          </ToastProvider>
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(await screen.findByText('1 item')).toBeInTheDocument();
    expect(screen.getByText('2 items')).toBeInTheDocument();

    // Product card badges & button labels
    expect(screen.getByText('Bestseller')).toBeInTheDocument();
    expect(screen.getByText('New')).toBeInTheDocument();
    expect(screen.getAllByText('Sold out').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole('button', { name: /add rose candle to cart/i })).toHaveTextContent('Add to cart');

    // Three-icon strip copy
    expect(screen.getByText('Carefully packed.')).toBeInTheDocument();
    expect(screen.getByText('Made by hand.')).toBeInTheDocument();
    expect(screen.getByText('Gift-ready.')).toBeInTheDocument();
    expect(screen.queryByText(/Zero smoke, phthalate-free fragrances/i)).not.toBeInTheDocument();

    // Uniform Return & Refund Policy naming + softer wording
    expect(screen.getByRole('heading', { name: 'Return & Refund Policy' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Return & Refund Policy' }).length).toBeGreaterThan(0);
    expect(
      screen.getByText(/If your order arrives damaged or wrong, message us within/i)
    ).toBeInTheDocument();

    // Footer 4 columns, WhatsApp label, tagline & logo links/badges
    expect(screen.getByText('Shop')).toBeInTheDocument();
    expect(screen.getByText('Help')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Follow us')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute(
      'href',
      'https://www.instagram.com/thatjaltadiya/'
    );
    expect(screen.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute(
      'href',
      'https://wa.me/919007495070'
    );
    expect(screen.getByText('WhatsApp: 9007495070')).toBeInTheDocument();
    expect(screen.getByText('Handmade candles, crochet and gifts for every celebration.')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'UPI' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Visa' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Mastercard' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'RuPay' })).toBeInTheDocument();
  });

  it('renders Contact page copy, WhatsApp 9007495070 button, working hours, and omits contact form', async () => {
    api.get.mockResolvedValue({ success: true, data: {} });

    render(
      <HelmetProvider>
        <MemoryRouter>
          <SiteSettingsProvider>
            <Contact />
          </SiteSettingsProvider>
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(
      screen.getByText(/We'd love to hear from you\. For orders, custom gifts or any help, message us\./i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Monday – Saturday: 10:00 AM – 7:00 PM IST/i)).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /send us a message/i })).not.toBeInTheDocument();

    const waBtn = screen.getByRole('link', { name: /message on whatsapp/i });
    expect(waBtn).toHaveAttribute('href', 'https://wa.me/919007495070');
  });

  it('removes "Single Admin Engine v1.0" from AdminLayout sidebar and allows responsive main overflow', async () => {
    mockAuthState.isAuthenticated = true;
    mockAuthState.isAdmin = true;
    mockAuthState.user = { id: 'a-1', name: 'Admin', email: 'admin@test.com', role: 'ADMIN' };
    api.get.mockResolvedValue({ success: true, data: { hasDemoData: false, counts: { products: 0 } } });

    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={['/admin/products']}>
          <AdminLayout />
        </MemoryRouter>
      </HelmetProvider>
    );

    await waitFor(() => {
      expect(screen.queryByText(/Single Admin Engine v1\.0/i)).not.toBeInTheDocument();
    });
    expect(container.querySelector('main')).toHaveClass('min-w-0');
  });

  it('renders all 15 FAQs and About Us / Our Story content', () => {
    render(
      <HelmetProvider>
        <MemoryRouter>
          <FAQ />
          <About />
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(screen.getByRole('heading', { name: 'Frequently Asked Questions (FAQs)' })).toBeInTheDocument();
    expect(screen.getByText('1. How can I place an order?')).toBeInTheDocument();
    expect(screen.getByText('15. Can I order a product that is currently out of stock?')).toBeInTheDocument();
    expect(
      screen.getByText(/You can reach us through our website's contact section or Instagram DM at @thatjaltadiya\./i)
    ).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'About Us' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Our Story' })).toBeInTheDocument();
    expect(screen.getByText(/Team ThatJaltaDiya/i)).toBeInTheDocument();
  });
});
