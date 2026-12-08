import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Loader2 } from 'lucide-react';
import { ShareProductButton } from './ShareProductButton.jsx';

export function ProductCard({
  product,
  headingLevel = 'h3',
  isAdmin = false,
  isWishlisted = false,
  onToggleWishlist,
  onAddToCart,
  isAdding = false,
}) {
  const primaryImg = product.images?.[0]?.url || '/uploads/placeholder.webp';
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;
  const isSoldOut = product.stock <= 0;
  const HeadingTag = headingLevel === 'h4' ? 'h4' : 'h3';

  return (
    <div className="bg-white rounded-2xl p-2.5 sm:p-3 border border-border/20 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group">
      <div className="relative">
        <Link to={`/product/${product.slug}`} className="block overflow-hidden rounded-xl bg-surface/40 aspect-square relative">
          <img
            src={primaryImg}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect width='300' height='300' fill='%23FFF5F7'/%3E%3Ccircle cx='150' cy='140' r='70' fill='%23FFE8A3' stroke='%232D0C1E' stroke-width='3'/%3E%3Ctext x='150' y='240' font-family='sans-serif' font-size='14' font-weight='bold' fill='%232D0C1E' text-anchor='middle'%3E" +
                encodeURIComponent(product.name.slice(0, 18)) +
                "%3C/text%3E%3C/svg%3E";
            }}
          />
        </Link>

        {/* Status / Promotional Badges */}
        {(isSoldOut || product.isBestseller || product.isNew) && (
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 pointer-events-none">
            {isSoldOut && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-900 text-white shadow-sm w-fit">
                Sold out
              </span>
            )}
            {product.isBestseller && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-butter text-primary border border-border/30 shadow-sm w-fit">
                Bestseller
              </span>
            )}
            {product.isNew && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sage text-primary border border-border/30 shadow-sm w-fit">
                New
              </span>
            )}
          </div>
        )}

        {/* Wishlist & Share Actions */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
          {!isAdmin && (
            <button
              type="button"
              onClick={() => onToggleWishlist?.(product.id)}
              className="w-8 h-8 rounded-full bg-white/95 shadow-sm hover:scale-110 active:scale-95 flex items-center justify-center transition-all border border-border/10"
              aria-label={`Wishlist ${product.name}`}
            >
              <Heart
                className={`w-4 h-4 transition-colors ${
                  isWishlisted ? 'fill-accent text-accent' : 'text-primary/70 hover:text-primary'
                }`}
              />
            </button>
          )}
          <ShareProductButton product={product} />
        </div>
      </div>

      <div className="mt-3 flex-1 flex flex-col justify-between">
        <div>
          {product.category?.name && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary/50 block truncate">
              {product.category.name}
            </span>
          )}
          <Link to={`/product/${product.slug}`} className="block">
            <HeadingTag className="font-sans text-sm sm:text-base font-bold text-primary group-hover:text-accent transition-colors line-clamp-1 mt-0.5">
              {product.name}
            </HeadingTag>
          </Link>
        </div>

        <div className="mt-2.5 sm:mt-3 flex items-center justify-between gap-1.5 pt-2 sm:pt-2.5 border-t border-border/10">
          <div className="min-w-0">
            <span className="font-editorial text-sm sm:text-lg font-black text-primary">
              ₹{(product.price / 100).toFixed(0)}
            </span>
            {hasDiscount && (
              <span className="text-[10px] sm:text-xs line-through text-primary/40 ml-1 font-medium">
                ₹{(product.compareAtPrice / 100).toFixed(0)}
              </span>
            )}
          </div>

          {!isAdmin && (
            <button
              type="button"
              onClick={() => onAddToCart?.(product.id, null, 1)}
              disabled={isSoldOut || isAdding}
              aria-busy={isAdding}
              className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] font-bold bg-primary text-white hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm flex-shrink-0 whitespace-nowrap"
              aria-label={`Add ${product.name} to cart`}
            >
              {isAdding ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <ShoppingBag className="w-3.5 h-3.5" />
              )}
              <span>{isSoldOut ? 'Sold out' : isAdding ? 'Adding...' : 'Add to cart'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
