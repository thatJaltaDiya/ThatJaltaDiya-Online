import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api.js';

export const DEFAULT_SITE_SETTINGS = {
  shippingFee: 0,
  freeShippingThreshold: 0,
  announcementText:
    'HANDCRAFTED CANDLES, BOUQUETS & GIFTING ITEMS ✨ CUSTOM GIFT HAMPERS ✨ CLEAN BURNING NATURAL WAX',
  storeName: 'That Jalta Diya',
  storeTagline: 'Handcrafted candles, bouquets & gifts for every celebration.',
  supportEmail: 'thatjaltadiya@gmail.com',
  supportPhone: '+91 98765 43210',
  storeAddress: '',
  instagramHandle: '@thatjaltadiya',
  returnPolicyText: '',
  shippingPolicyText: '',
  privacyPolicyText: '',
  termsPolicyText: '',
};

const SiteSettingsContext = createContext(null);

export function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState(true);

  const refreshSettings = useCallback(async () => {
    try {
      const res = await api.get('/settings/public');
      if (res?.success && res.data) {
        setSettings((prev) => ({ ...prev, ...res.data }));
      }
    } catch {
      // fall back cleanly to DEFAULT_SITE_SETTINGS
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSettings();
  }, [refreshSettings]);

  return (
    <SiteSettingsContext.Provider value={{ settings, loading, refreshSettings }}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  return (
    useContext(SiteSettingsContext) || {
      settings: DEFAULT_SITE_SETTINGS,
      loading: false,
      refreshSettings: async () => {},
    }
  );
}
