import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { app } from '../src/app.js';
import { prisma } from '../src/config/prisma.js';
import { signAccessToken } from '../src/utils/tokens.js';
import { hashPassword } from '../src/utils/password.js';
import { setStorageAdapter, resetStorageAdapter } from '../src/services/storage.service.js';

// Minimal valid 1x1 PNG buffer (no compression/conversion expected)
const TINY_PNG = Buffer.from(
  '89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c63000100000500010d0a2db40000000049454e44ae426082',
  'hex'
);

describe('Admin Raw Category Image Upload (< 4MB, no conversion)', () => {
  let adminUser;
  let adminToken;
  const uploadedPayloads = [];

  beforeAll(async () => {
    const passwordHash = await hashPassword('Password123!');
    adminUser = await prisma.user.create({
      data: {
        email: `cat_upload_admin_${Date.now()}@test.com`,
        passwordHash,
        name: 'Category Admin',
        role: 'ADMIN',
        isEmailVerified: true,
      },
    });
    adminToken = signAccessToken({
      sub: adminUser.id,
      email: adminUser.email,
      role: 'ADMIN',
    });

    setStorageAdapter({
      upload: async ({ key, body, contentType }) => {
        uploadedPayloads.push({ key, body, contentType });
        return { key, url: `/api/v1/uploads/${key}` };
      },
      delete: async () => true,
      deleteMany: async () => 0,
    });
  });

  afterAll(async () => {
    resetStorageAdapter();
    try {
      if (adminUser) await prisma.user.delete({ where: { id: adminUser.id } });
    } catch {
      // ignore cleanup errors
    }
  });

  it('stores raw PNG bytes without WebP conversion or Sharp compression', async () => {
    const res = await request(app)
      .post('/api/v1/admin/categories/upload-image')
      .set('Authorization', `Bearer ${adminToken}`)
      .attach('image', TINY_PNG, { filename: 'banner.png', contentType: 'image/png' });

    expect(res.status).toBe(200);
    expect(res.body.data.storageKey).toMatch(/^cat-.*\.png$/);
    expect(res.body.data.url).toBe(`/api/v1/uploads/${res.body.data.storageKey}`);
    expect(uploadedPayloads).toHaveLength(1);
    expect(uploadedPayloads[0].contentType).toBe('image/png');
    expect(Buffer.compare(uploadedPayloads[0].body, TINY_PNG)).toBe(0);
  });

  it('rejects files exceeding 4MB', async () => {
    const oversized = Buffer.concat([TINY_PNG, Buffer.alloc(4 * 1024 * 1024 + 512, 0)]);
    const res = await request(app)
      .post('/api/v1/admin/categories/upload-image')
      .set('Authorization', `Bearer ${adminToken}`)
      .attach('image', oversized, { filename: 'huge.png', contentType: 'image/png' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('FILE_TOO_LARGE');
    expect(res.body.error.message).toContain('4MB');
  });

  it('rejects spoofed non-image binary payload', async () => {
    const fakePng = Buffer.from('not-an-image-payload');
    const res = await request(app)
      .post('/api/v1/admin/categories/upload-image')
      .set('Authorization', `Bearer ${adminToken}`)
      .attach('image', fakePng, { filename: 'fake.png', contentType: 'image/png' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_FILE_SIGNATURE');
  });
});
