import React, { useState } from 'react';
import { Share2, Check } from 'lucide-react';
import { useToast } from '../../context/ToastContext.jsx';

export async function shareProductLink({ name, slug, shortDescription, showToast }) {
  if (!slug) return;
  const origin = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : '';
  const url = `${origin}/product/${slug}`;

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: name,
        text: shortDescription || `Check out ${name} at That Jalta Diya`,
        url,
      });
      return 'shared';
    } catch (err) {
      if (err?.name === 'AbortError') {
        return 'aborted';
      }
    }
  }

  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
    } else if (typeof document !== 'undefined') {
      const input = document.createElement('textarea');
      input.value = url;
      input.setAttribute('readonly', '');
      input.style.position = 'absolute';
      input.style.left = '-9999px';
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    showToast?.({ type: 'success', message: 'Product link copied!' });
    return 'copied';
  } catch {
    showToast?.({ type: 'error', message: 'Could not copy product link.' });
    return 'error';
  }
}

export function ShareProductButton({ product, variant = 'card', className = '' }) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  if (!product?.slug) return null;

  const handleShare = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const outcome = await shareProductLink({
      name: product.name,
      slug: product.slug,
      shortDescription: product.shortDescription,
      showToast,
    });
    if (outcome === 'copied') {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const isDetail = variant === 'detail';
  const baseClass = isDetail
    ? 'p-3.5 rounded-full border-2 border-border bg-white text-primary shadow-pop-sm hover:scale-105 transition-all min-h-[44px] min-w-[44px] flex items-center justify-center'
    : 'w-8 h-8 rounded-full bg-white/95 shadow-sm hover:scale-110 active:scale-95 flex items-center justify-center transition-all border border-border/10 text-primary/70 hover:text-primary';

  return (
    <button
      type="button"
      onClick={handleShare}
      className={`${baseClass} ${className}`}
      aria-label={`Share ${product.name}`}
      title="Share product"
    >
      {copied ? (
        <Check className={`${isDetail ? 'w-5 h-5' : 'w-4 h-4'} text-emerald-600`} />
      ) : (
        <Share2 className={isDetail ? 'w-5 h-5' : 'w-4 h-4'} />
      )}
    </button>
  );
}
