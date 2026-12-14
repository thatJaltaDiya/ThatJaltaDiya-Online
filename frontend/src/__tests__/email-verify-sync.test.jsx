import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { MemoryRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ToastProvider } from '../context/ToastContext.jsx';
import { VerifyEmail } from '../pages/auth/VerifyEmail.jsx';
import { Register } from '../pages/auth/Register.jsx';
import { Login } from '../pages/auth/Login.jsx';
import { api } from '../services/api.js';
import { broadcastEmailVerified } from '../utils/crossTabAuth.js';

const mockRegister = vi.fn();
const mockLogin = vi.fn();

vi.mock('../services/api.js', () => ({
  api: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

vi.mock('../context/AuthContext.jsx', () => ({
  useAuth: () => ({
    register: mockRegister,
    login: mockLogin,
    isAuthenticated: false,
    isAdmin: false,
  }),
}));

function LocationDisplay() {
  const loc = useLocation();
  return <div data-testid="location-probe">{loc.pathname + loc.search}</div>;
}

describe('Email Verification & Cross-Tab Sign-In Sync', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
    localStorage.clear();
  });

  it('attempts window.close() on VerifyEmail and replaces Start Shopping with Sign In to Your Account', async () => {
    const closeSpy = vi.spyOn(window, 'close').mockImplementation(() => {});
    api.post.mockResolvedValue({
      success: true,
      data: { email: 'buyer@example.com' },
    });

    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={['/verify-email?token=abc-123']}>
          <VerifyEmail />
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(
      await screen.findByText(
        /Your email is verified! You can close this tab and sign in on your previous tab, or sign in below\./i
      )
    ).toBeInTheDocument();

    expect(closeSpy).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('link', { name: /start shopping/i })).not.toBeInTheDocument();

    const signInBtn = screen.getByRole('link', { name: /sign in to your account/i });
    expect(signInBtn).toHaveAttribute('href', '/login?email=buyer%40example.com&verified=1');
  });

  it('switches Register "Check Your Inbox!" to "Email Verified!" and redirects to /login with email prefilled on cross-tab verification', async () => {
    mockRegister.mockResolvedValue({ user: { email: 'buyer@example.com' } });

    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={['/register']}>
          <ToastProvider>
            <LocationDisplay />
            <Routes>
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </ToastProvider>
        </MemoryRouter>
      </HelmetProvider>
    );

    fireEvent.change(screen.getByPlaceholderText('Your Name'), { target: { value: 'Ananya' } });
    fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), { target: { value: 'buyer@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Create strong password'), { target: { value: 'Secret123' } });

    fireEvent.submit(screen.getByRole('button', { name: /create account/i }).closest('form'));

    expect(await screen.findByRole('heading', { name: /check your inbox!/i })).toBeInTheDocument();

    act(() => {
      broadcastEmailVerified('buyer@example.com');
    });

    expect(await screen.findByRole('heading', { name: /email verified!/i })).toBeInTheDocument();
    expect(screen.getByText(/redirecting you to sign in/i)).toBeInTheDocument();

    await waitFor(
      () => {
        expect(screen.getByTestId('location-probe')).toHaveTextContent('/login?email=buyer%40example.com&verified=1');
        expect(screen.getByPlaceholderText(/you@example\.com/i)).toHaveValue('buyer@example.com');
        expect(screen.getByText(/email verified! please sign in with your password to continue\./i)).toBeInTheDocument();
      },
      { timeout: 2500 }
    );
  });
});
