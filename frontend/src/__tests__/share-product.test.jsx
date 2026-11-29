import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ToastProvider } from '../context/ToastContext.jsx';
import { ShareProductButton } from '../components/ui/ShareProductButton.jsx';

describe('ShareProductButton', () => {
  const originalShare = navigator.share;
  const originalClipboard = navigator.clipboard;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    Object.defineProperty(navigator, 'share', {
      value: originalShare,
      configurable: true,
      writable: true,
    });
    Object.defineProperty(navigator, 'clipboard', {
      value: originalClipboard,
      configurable: true,
      writable: true,
    });
  });

  it('uses Web Share API when available with product URL', async () => {
    const shareMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'share', {
      value: shareMock,
      configurable: true,
      writable: true,
    });

    render(
      <ToastProvider>
        <ShareProductButton
          product={{ name: 'Rose Diya Bouquet', slug: 'rose-diya-bouquet', shortDescription: 'Handcrafted rose bouquet' }}
        />
      </ToastProvider>
    );

    const btn = screen.getByRole('button', { name: /share rose diya bouquet/i });
    fireEvent.click(btn);

    await waitFor(() => {
      expect(shareMock).toHaveBeenCalledWith({
        title: 'Rose Diya Bouquet',
        text: 'Handcrafted rose bouquet',
        url: `${window.location.origin}/product/rose-diya-bouquet`,
      });
    });
  });

  it('falls back to clipboard copy and shows toast when Web Share API is unavailable', async () => {
    Object.defineProperty(navigator, 'share', {
      value: undefined,
      configurable: true,
      writable: true,
    });
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextMock },
      configurable: true,
      writable: true,
    });

    render(
      <ToastProvider>
        <ShareProductButton
          product={{ name: 'Lotus Candle', slug: 'lotus-candle' }}
          variant="detail"
        />
      </ToastProvider>
    );

    const btn = screen.getByRole('button', { name: /share lotus candle/i });
    fireEvent.click(btn);

    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledWith(`${window.location.origin}/product/lotus-candle`);
      expect(screen.getByText('Product link copied!')).toBeInTheDocument();
    });
  });
});
