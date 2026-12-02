import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { app } from '../src/app.js';
import { prisma } from '../src/config/prisma.js';
import { signAccessToken } from '../src/utils/tokens.js';
import { hashPassword } from '../src/utils/password.js';

describe('Admin Bulk Store Details & Policies Settings API', () => {
  let adminUser;
  let adminToken;
  const testKeys = ['storeName', 'supportEmail', 'returnPolicyText'];
  let previousSettings = [];

  beforeAll(async () => {
    previousSettings = await prisma.siteSetting.findMany({
      where: { key: { in: testKeys } },
    });

    const passwordHash = await hashPassword('Password123!');
    adminUser = await prisma.user.create({
      data: {
        email: `settings_admin_${Date.now()}@test.com`,
        passwordHash,
        name: 'Settings Admin',
        role: 'ADMIN',
        isEmailVerified: true,
      },
    });
    adminToken = signAccessToken({
      sub: adminUser.id,
      email: adminUser.email,
      role: 'ADMIN',
    });
  });

  afterAll(async () => {
    try {
      await prisma.siteSetting.deleteMany({ where: { key: { in: testKeys } } });
      for (const prev of previousSettings) {
        await prisma.siteSetting.create({
          data: { key: prev.key, value: prev.value, isPublic: prev.isPublic },
        });
      }
      if (adminUser) await prisma.user.delete({ where: { id: adminUser.id } });
    } catch {
      // ignore cleanup errors
    }
  });

  it('saves bulk store details & policy settings and serves them on /settings/public', async () => {
    const res = await request(app)
      .patch('/api/v1/admin/settings')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        settings: {
          storeName: 'That Jalta Diya Studio',
          supportEmail: 'support@thatjaltadiya.test',
          returnPolicyText: 'Custom return policy paragraph.',
        },
      });

    expect(res.status).toBe(200);

    const publicRes = await request(app).get('/api/v1/settings/public');
    expect(publicRes.status).toBe(200);
    expect(publicRes.body.data.storeName).toBe('That Jalta Diya Studio');
    expect(publicRes.body.data.supportEmail).toBe('support@thatjaltadiya.test');
    expect(publicRes.body.data.returnPolicyText).toBe('Custom return policy paragraph.');
  });
});
