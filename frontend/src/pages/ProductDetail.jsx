import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import DOMPurify from 'dompurify';
import { Heart, ShoppingBag, ShieldCheck, Truck, Sparkles, ChevronRight, Check, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/Button.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Skeleton } from '../components/ui/Skeleton.jsx';
import { ShareProductButton } from '../components/ui/ShareProductButton.jsx';
import { api } from '../services/api.js';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export function ProductDetail() {
  const { slug } = useParams();
  const [productData, setProductData] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loadingMoreCategory, setLoadingMoreCategory] = useState(false);
  const [loadedExtraCategory, setLoadedExtraCategory] = useState(false);
  const relatedSectionRef = useRef(null);

  const { isAdmin } = useAuth();
  const { addToCart, isAddingToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  useEffect(() => {
    async function loadProduct() {
      setLoading(true);
      setLoadedExtraCategory(false);
      try {
        const res = await api.get(`/products/${slug}`);
        if (res.success) {
          const current = res.data.product;
          setProductData(current);
          setRelatedProducts((res.data.relatedProducts || []).filter((item) => item.id !== current.id));
          if (res.data.product.variants?.length > 0) {
            setSelectedVariant(res.data.product.variants[0]);
          } else {
            setSelectedVariant(null);
          }
          setActiveImageIndex(0);
          setQuantity(1);
        }
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [slug]);

  useEffect(() => {
    const categorySlug = productData?.category?.slug;
    const currentId = productData?.id;
    const el = relatedSectionRef.current;

    if (!categorySlug || !currentId || !el || loadedExtraCategory || relatedProducts.length < 8) {
      return;
    }
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      async (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        setLoadedExtraCategory(true);
        setLoadingMoreCategory(true);
        try {
          const res = await api.get(`/products?category=${encodeURIComponent(categorySlug)}&limit=16`);
          if (res?.success && Array.isArray(res.data)) {
            setRelatedProducts((prev) => {
              const seen = new Set(prev.map((item) => item.id));
              const extras = res.data.filter((item) => item.id !== currentId && !seen.has(item.id));
              return [...prev, ...extras];
            });
          }
        } catch {
          // ignore supplementary scroll load errors
        } finally {
          setLoadingMoreCategory(false);
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [productData?.id, productData?.category?.slug, relatedProducts.length, loadedExtraCategory]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Skeleton className="aspect-square w-full rounded-3xl" />
          <div className="space-y-4">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!productData) {
    return (
      <div className="max-w-xl mx-auto text-center py-20 px-4">
        <h2 className="font-editorial text-3xl font-bold text-primary mb-3">Product Not Found</h2>
        <p className="text-sm text-primary/70 mb-6">This item may have been discontinued or moved.</p>
        <Link to="/shop">
          <Button variant="primary">Return to Shop</Button>
        </Link>
      </div>
    );
  }

  const currentPrice = selectedVariant ? selectedVariant.price : productData.price;
  const currentStock = selectedVariant ? selectedVariant.stock : productData.stock;
  const isOutOfStock = currentStock <= 0;
  const hasDiscount = productData.compareAtPrice && productData.compareAtPrice > currentPrice;
  const images = productData.images || [];
  const activeImage = images[activeImageIndex]?.url || "/uploads/placeholder.webp";
  const itemWishlisted = isWishlisted(productData.id);
  const isAddingPrimary = isAddingToCart(productData.id, selectedVariant?.id || null);

  // Sanitize rich text description with DOMPurify
  const cleanDescription = DOMPurify.sanitize(productData.description || '');

  return (
    <>
      <Helmet>
        <title>{productData.metaTitle || `${productData.name} | That Jalta Diya`}</title>
        <meta name="description" content={productData.metaDescription || productData.shortDescription || productData.name} />
        <meta property="og:title" content={productData.name} />
        <meta property="og:description" content={productData.shortDescription || productData.name} />
        <meta property="og:image" content={images[0]?.url || ''} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": productData.name,
            "image": images.map(img => img.url),
            "description": productData.shortDescription || productData.name,
            "sku": productData.sku,
            "offers": {
              "@type": "Offer",
              "url": typeof window !== 'undefined' ? window.location.href : '',
              "priceCurrency": "INR",
              "price": (currentPrice / 100).toFixed(2),
              "availability": isOutOfStock ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
              "itemCondition": "https://schema.org/NewCondition"
            }
          })}
        </script>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Breadcrumb Navigation */}
        <nav className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs font-bold text-primary/60 mb-4 sm:mb-6" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
          <Link to="/shop" className="hover:text-primary">Shop</Link>
          <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
          <Link to={`/shop?category=${productData.category?.slug}`} className="hover:text-primary">
            {productData.category?.name}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="text-primary truncate max-w-[180px] sm:max-w-xs">{productData.name}</span>
        </nav>

        {/* Product Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start">
          {/* Gallery View */}
          <div className="space-y-4">
            <div className="aspect-square rounded-3xl overflow-hidden border-2 border-border shadow-pop-md bg-white relative">
              <img
                src={activeImage}
                alt={productData.name}
                className="w-full h-full object-cover transition-all duration-300"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='500' viewBox='0 0 500 500'%3E%3Crect width='500' height='500' fill='%23FFF5F7'/%3E%3Ccircle cx='250' cy='230' r='110' fill='%23FFE8A3' stroke='%232D0C1E' stroke-width='4'/%3E%3Ctext x='250' y='380' font-family='serif' font-size='24' font-weight='bold' fill='%232D0C1E' text-anchor='middle'%3E" + encodeURIComponent(productData.name) + "%3C/text%3E%3C/svg%3E";
                }}
              />
              {/* Badges Overlay */}
              {isOutOfStock && (
                <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                  <Badge variant="dark">OUT OF STOCK</Badge>
                </div>
              )}
            </div>

            {/* Thumbnails Row */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                {images.map((img, idx) => (
                  <button
                    key={img.id || idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 cursor-pointer ${activeImageIndex === idx
                      ? 'border-primary ring-2 ring-primary/20 scale-95'
                      : 'border-border/30 hover:border-border/60'
                      }`}
                  >
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Meta & Purchase Controls */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-accent block mb-1">
                {productData.category?.name}
              </span>
              <h1 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold text-primary leading-tight break-words">
                {productData.name}
              </h1>
              {productData.shortDescription && (
                <p className="text-sm text-primary/70 mt-2 font-medium">
                  {productData.shortDescription}
                </p>
              )}
            </div>

            {/* Price Row */}
            <div className="flex items-baseline gap-3 p-4 rounded-2xl bg-surface border-2 border-border shadow-pop-sm">
              <span className="font-editorial text-3xl sm:text-4xl font-black text-primary">
                ₹{(currentPrice / 100).toFixed(0)}
              </span>
              {hasDiscount && (
                <span className="text-base line-through text-primary/40 font-bold">
                  ₹{(productData.compareAtPrice / 100).toFixed(0)}
                </span>
              )}
            </div>

            {/* Variant Options Selector (if applicable) */}
            {productData.variants?.length > 0 && (
              <div className="space-y-3">
                <label className="block text-xs font-bold uppercase tracking-wider text-primary">
                  Choose Scent & Style:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {productData.variants.map(variant => {
                    const isSelected = selectedVariant?.id === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${isSelected
                          ? 'border-primary bg-primary/5 ring-1 ring-primary/20 font-bold shadow-sm'
                          : 'border-border/30 bg-white hover:border-border font-medium'
                          }`}
                      >
                        <div className="text-xs font-bold text-primary truncate">{variant.name}</div>
                        <div className="text-[11px] text-accent mt-0.5">₹{(variant.price / 100).toFixed(0)}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Selector & Action Buttons (hidden for Admin) */}
            {!isAdmin && (
              <div className="space-y-4 pt-2">
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-4">
                  <div className="flex items-center border-2 border-border rounded-full bg-white shadow-pop-sm">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1 || isOutOfStock}
                      className="w-10 h-10 flex items-center justify-center font-bold text-lg hover:bg-surface rounded-l-full disabled:opacity-40 min-h-[44px]"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="w-12 text-center font-bold text-sm select-none">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(currentStock, quantity + 1))}
                      disabled={quantity >= currentStock || isOutOfStock}
                      className="w-10 h-10 flex items-center justify-center font-bold text-lg hover:bg-surface rounded-r-full disabled:opacity-40 min-h-[44px]"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <Button
                    variant="accent"
                    size="lg"
                    disabled={isOutOfStock || isAddingPrimary}
                    aria-busy={isAddingPrimary}
                    onClick={() => addToCart(productData.id, selectedVariant?.id || null, quantity)}
                    className="flex-1 text-sm font-extrabold uppercase tracking-wider"
                  >
                    {isAddingPrimary ? (
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    ) : (
                      <ShoppingBag className="w-5 h-5 mr-2" />
                    )}
                    <span>{isOutOfStock ? 'Sold Out' : isAddingPrimary ? 'Adding...' : 'Add To Bag'}</span>
                  </Button>

                  <button
                    onClick={() => toggleWishlist(productData.id)}
                    className={`p-3.5 rounded-full border-2 border-border shadow-pop-sm hover:scale-105 transition-all min-h-[44px] min-w-[44px] flex items-center justify-center ${itemWishlisted ? 'bg-accent/10 border-accent text-accent' : 'bg-white text-primary'
                      }`}
                    aria-label="Add to favorites"
                  >
                    <Heart className={`w-5 h-5 ${itemWishlisted ? 'fill-accent text-accent' : ''}`} />
                  </button>

                  <ShareProductButton product={productData} variant="detail" />
                </div>
              </div>
            )}

            {isAdmin && (
              <div className="pt-2">
                <ShareProductButton product={productData} variant="detail" />
              </div>
            )}

            {/* Sanitized Rich Text Description */}
            <div className="pt-6 border-t border-border/10">
              <h3 className="font-editorial text-lg font-bold text-primary mb-3">About This Creation</h3>
              <div
                className="text-sm text-primary/80 leading-relaxed space-y-3 prose prose-pink max-w-none"
                dangerouslySetInnerHTML={{ __html: cleanDescription }}
              />
            </div>
          </div>
        </div>

        {/* Same-Category Products on Scroll */}
        {relatedProducts.length > 0 && (
          <section ref={relatedSectionRef} className="mt-20 pt-10 border-t border-border/15">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-6 sm:mb-8">
              <div>
                <span className="text-xs font-bold tracking-wider text-accent uppercase block mb-1.5">
                  MORE FROM {productData.category?.name || 'THIS CATEGORY'}
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-extrabold text-primary">
                  More in {productData.category?.name || 'This Collection'}
                </h2>
              </div>
              {productData.category?.slug && (
                <Link
                  to={`/shop?category=${productData.category.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline"
                >
                  <span>View All in {productData.category.name}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
              {relatedProducts.map(rel => {
                const isRelWishlisted = isWishlisted(rel.id);
                const relHasDiscount = rel.compareAtPrice && rel.compareAtPrice > rel.price;
                return (
                <div
                  key={rel.id}
                  className="bg-white rounded-2xl p-2.5 sm:p-3 border border-border/20 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
                >
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-surface/40 mb-3">
                    <Link to={`/product/${rel.slug}`} className="block w-full h-full">
                      <img
                        src={rel.images?.[0]?.url || "/uploads/placeholder.webp"}
                        alt={rel.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                    <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
                      {!isAdmin && (
                        <button
                          type="button"
                          onClick={() => toggleWishlist(rel.id)}
                          className="w-8 h-8 rounded-full bg-white/95 shadow-sm hover:scale-110 active:scale-95 flex items-center justify-center transition-all border border-border/10"
                          aria-label={`Wishlist ${rel.name}`}
                        >
                          <Heart
                            className={`w-4 h-4 transition-colors ${
                              isRelWishlisted ? 'fill-accent text-accent' : 'text-primary/70 hover:text-primary'
                            }`}
                          />
                        </button>
                      )}
                      <ShareProductButton product={rel} />
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <Link to={`/product/${rel.slug}`} className="block">
                      <h4 className="font-sans text-sm font-bold text-primary group-hover:text-accent transition-colors truncate">
                        {rel.name}
                      </h4>
                    </Link>
                    <div className="mt-2.5 flex items-center justify-between gap-1.5 pt-2 border-t border-border/10">
                      <div className="min-w-0">
                        <span className="font-editorial font-bold text-primary">₹{(rel.price / 100).toFixed(0)}</span>
                        {relHasDiscount && (
                          <span className="text-[10px] line-through text-primary/40 ml-1 font-medium">
                            ₹{(rel.compareAtPrice / 100).toFixed(0)}
                          </span>
                        )}
                      </div>
                      {!isAdmin && (() => {
                        const isAddingRel = isAddingToCart(rel.id, null);
                        return (
                          <button
                            type="button"
                            onClick={() => addToCart(rel.id, null, 1)}
                            disabled={rel.stock <= 0 || isAddingRel}
                            aria-busy={isAddingRel}
                            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold bg-primary text-white hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm flex-shrink-0"
                            aria-label={`Add ${rel.name} to bag`}
                          >
                            {isAddingRel ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              <ShoppingBag className="w-3 h-3" />
                            )}
                            <span>Add</span>
                          </button>
                        );
                      })()}
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
            {loadingMoreCategory && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 mt-4">
                {Array(4).fill(0).map((_, idx) => (
                  <Skeleton key={idx} className="aspect-square w-full rounded-2xl" />
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </>
  );
}
