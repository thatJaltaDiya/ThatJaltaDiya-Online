import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ToastProvider } from './context/ToastContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { WishlistProvider } from './context/WishlistContext.jsx';
import { SiteSettingsProvider } from './context/SiteSettingsContext.jsx';
import { ScrollToTop } from './components/ScrollToTop.jsx';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <ToastProvider>
          <SiteSettingsProvider>
            <AuthProvider>
              <CartProvider>
                <WishlistProvider>
                  <ScrollToTop>
                    <App />
                  </ScrollToTop>
                </WishlistProvider>
              </CartProvider>
            </AuthProvider>
          </SiteSettingsProvider>
        </ToastProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);
