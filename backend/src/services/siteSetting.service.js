import { prisma } from '../config/prisma.js';

// Default store settings
const DEFAULTS = {
  shippingFee: 0,                  // ₹0.00 in paise (free delivery)
  freeShippingThreshold: 0,        // ₹0.00 minimum order (no minimum)
  announcementText: "Handmade candles, crochet & gifts • Free delivery on all orders above ₹999 • Custom hampers on request • Order on WhatsApp 9007495070",
  storeName: "That Jalta Diya",
  storeTagline: "Handmade candles, crochet and gifts for every celebration.",
  supportEmail: "thatjaltadiya@gmail.com",
  supportPhone: "9007495070",
  storeAddress: "",
  instagramHandle: "@thatjaltadiya",
  returnPolicyText: "",
  shippingPolicyText: "",
  privacyPolicyText: "",
  termsPolicyText: "",
};

export async function getSiteSettings() {
  const settings = await prisma.siteSetting.findMany();
  const map = { ...DEFAULTS };

  settings.forEach(s => {
    map[s.key] = s.value;
  });

  return map;
}

export async function getPublicSiteSettings() {
  const settings = await prisma.siteSetting.findMany({
    where: { isPublic: true },
  });
  const map = { ...DEFAULTS };

  settings.forEach(s => {
    map[s.key] = s.value;
  });

  return map;
}

export async function updateSiteSetting(key, value, isPublic = true) {
  return prisma.siteSetting.upsert({
    where: { key },
    update: { value, isPublic, updatedAt: new Date() },
    create: { key, value, isPublic },
  });
}

export async function updateSiteSettingsBulk(entries = {}, isPublic = true) {
  const keys = Object.keys(entries);
  if (keys.length === 0) return [];
  const now = new Date();
  return prisma.$transaction(
    keys.map((key) =>
      prisma.siteSetting.upsert({
        where: { key },
        update: { value: entries[key], isPublic, updatedAt: now },
        create: { key, value: entries[key], isPublic },
      })
    )
  );
}
