'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, X, Trash2, Sparkles, Search, ChevronRight, Filter, SlidersHorizontal, Star, ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import Link from 'next/link';
import SectionHeading from '@/components/ui/SectionHeading';
import EmptyState from '@/components/ui/EmptyState';
import { getProducts, getSiteSettings } from '@/services/firestore';
import type { Product, ProductCategory } from '@/types';

/* ─── Category Definitions ─────────────────────────────────── */
const CATEGORIES: { key: ProductCategory | 'all'; label: string; shortLabel: string; emoji: string }[] = [
  { key: 'all', label: 'All Products', shortLabel: 'All', emoji: '✨' },
  { key: 'bracelets', label: 'Bracelets', shortLabel: 'Bracelets', emoji: '📿' },
  { key: 'crystals', label: 'Crystals', shortLabel: 'Crystals', emoji: '💎' },
  { key: 'yantras', label: 'Yantras', shortLabel: 'Yantras', emoji: '🔯' },
  { key: 'rudraksha', label: 'Rudraksha', shortLabel: 'Rudraksha', emoji: '📿' },
  { key: 'pendants', label: 'Pendants', shortLabel: 'Pendants', emoji: '🧿' },
  { key: 'other', label: 'Other', shortLabel: 'Other', emoji: '🎁' },
];

const INTENTIONS = [
  { id: 'all', label: 'All', emoji: '✨', keywords: [] as string[] },
  { id: 'wealth', label: 'Wealth', emoji: '💰', keywords: ['wealth', 'money', 'pyrite', 'citrine', 'lakshmi', 'kuber', 'prosperity', 'abundance', 'fortune'] },
  { id: 'protection', label: 'Protection', emoji: '🛡️', keywords: ['protection', 'evil eye', 'tourmaline', 'shani', 'nazar', 'shield', 'negative', 'aura', 'raksha'] },
  { id: 'health', label: 'Health', emoji: '🧘', keywords: ['peace', 'health', 'amethyst', 'quartz', 'healing', 'stress', 'calm', 'sleep', 'chakra'] },
  { id: 'career', label: 'Career', emoji: '🎯', keywords: ['career', 'focus', 'tiger eye', 'success', 'job', 'study', 'confidence', 'business'] },
];

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' },
];

const CATEGORY_COLORS: Record<string, string> = {
  bracelets: 'bg-pink-50 text-pink-600',
  crystals: 'bg-purple-50 text-purple-600',
  yantras: 'bg-amber-50 text-amber-700',
  rudraksha: 'bg-red-50 text-red-600',
  pendants: 'bg-blue-50 text-blue-600',
  other: 'bg-gray-50 text-gray-600',
};

interface CartItem {
  product: Product;
  quantity: number;
}

interface CatalogueClientProps {
  initialProducts: Product[];
  initialWhatsapp?: string;
}

/* ─── Compact Product Card (Flipkart/Amazon-style) ──────────── */
function CatalogueProductCard({
  product,
  onAddToCart,
}: {
  product: Product;
  onAddToCart: (product: Product) => void;
}) {
  const router = useRouter();
  const originalPrice = product.originalPrice || Math.round(product.price * 1.35);
  const discountPercent = Math.round(((originalPrice - product.price) / originalPrice) * 100);
  const catStyle = CATEGORY_COLORS[product.category] || CATEGORY_COLORS.other;

  return (
    <div
      onClick={() => router.push(`/catalogue/${product.id}`)}
      className="bg-white rounded-xl border border-gray-100 overflow-hidden cursor-pointer active:scale-[0.98] transition-transform duration-150 flex flex-col h-full shadow-sm hover:shadow-md"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-secondary/30" />
          </div>
        )}

        {/* Discount Badge — top-left */}
        {discountPercent > 0 && (
          <div className="absolute top-0 left-0 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-br-lg">
            {discountPercent}% OFF
          </div>
        )}

        {/* Out of Stock */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white text-[10px] font-bold bg-red-600 px-2 py-0.5 rounded-full">
              Out of Stock
            </span>
          </div>
        )}

        {/* Featured Badge */}
        {product.featured && product.inStock && (
          <div className="absolute top-0 right-0 bg-secondary text-white text-[9px] font-bold px-1.5 py-0.5 rounded-bl-lg">
            ⭐ Best
          </div>
        )}
      </div>

      {/* Content — compact like Flipkart */}
      <div className="p-2.5 sm:p-3 flex flex-col flex-1 justify-between gap-1.5">
        {/* Category pill */}
        <span className={`self-start text-[9px] sm:text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${catStyle}`}>
          {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
        </span>

        {/* Title */}
        <h3 className="text-xs sm:text-sm font-semibold text-gray-900 line-clamp-2 leading-snug">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-0.5 bg-green-600 text-white text-[9px] sm:text-[10px] font-bold px-1 py-0.5 rounded">
            <span>{product.rating || 4.5}</span>
            <Star className="w-2.5 h-2.5 fill-current" />
          </div>
          <span className="text-[10px] text-gray-400">({product.ratingCount || '120+'})</span>
        </div>

        {/* Price row */}
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span className="text-sm sm:text-base font-bold text-gray-900">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <span className="text-[10px] sm:text-xs text-gray-400 line-through">
            ₹{originalPrice.toLocaleString('en-IN')}
          </span>
        </div>

        {/* Delivery notice */}
        <p className="text-[9px] sm:text-[10px] text-gray-400">
          + ₹100 delivery
        </p>

        {/* Add to Cart button — 44px touch target */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (!product.inStock) return;
            onAddToCart(product);
            toast.success(`Added "${product.name}" to cart`);
          }}
          disabled={!product.inStock}
          className="mt-auto min-h-[40px] w-full flex items-center justify-center gap-1.5 bg-primary/10 text-primary text-xs font-semibold rounded-lg hover:bg-primary hover:text-white active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
}

/* ─── Featured Carousel Card ──────────────────────────────── */
function FeaturedCard({
  product,
  onAddToCart,
}: {
  product: Product;
  onAddToCart: (product: Product) => void;
}) {
  const router = useRouter();
  const originalPrice = product.originalPrice || Math.round(product.price * 1.35);
  const discountPercent = Math.round(((originalPrice - product.price) / originalPrice) * 100);

  return (
    <div
      onClick={() => router.push(`/catalogue/${product.id}`)}
      className="flex-shrink-0 w-[140px] sm:w-[180px] bg-white rounded-xl border border-gray-100 overflow-hidden cursor-pointer active:scale-[0.97] transition-transform shadow-sm"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        {product.image ? (
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5">
            <Sparkles className="w-6 h-6 text-secondary/40" />
          </div>
        )}
        {discountPercent > 0 && (
          <div className="absolute top-0 left-0 bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-br-lg">
            {discountPercent}% OFF
          </div>
        )}
      </div>
      <div className="p-2 space-y-1">
        <h4 className="text-[11px] sm:text-xs font-semibold text-gray-900 line-clamp-1">{product.name}</h4>
        <div className="flex items-baseline gap-1">
          <span className="text-xs sm:text-sm font-bold text-gray-900">₹{product.price.toLocaleString('en-IN')}</span>
          <span className="text-[9px] text-gray-400 line-through">₹{originalPrice.toLocaleString('en-IN')}</span>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (!product.inStock) return;
            onAddToCart(product);
            toast.success(`Added "${product.name}"`);
          }}
          disabled={!product.inStock}
          className="w-full min-h-[32px] flex items-center justify-center gap-1 bg-amber-500 text-white text-[10px] sm:text-xs font-bold rounded-lg hover:bg-amber-600 active:scale-95 disabled:opacity-40 transition-all cursor-pointer"
        >
          <ShoppingCart className="w-3 h-3" />
          Buy Now
        </button>
      </div>
    </div>
  );
}

/* ─── Main Catalogue Component ─────────────────────────────── */
export default function CatalogueClient({ initialProducts, initialWhatsapp = '919822492488' }: CatalogueClientProps) {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>('all');
  const [activeIntention, setActiveIntention] = useState<string>('all');
  const [sortBy, setSortBy] = useState('featured');
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('divyaurja_cart');
        return saved ? JSON.parse(saved) : [];
      } catch {
        return [];
      }
    }
    return [];
  });
  const [showCart, setShowCart] = useState(false);
  const [whatsappNumber, setWhatsappNumber] = useState(initialWhatsapp);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const featuredScrollRef = useRef<HTMLDivElement>(null);

  // Persist cart to localStorage
  const saveCart = useCallback((items: CartItem[]) => {
    setCart(items);
    try {
      localStorage.setItem('divyaurja_cart', JSON.stringify(items));
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    let isMounted = true;
    Promise.all([getProducts(), getSiteSettings()])
      .then(([productsData, settings]) => {
        if (!isMounted) return;
        setProducts(productsData);
        if (settings.whatsapp) setWhatsappNumber(settings.whatsapp);
      })
      .catch((err) => console.error('Error refreshing products:', err));

    return () => {
      isMounted = false;
    };
  }, []);

  /* ─── Filtering + Sorting ────────────────────────────────── */
  const filteredProducts = products
    .filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());

      let matchesIntention = true;
      if (activeIntention !== 'all') {
        const selectedIntentionObj = INTENTIONS.find((i) => i.id === activeIntention);
        if (selectedIntentionObj && selectedIntentionObj.keywords.length > 0) {
          const textToSearch = `${product.name} ${product.description} ${product.category}`.toLowerCase();
          matchesIntention = selectedIntentionObj.keywords.some((kw) => textToSearch.includes(kw));
        }
      }

      return matchesCategory && matchesSearch && matchesIntention;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        case 'newest': return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'featured':
        default:
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return 0;
      }
    });

  const featuredProducts = products.filter((p) => p.featured && p.inStock);

  /* ─── Cart Operations ────────────────────────────────────── */
  const addToCart = (product: Product) => {
    const existing = cart.find((item) => item.product.id === product.id);
    if (existing) {
      saveCart(cart.map((item) =>
        item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      saveCart([...cart, { product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId: string) => {
    saveCart(cart.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    saveCart(
      cart
        .map((item) =>
          item.product.id === productId ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleProceedToCheckout = () => {
    if (cart.length === 0) return;
    setShowCart(false);
    router.push('/checkout');
  };

  const scrollFeatured = (direction: 'left' | 'right') => {
    if (featuredScrollRef.current) {
      const amount = direction === 'left' ? -200 : 200;
      featuredScrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  // Count products per category for badges
  const categoryCounts = CATEGORIES.reduce((acc, cat) => {
    acc[cat.key] = cat.key === 'all' ? products.length : products.filter(p => p.category === cat.key).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <>
      {/* ─── Compact Header (no bloated hero) ─────────────────── */}
      <section className="bg-gradient-to-r from-primary via-primary to-teal-800 pt-4 pb-3 sm:pt-6 sm:pb-4">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <h1 className="font-playfair text-xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2">
            Spiritual <span className="text-secondary">Catalogue</span>
          </h1>
          <p className="text-[11px] sm:text-sm text-white/70 mb-3 sm:mb-4">
            Authentic, lab-tested & energized products
          </p>

          {/* Search Bar — sticky-style, prominent */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search crystals, bracelets, yantras..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              className="w-full pl-9 pr-10 py-2.5 sm:py-3 rounded-xl bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-secondary/50 shadow-lg"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center bg-gray-200 rounded-full text-gray-500 text-[10px]"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ─── Category Strip (Flipkart-style horizontal scroll with icons) ─ */}
      <section className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-0 overflow-x-auto scrollbar-none">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.key;
              const count = categoryCounts[cat.key] || 0;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`flex flex-col items-center justify-center min-w-[72px] sm:min-w-[90px] py-2.5 sm:py-3 px-2 transition-all cursor-pointer shrink-0 border-b-2 ${
                    isActive
                      ? 'border-primary text-primary bg-primary/5'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className="text-lg sm:text-xl mb-0.5">{cat.emoji}</span>
                  <span className={`text-[10px] sm:text-xs font-medium leading-tight ${isActive ? 'font-bold' : ''}`}>
                    {cat.shortLabel}
                  </span>
                  {count > 0 && (
                    <span className={`text-[8px] sm:text-[9px] mt-0.5 ${isActive ? 'text-primary font-bold' : 'text-gray-400'}`}>
                      ({count})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Main Content ──────────────────────────────────────── */}
      <section className="bg-gray-50 min-h-screen pb-24 sm:pb-16">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">

          {/* ─── Featured Products Carousel (Amazon "Deals" style) ── */}
          {featuredProducts.length > 0 && activeCategory === 'all' && !searchQuery && (
            <div className="pt-3 sm:pt-5 pb-2">
              <div className="flex items-center justify-between mb-2 sm:mb-3 px-1">
                <div className="flex items-center gap-2">
                  <span className="text-amber-500 text-sm">⭐</span>
                  <h2 className="text-sm sm:text-base font-bold text-gray-900">Best Sellers</h2>
                </div>
                <div className="hidden sm:flex items-center gap-1">
                  <button
                    onClick={() => scrollFeatured('left')}
                    className="p-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-100 cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 text-gray-600" />
                  </button>
                  <button
                    onClick={() => scrollFeatured('right')}
                    className="p-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-100 cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
                  </button>
                </div>
              </div>
              <div
                ref={featuredScrollRef}
                className="flex gap-2.5 sm:gap-3 overflow-x-auto scrollbar-none pb-2 snap-x snap-mandatory"
              >
                {featuredProducts.map((product) => (
                  <div key={product.id} className="snap-start">
                    <FeaturedCard product={product} onAddToCart={addToCart} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ─── Filter Bar (Intent pills + Sort) ──────────────────── */}
          <div className="flex items-center justify-between gap-2 py-2.5 sm:py-3 px-1">
            {/* Intention pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none flex-1">
              {INTENTIONS.map((intention) => (
                <button
                  key={intention.id}
                  onClick={() => setActiveIntention(intention.id)}
                  className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                    activeIntention === intention.id
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-white text-gray-600 border border-gray-200 hover:border-primary/30'
                  }`}
                >
                  <span>{intention.emoji}</span>
                  <span>{intention.label}</span>
                </button>
              ))}
            </div>

            {/* Sort button */}
            <div className="relative shrink-0">
              <button
                onClick={() => setShowSortMenu(!showSortMenu)}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-gray-200 text-[10px] sm:text-xs font-medium text-gray-600 cursor-pointer hover:border-primary/30 transition-all"
              >
                <SlidersHorizontal className="w-3 h-3" />
                <span className="hidden sm:inline">Sort</span>
              </button>
              <AnimatePresence>
                {showSortMenu && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowSortMenu(false)} />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -4 }}
                      className="absolute right-0 top-full mt-1 w-44 bg-white border border-gray-200 rounded-xl shadow-xl z-50 py-1 overflow-hidden"
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => { setSortBy(opt.value); setShowSortMenu(false); }}
                          className={`w-full text-left px-3 py-2 text-xs cursor-pointer transition-colors ${
                            sortBy === opt.value
                              ? 'bg-primary/10 text-primary font-semibold'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Results count */}
          <div className="px-1 pb-2">
            <p className="text-[10px] sm:text-xs text-gray-400">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
              {activeCategory !== 'all' && ` in ${CATEGORIES.find(c => c.key === activeCategory)?.label}`}
              {searchQuery && ` for "${searchQuery}"`}
            </p>
          </div>

          {/* ─── Product Grid — 2-col mobile, 3-col tablet, 4-col desktop ── */}
          {filteredProducts.length === 0 ? (
            <EmptyState
              title="No Products Found"
              description={
                searchQuery
                  ? `No products matched "${searchQuery}". Try a different keyword.`
                  : 'No items in this category yet. Please check back soon!'
              }
            />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
              {filteredProducts.map((product) => (
                <CatalogueProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── Floating Cart Button — raised above mobile bottom nav ── */}
      {cartCount > 0 && (
        <motion.button
          initial={{ scale: 0, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          onClick={() => setShowCart(true)}
          className="fixed bottom-20 sm:bottom-6 right-3 sm:right-6 z-40 px-3.5 py-2.5 sm:px-5 sm:py-3 bg-primary text-white font-semibold rounded-2xl shadow-2xl hover:bg-primary/90 transition-all flex items-center gap-2 border border-white/20 cursor-pointer text-xs sm:text-sm active:scale-95"
        >
          <div className="relative">
            <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="absolute -top-2 -right-2 w-4 h-4 sm:w-5 sm:h-5 bg-secondary text-gray-900 font-bold text-[9px] sm:text-xs rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          </div>
          <span>₹{cartTotal.toLocaleString('en-IN')}</span>
        </motion.button>
      )}

      {/* ─── Cart Drawer ───────────────────────────────────────── */}
      <AnimatePresence>
        {showCart && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCart(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
            >
              {/* Cart header */}
              <div className="p-4 sm:p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-primary" />
                  <h3 className="font-playfair text-lg sm:text-xl font-bold text-gray-900">Your Cart</h3>
                  <span className="text-[10px] sm:text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-semibold">
                    {cartCount} {cartCount === 1 ? 'item' : 'items'}
                  </span>
                </div>
                <button
                  onClick={() => setShowCart(false)}
                  className="p-2 text-gray-400 hover:text-gray-900 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Delivery notice */}
              <div className="px-4 sm:px-6 py-2.5 bg-amber-50/70 border-b border-amber-200/50 flex items-center justify-between text-[10px] sm:text-xs text-amber-950 font-medium">
                <span className="flex items-center gap-1.5">
                  <span>📦</span>
                  <span>Standard Delivery (₹100) applied at checkout</span>
                </span>
              </div>

              {/* Cart items */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
                {cart.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 bg-gray-50/50"
                  >
                    <img
                      src={product.image || '/logo-128.webp'}
                      alt={product.name}
                      width={64}
                      height={64}
                      loading="lazy"
                      decoding="async"
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg object-cover border border-gray-100"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 text-xs sm:text-sm truncate">{product.name}</h4>
                      <p className="text-[10px] text-gray-400 capitalize mb-0.5">{product.category}</p>
                      <p className="text-xs sm:text-sm font-bold text-primary">₹{product.price.toLocaleString('en-IN')}</p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center border border-gray-200 rounded-lg bg-white overflow-hidden">
                        <button
                          onClick={() => updateQuantity(product.id, -1)}
                          className="px-2 py-1 text-gray-500 hover:bg-gray-100 text-xs font-bold min-h-[32px] cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-2 py-1 text-xs font-semibold text-gray-900 min-w-[20px] text-center">{quantity}</span>
                        <button
                          onClick={() => updateQuantity(product.id, 1)}
                          className="px-2 py-1 text-gray-500 hover:bg-gray-100 text-xs font-bold min-h-[32px] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cart footer */}
              <div className="p-4 sm:p-6 border-t border-gray-100 bg-gray-50 space-y-3">
                <div className="flex items-center justify-between text-sm sm:text-base font-bold text-gray-900">
                  <span>Subtotal</span>
                  <span className="text-primary text-lg sm:text-xl">₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <p className="text-[10px] text-gray-400">+ ₹100 standard delivery charges</p>
                <button
                  onClick={handleProceedToCheckout}
                  className="w-full min-h-[48px] bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base active:scale-[0.98]"
                >
                  <Sparkles className="w-4 h-4 text-secondary" />
                  Proceed to Checkout
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
