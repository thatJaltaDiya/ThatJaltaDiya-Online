import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ToastProvider } from '../context/ToastContext.jsx';
import { AdminCategories } from '../pages/admin/AdminCategories.jsx';
import { api } from '../services/api.js';

vi.mock('../services/api.js', () => ({
  api: {
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
  },
}));

describe('AdminCategories image upload UI', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    api.get.mockResolvedValue({ success: true, data: [] });
  });

  it('removes Image URL field, warns on >4MB file, and uploads <=4MB category image', async () => {
    api.post.mockResolvedValueOnce({
      success: true,
      data: { url: '/uploads/cat-123.png', storageKey: 'cat-123.png' },
    });

    const { container } = render(
      <ToastProvider>
        <AdminCategories />
      </ToastProvider>
    );

    const addBtn = await screen.findByRole('button', { name: /add category/i });
    fireEvent.click(addBtn);

    expect(screen.queryByLabelText(/image url/i)).not.toBeInTheDocument();
    expect(screen.getByText(/category image \(under 4mb\)/i)).toBeInTheDocument();

    const fileInput = container.querySelector('input[type="file"]');
    expect(fileInput).toBeInTheDocument();

    // Reject oversized file (> 4MB) before network upload
    const bigFile = new File([new Uint8Array(10)], 'large.png', { type: 'image/png' });
    Object.defineProperty(bigFile, 'size', { value: 4 * 1024 * 1024 + 1 });
    fireEvent.change(fileInput, { target: { files: [bigFile] } });

    expect(await screen.findByText(/category image must be under 4mb\./i)).toBeInTheDocument();
    expect(api.post).not.toHaveBeenCalled();

    // Accept valid file under 4MB
    const smallFile = new File([new Uint8Array([1, 2, 3])], 'ok.png', { type: 'image/png' });
    fireEvent.change(fileInput, { target: { files: [smallFile] } });

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/admin/categories/upload-image', expect.any(FormData));
      expect(screen.getByAltText('Category preview')).toHaveAttribute('src', '/uploads/cat-123.png');
    });
  });
});
