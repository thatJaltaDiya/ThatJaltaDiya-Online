import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api.js';

export const DEFAULT_CATEGORIES = [
  { id: 'candles', name: 'Candles', slug: 'candles' },
  { id: 'bouquets', name: 'Bouquets', slug: 'bouquets' },
  { id: 'crochet', name: 'Crochet', slug: 'crochet' },
  { id: 'miniature-flowers', name: 'Miniature flowers', slug: 'miniature-flowers' },
  { id: 'gift-hampers', name: 'Gift Hampers', slug: 'gift-hampers' },
];

const CategoriesContext = createContext(null);

export function CategoriesProvider({ children }) {
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);

  const refreshCategories = useCallback(async () => {
    try {
      const res = await api.get('/categories');
      if (res?.success && Array.isArray(res.data) && res.data.length > 0) {
        setCategories(res.data);
      }
    } catch {
      // fall back cleanly to DEFAULT_CATEGORIES
    }
  }, []);

  useEffect(() => {
    refreshCategories();
  }, [refreshCategories]);

  return (
    <CategoriesContext.Provider value={{ categories, refreshCategories }}>
      {children}
    </CategoriesContext.Provider>
  );
}

export function useCategories() {
  const ctx = useContext(CategoriesContext);
  const [fallbackCategories, setFallbackCategories] = useState(DEFAULT_CATEGORIES);

  useEffect(() => {
    if (ctx) return;
    let active = true;
    api.get('/categories')
      .then((res) => {
        if (active && res?.success && Array.isArray(res.data) && res.data.length > 0) {
          setFallbackCategories(res.data);
        }
      })
      .catch(() => {
        // keep DEFAULT_CATEGORIES
      });
    return () => {
      active = false;
    };
  }, [ctx]);

  return (
    ctx || {
      categories: fallbackCategories,
      refreshCategories: async () => {},
    }
  );
}
