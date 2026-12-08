import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useSiteSettings } from '../../context/SiteSettingsContext.jsx';
import { useCategories } from '../../context/CategoriesContext.jsx';
import {
  InstagramLogo,
  WhatsAppLogo,
  UpiLogo,
  VisaLogo,
  MastercardLogo,
  RuPayLogo,
} from '../ui/BrandIcons.jsx';

export function Footer() {
  const mark = useRef(null);
  const { settings } = useSiteSettings();
  const { categories } = useCategories();
  const storeName = settings.storeName || 'That Jalta Diya';
  const storeTagline = settings.storeTagline || 'Handmade candles, crochet and gifts for every celebration.';
  const supportPhone = (settings.supportPhone || '').trim() || '9007495070';
  const supportEmail = (settings.supportEmail || '').trim() || 'thatjaltadiya@gmail.com';
  const waDigits = (() => {
    const digits = supportPhone.replace(/\D/g, '');
    return digits.length === 10 ? `91${digits}` : digits;
  })();

  // Size the wordmark to the footer's width, whatever the brand name is.
  useLayoutEffect(() => {
    const el = mark.current;
    if (!el || !el.parentElement) return;

    const fit = () => {
      el.style.fontSize = '100px';
      const w = el.parentElement.clientWidth * 0.97;
      if (el.scrollWidth > 0) {
        el.style.fontSize = `${(w / el.scrollWidth) * 100}px`;
      }
    };

    fit();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
    ro?.observe(el.parentElement);
    document.fonts?.ready.then(fit);
    return () => ro?.disconnect();
  }, []);

  return (
    <footer className="bg-primary text-canvas border-t-2 border-border mt-12 relative overflow-hidden pt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Brand intro row */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <img
            src="/logo.jpg"
            alt={storeName}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white/60 object-cover shadow-pop-sm flex-shrink-0"
          />
          <p className="max-w-[34ch] font-sans text-lg sm:text-2xl font-medium leading-[1.2] tracking-[-0.02em] text-white">
            {storeTagline}
          </p>
        </div>

        {/* 4 Footer Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {/* Column 1: Shop */}
          <div>
            <p className="text-[11px] font-semibold tracking-widest text-canvas/50 uppercase mb-3">
              Shop
            </p>
            <ul className="space-y-2 text-sm text-canvas/90">
              {categories.map((cat) => (
                <li key={cat.slug || cat.id}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(cat.slug)}`}
                    className="hover:text-accent transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Help */}
          <div>
            <p className="text-[11px] font-semibold tracking-widest text-canvas/50 uppercase mb-3">
              Help
            </p>
            <ul className="space-y-2 text-sm text-canvas/90">
              <li>
                <Link to="/contact" className="hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-accent transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/return-policy" className="hover:text-accent transition-colors">
                  Return &amp; Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-accent transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: About */}
          <div>
            <p className="text-[11px] font-semibold tracking-widest text-canvas/50 uppercase mb-3">
              About
            </p>
            <ul className="space-y-2 text-sm text-canvas/90">
              <li>
                <Link to="/about" className="hover:text-accent transition-colors">
                  Our Story
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Follow us */}
          <div>
            <p className="text-[11px] font-semibold tracking-widest text-canvas/50 uppercase mb-3">
              Follow us
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/thatjaltadiya/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="w-10 h-10 rounded-full border border-white/25 bg-white/10 text-white hover:bg-accent hover:border-accent flex items-center justify-center transition-colors"
              >
                <InstagramLogo className="w-5 h-5" />
              </a>
              <a
                href={`https://wa.me/${waDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="w-10 h-10 rounded-full border border-white/25 bg-white/10 text-white hover:bg-emerald-600 hover:border-emerald-500 flex items-center justify-center transition-colors"
              >
                <WhatsAppLogo className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal, Contact Label & Payment Icons */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-5 text-xs sm:text-sm text-canvas/60">
        <p className="tabular-nums">© {new Date().getFullYear()} {storeName}.</p>

        <div className="flex flex-wrap items-center gap-4 text-xs text-canvas/80">
          <span>WhatsApp: {supportPhone}</span>
          <span>•</span>
          <span>{supportEmail}</span>
        </div>

        <div className="flex items-center gap-2" aria-label="Accepted payment methods">
          <UpiLogo className="h-6 w-auto shadow-sm rounded-[5px]" />
          <VisaLogo className="h-6 w-auto shadow-sm rounded-[5px]" />
          <MastercardLogo className="h-6 w-auto shadow-sm rounded-[5px]" />
          <RuPayLogo className="h-6 w-auto shadow-sm rounded-[5px]" />
        </div>
      </div>

      <p
        ref={mark}
        aria-hidden="true"
        className="font-sans font-semibold pointer-events-none mx-auto w-max origin-bottom select-none whitespace-nowrap text-center leading-[0.74] text-canvas/95 tracking-[-0.03em]"
        style={{ marginBottom: '-0.06em' }}
      >
        {storeName}
      </p>
    </footer>
  );
}
