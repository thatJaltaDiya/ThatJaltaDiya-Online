import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api.js';

export const DEFAULT_SITE_SETTINGS = {
  shippingFee: 0,
  freeShippingThreshold: 0,
  announcementText:
    'Handmade candles, crochet & gifts • Free delivery on all orders above ₹999 • Custom hampers on request • Order on WhatsApp 9007495070',
  storeName: 'That Jalta Diya',
  storeTagline: 'Handmade candles, crochet and gifts for every celebration.',
  supportEmail: 'thatjaltadiya@gmail.com',
  supportPhone: '9007495070',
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
