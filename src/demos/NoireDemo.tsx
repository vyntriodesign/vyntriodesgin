import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Heart, Menu, ShoppingBag, SlidersHorizontal, X, Check } from 'lucide-react';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';
import { DemoComponentProps, DemoShell } from './DemoShell';

interface Product {
  id: string;
  name: string;
  collection: 'Outerwear' | 'Silk Tailoring' | 'Leather' | 'Accessories';
  price: number;
  images: string[];
  fabric: string;
  description: string;
  sizes: string[];
}

const PRODUCTS: Product[] = [
  {
    id: 'n1',
    name: 'Monolith Double-Faced Wool Overcoat',
    collection: 'Outerwear',
    price: 1890,
    images: [
      '/src/assets/images/demo_noire_fashion_1796324935926.jpg',
      '/src/assets/images/project_velour_atelier_1796321670047.jpg',
    ],
    fabric: '100% Virgin Cashmere-Wool Blend · Milan',
    description:
      'Architectural drop-shoulder silhouette hand-finished with blind seams and horn buttons.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'n2',
    name: 'Ivory Mulberry Silk Draped Blouse',
    collection: 'Silk Tailoring',
    price: 740,
    images: [
      '/src/assets/images/project_velour_atelier_1796321670047.jpg',
      '/src/assets/images/demo_noire_fashion_1796324935926.jpg',
    ],
    fabric: '30-Momme Heavy Mulberry Silk',
    description:
      'Fluid high-collar tailoring engineered to layer beneath structured winter coats.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'n3',
    name: 'Obsidian Calfskin Architectural Tote',
    collection: 'Leather',
    price: 1450,
    images: [
      '/src/assets/images/demo_noire_fashion_1796324935926.jpg',
      '/src/assets/images/project_verve_spatial_1796321670046.jpg',
    ],
    fabric: 'Vegetable-Tanned Full-Grain Calfskin',
    description:
      'Minimalist gusseted carryall with brushed palladium hardware and suede interior.',
    sizes: ['One Size'],
  },
  {
    id: 'n4',
    name: 'Sculpted Merino Column Trouser',
    collection: 'Silk Tailoring',
    price: 680,
    images: [
      '/src/assets/images/project_verve_spatial_1796321670046.jpg',
      '/src/assets/images/demo_noire_fashion_1796324935926.jpg',
    ],
    fabric: 'High-Twist Japanese Merino Wool',
    description:
      'Elongated double-pleat drape offering crisp vertical movement without creasing.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'n5',
    name: 'Atelier Cashmere Evening Cape',
    collection: 'Outerwear',
    price: 1620,
    images: [
      '/src/assets/images/demo_noire_fashion_1796324935926.jpg',
      '/src/assets/images/project_velour_atelier_1796321670047.jpg',
    ],
    fabric: 'Brushed Mongolian Cashmere',
    description:
      'Unlined enveloping wrap finished with tonal leather trim along the lapel.',
    sizes: ['S/M', 'M/L'],
  },
  {
    id: 'n6',
    name: 'Brushed Brass Signet & Silk Scarf Set',
    collection: 'Accessories',
    price: 420,
    images: [
      '/src/assets/images/project_velour_atelier_1796321670047.jpg',
      '/src/assets/images/demo_noire_fashion_1796324935926.jpg',
    ],
    fabric: 'Silk Twill & Solid Cast Brass',
    description:
      'Paired studio neck scarf with hand-patinated monolithic brass clasp.',
    sizes: ['One Size'],
  },
];

const COLLECTIONS = ['All', 'Outerwear', 'Silk Tailoring', 'Leather', 'Accessories'] as const;

interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export default function NoireDemo({ isPreview = false }: DemoComponentProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [collection, setCollection] = useState<(typeof COLLECTIONS)[number]>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'asc' | 'desc'>('featured');
  const [wishlist, setWishlist] = useState<string[]>(['n1']);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [cart, setCart] = useState<CartItem[]>([
    { product: PRODUCTS[0], size: 'M', quantity: 1 },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isPreview || !rootRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.noire-hero-reveal',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: EASE_EDITORIAL }
      );
      gsap.fromTo(
        '.noire-card-reveal',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.07,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.noire-grid',
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [isPreview]);

  const filteredProducts = useMemo(() => {
    const list =
      collection === 'All'
        ? [...PRODUCTS]
        : PRODUCTS.filter((item) => item.collection === collection);
    if (sortBy === 'asc') return list.sort((a, b) => a.price - b.price);
    if (sortBy === 'desc') return list.sort((a, b) => b.price - a.price);
    return list;
  }, [collection, sortBy]);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    setActiveGalleryIdx(0);
    setSelectedSize(product.sizes[0]);
  };

  const addToBag = (product: Product, size: string) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === size
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    setSelectedProduct(null);
    setCartOpen(true);
    setCheckoutOpen(false);
    setOrderPlaced(false);
  };

  const updateQty = (id: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === id && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const bagCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.includes('@')) return;
    setOrderPlaced(true);
  };

  return (
    <DemoShell demoName="NOIRÉ Luxury Fashion" slug="noire" isPreview={isPreview}>
      <div
        ref={rootRef}
        className="min-h-screen bg-[#0B0B0C] text-[#F5F2EB] selection:bg-[#C2A878] selection:text-[#0B0B0C]"
      >
        {/* 3-Zone Editorial Luxury Header */}
        <header className="sticky top-0 z-40 border-b border-[#F5F2EB]/10 bg-[#0B0B0C]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-6 py-4">
            <a
              href="#noire-top"
              className="text-2xl font-semibold tracking-[0.18em] text-[#F5F2EB] whitespace-nowrap shrink-0"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              NOIRÉ
            </a>

            <nav className="hidden md:flex items-center gap-8 text-xs tracking-wider text-[#F5F2EB]/70">
              <a href="#noire-collection" className="hover:text-[#F5F2EB] whitespace-nowrap shrink-0">
                Collections
              </a>
              <a href="#noire-lookbook" className="hover:text-[#F5F2EB] whitespace-nowrap shrink-0">
                Lookbook
              </a>
              <a href="#noire-craft" className="hover:text-[#F5F2EB] whitespace-nowrap shrink-0">
                Atelier
              </a>
              <button
                type="button"
                onClick={() => setCollection('All')}
                className="hover:text-[#F5F2EB] whitespace-nowrap shrink-0"
              >
                Wishlist ({wishlist.length})
              </button>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="inline-flex items-center gap-2 border border-[#F5F2EB]/20 px-4 py-2 text-xs font-medium text-[#F5F2EB] transition-colors hover:border-[#C2A878] hover:text-[#C2A878] whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="tabular-nums">Bag ({bagCount})</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((p) => !p)}
                aria-label="Toggle menu"
                className="flex h-10 w-10 items-center justify-center border border-[#F5F2EB]/20 md:hidden"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="border-t border-[#F5F2EB]/10 bg-[#0B0B0C] px-6 py-4 md:hidden">
              <div className="flex flex-col gap-3 text-sm">
                <a href="#noire-collection" onClick={() => setMobileMenuOpen(false)}>
                  Collections
                </a>
                <a href="#noire-lookbook" onClick={() => setMobileMenuOpen(false)}>
                  Lookbook
                </a>
                <a href="#noire-craft" onClick={() => setMobileMenuOpen(false)}>
                  Atelier
                </a>
              </div>
            </div>
          )}
        </header>

        {/* Cinematic Split Hero */}
        <section
          id="noire-top"
          className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch gap-8 px-6 py-12 lg:grid-cols-12 lg:py-16"
        >
          <div className="flex flex-col justify-between py-4 lg:col-span-6">
            <div>
              <p className="noire-hero-reveal text-xs tracking-[0.2em] text-[#C2A878]">
                Autumn · Winter Capsule
              </p>
              <h1
                className="noire-hero-reveal mt-4 text-5xl font-medium leading-[0.98] tracking-tight text-[#F5F2EB] sm:text-7xl"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Silence Tailored in Obsidian &amp; Ivory.
              </h1>
              <p className="noire-hero-reveal mt-6 max-w-md text-sm leading-relaxed text-[#F5F2EB]/70">
                Architectural outerwear, fluid mulberry silk, and hand-finished calfskin leather
                crafted in small editions for enduring wardrobes.
              </p>
            </div>

            <div className="noire-hero-reveal mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#noire-collection"
                className="bg-[#F5F2EB] px-7 py-3.5 text-xs font-semibold tracking-wider text-[#0B0B0C] transition-colors hover:bg-[#C2A878]"
              >
                Explore Collection
              </a>
              <button
                type="button"
                onClick={() => openProduct(PRODUCTS[0])}
                className="border border-[#F5F2EB]/25 px-7 py-3.5 text-xs tracking-wider text-[#F5F2EB] transition-colors hover:border-[#F5F2EB]"
              >
                Inspect Signature Coat
              </button>
            </div>
          </div>

          <div className="noire-hero-reveal relative aspect-[3/4] max-h-[640px] w-full overflow-hidden bg-[#141416] lg:col-span-6">
            <img
              src="/src/assets/images/demo_noire_fashion_1796324935926.jpg"
              alt="NOIRÉ black tailored wool overcoat and ivory silk blouse"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/60 via-transparent to-transparent" />
          </div>
        </section>

        {/* Product Collection + Filters */}
        <section id="noire-collection" className="mx-auto max-w-[1360px] px-6 py-16">
          <div className="flex flex-col justify-between gap-6 border-b border-[#F5F2EB]/10 pb-6 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-2">
              {COLLECTIONS.map((col) => {
                const active = collection === col;
                return (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setCollection(col)}
                    className={`px-4 py-2 text-xs transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#F5F2EB] font-semibold text-[#0B0B0C]'
                        : 'border border-[#F5F2EB]/15 text-[#F5F2EB]/75 hover:border-[#F5F2EB]/40'
                    }`}
                  >
                    {col}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-xs text-[#F5F2EB]/70">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#C2A878]" aria-hidden="true" />
              <label htmlFor="noire-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="noire-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'featured' | 'asc' | 'desc')}
                className="border border-[#F5F2EB]/15 bg-[#141416] px-3 py-2 text-xs text-[#F5F2EB] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="asc">Price: Low to High</option>
                <option value="desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="noire-grid mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const wished = wishlist.includes(product.id);
              return (
                <article
                  key={product.id}
                  className="noire-card-reveal group flex flex-col bg-[#141416]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1A1A1D]">
                    <button
                      type="button"
                      onClick={() => openProduct(product)}
                      className="block h-full w-full text-left"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
                      className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center bg-[#0B0B0C]/75 text-[#F5F2EB] backdrop-blur-sm transition-colors hover:text-[#C2A878]"
                    >
                      <Heart
                        className={`h-4 w-4 ${wished ? 'fill-[#C2A878] text-[#C2A878]' : ''}`}
                      />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[11px] tracking-wider text-[#C2A878]">
                        {product.collection}
                      </p>
                      <h2
                        className="mt-1.5 text-xl font-medium text-[#F5F2EB]"
                        style={{ fontFamily: 'var(--font-editorial)' }}
                      >
                        {product.name}
                      </h2>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#F5F2EB]/10 pt-4">
                      <span className="font-mono text-sm text-[#F5F2EB] tabular-nums">
                        ${product.price.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => openProduct(product)}
                        className="text-xs font-medium tracking-wider text-[#F5F2EB]/80 underline-offset-4 hover:text-[#C2A878] hover:underline"
                      >
                        Select Size
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Lookbook & Craftsmanship Band */}
        <section
          id="noire-lookbook"
          className="border-t border-[#F5F2EB]/10 bg-[#111113] px-6 py-20"
        >
          <div
            id="noire-craft"
            className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 lg:grid-cols-12"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#1A1A1D] lg:col-span-6">
              <img
                src="/src/assets/images/project_velour_atelier_1796321670047.jpg"
                alt="NOIRÉ Parisian botanical atelier presentation"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-5 lg:col-span-6">
              <p className="text-xs tracking-[0.2em] text-[#C2A878]">The Paris Atelier</p>
              <h2
                className="text-4xl font-medium leading-tight text-[#F5F2EB] sm:text-5xl"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Tailored Without Compromise.
              </h2>
              <p className="text-sm leading-relaxed text-[#F5F2EB]/70">
                Each NOIRÉ silhouette is drafted in small runs using traceable European textiles,
                paired with natural horn buttons and raw silk linings engineered to outlast trends.
              </p>
              <div className="grid grid-cols-2 gap-6 border-t border-[#F5F2EB]/10 pt-6 text-xs">
                <div>
                  <p className="font-mono text-lg text-[#F5F2EB] tabular-nums">140 hrs</p>
                  <p className="mt-1 text-[#F5F2EB]/60">Pattern &amp; hand-basting per coat</p>
                </div>
                <div>
                  <p className="font-mono text-lg text-[#F5F2EB] tabular-nums">100%</p>
                  <p className="mt-1 text-[#F5F2EB]/60">Traceable wool &amp; mulberry silk</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-[#F5F2EB]/10 px-6 py-8 text-xs text-[#F5F2EB]/55">
          <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-4 sm:flex-row">
            <span>NOIRÉ Maison · Fictional Concept Showcase by Vyntrio Design</span>
            <span>Paris · Bengaluru · Tokyo</span>
          </div>
        </footer>

        {/* Product Detail Modal */}
        {selectedProduct && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-[#F5F2EB]/15 bg-[#141416] md:grid-cols-12"
            >
              <div className="flex flex-col bg-[#0B0B0C] md:col-span-6">
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={selectedProduct.images[activeGalleryIdx]}
                    alt={selectedProduct.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 p-3">
                  {selectedProduct.images.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveGalleryIdx(i)}
                      className={`aspect-[4/3] overflow-hidden border ${
                        activeGalleryIdx === i ? 'border-[#C2A878]' : 'border-transparent opacity-60'
                      }`}
                    >
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between p-7 md:col-span-6">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs tracking-wider text-[#C2A878]">
                        {selectedProduct.collection}
                      </p>
                      <h3
                        className="mt-1 text-3xl font-medium text-[#F5F2EB]"
                        style={{ fontFamily: 'var(--font-editorial)' }}
                      >
                        {selectedProduct.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(null)}
                      aria-label="Close detail"
                      className="p-1 text-[#F5F2EB]/70 hover:text-white"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <p className="mt-3 font-mono text-lg text-[#F5F2EB] tabular-nums">
                    ${selectedProduct.price.toLocaleString()}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#F5F2EB]/75">
                    {selectedProduct.description}
                  </p>
                  <p className="mt-3 text-xs text-[#F5F2EB]/55">{selectedProduct.fabric}</p>

                  <div className="mt-6">
                    <p className="text-xs text-[#F5F2EB]/70">Select Size</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {selectedProduct.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`px-4 py-2 text-xs font-medium ${
                            selectedSize === size
                              ? 'bg-[#F5F2EB] text-[#0B0B0C]'
                              : 'border border-[#F5F2EB]/20 text-[#F5F2EB]'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex gap-3">
                  <button
                    type="button"
                    onClick={() => addToBag(selectedProduct, selectedSize)}
                    className="flex-1 bg-[#F5F2EB] py-3.5 text-xs font-semibold tracking-wider text-[#0B0B0C] hover:bg-[#C2A878]"
                  >
                    Add to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(selectedProduct.id)}
                    aria-label="Toggle wishlist"
                    className="border border-[#F5F2EB]/25 px-4 text-[#F5F2EB] hover:border-[#C2A878]"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        wishlist.includes(selectedProduct.id) ? 'fill-[#C2A878] text-[#C2A878]' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Shopping Bag & Demo Checkout Drawer */}
        {cartOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col justify-between border-l border-[#F5F2EB]/15 bg-[#121214] p-6"
            >
              <div className="flex items-center justify-between border-b border-[#F5F2EB]/10 pb-4">
                <h3
                  className="text-2xl font-medium text-[#F5F2EB]"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  {checkoutOpen ? 'Demo Checkout' : `Shopping Bag (${bagCount})`}
                </h3>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close bag"
                  className="p-1 text-[#F5F2EB]/70 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {orderPlaced ? (
                <div className="my-auto space-y-4 text-center">
                  <Check className="mx-auto h-10 w-10 text-[#C2A878]" />
                  <h4
                    className="text-2xl font-medium text-[#F5F2EB]"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    Demo Order #NR-4092 Previewed
                  </h4>
                  <p className="text-xs leading-relaxed text-[#F5F2EB]/65">
                    Thank you, {customerName}. No payment was processed—this demonstrates NOIRÉ&apos;s
                    responsive checkout flow.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      setCheckoutOpen(false);
                      setOrderPlaced(false);
                    }}
                    className="w-full bg-[#F5F2EB] py-3 text-xs font-semibold text-[#0B0B0C]"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : checkoutOpen ? (
                <form onSubmit={handleCheckout} className="my-6 flex flex-1 flex-col justify-between">
                  <div className="space-y-4">
                    <p className="text-xs text-[#C2A878]">
                      Simulated Concept Checkout · No real charge
                    </p>
                    <div>
                      <label className="block text-xs text-[#F5F2EB]/70">Full Name</label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Clara Vance"
                        className="mt-1.5 w-full border border-[#F5F2EB]/20 bg-[#0B0B0C] px-3.5 py-2.5 text-sm text-[#F5F2EB] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#F5F2EB]/70">Email</label>
                      <input
                        type="email"
                        required
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="clara@example.com"
                        className="mt-1.5 w-full border border-[#F5F2EB]/20 bg-[#0B0B0C] px-3.5 py-2.5 text-sm text-[#F5F2EB] focus:outline-none"
                      />
                    </div>
                    <div className="border-t border-[#F5F2EB]/10 pt-4 text-xs">
                      <div className="flex justify-between text-[#F5F2EB]/70">
                        <span>Complimentary Courier</span>
                        <span>$0</span>
                      </div>
                      <div className="mt-2 flex justify-between font-mono text-sm text-[#F5F2EB] tabular-nums">
                        <span>Total</span>
                        <span>${subtotal.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setCheckoutOpen(false)}
                      className="w-1/3 border border-[#F5F2EB]/20 py-3 text-xs text-[#F5F2EB]"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 bg-[#F5F2EB] py-3 text-xs font-semibold text-[#0B0B0C]"
                    >
                      Complete Demo Order
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="flex-1 space-y-4 overflow-y-auto py-4">
                    {cart.length === 0 ? (
                      <p className="py-12 text-center text-xs text-[#F5F2EB]/60">
                        Your shopping bag is currently empty.
                      </p>
                    ) : (
                      cart.map((item) => (
                        <div
                          key={`${item.product.id}-${item.size}`}
                          className="flex gap-4 border-b border-[#F5F2EB]/10 pb-4"
                        >
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="h-20 w-16 object-cover"
                          />
                          <div className="flex flex-1 flex-col justify-between">
                            <div>
                              <p className="text-xs font-medium text-[#F5F2EB]">
                                {item.product.name}
                              </p>
                              <p className="mt-0.5 text-[11px] text-[#F5F2EB]/60">
                                Size: {item.size}
                              </p>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center border border-[#F5F2EB]/20 text-xs">
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.product.id, item.size, -1)}
                                  className="px-2 py-0.5"
                                >
                                  -
                                </button>
                                <span className="px-2 tabular-nums">{item.quantity}</span>
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.product.id, item.size, 1)}
                                  className="px-2 py-0.5"
                                >
                                  +
                                </button>
                              </div>
                              <span className="font-mono text-xs tabular-nums">
                                ${(item.product.price * item.quantity).toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {cart.length > 0 && (
                    <div className="border-t border-[#F5F2EB]/10 pt-4">
                      <div className="flex justify-between font-mono text-sm text-[#F5F2EB] tabular-nums">
                        <span>Subtotal</span>
                        <span>${subtotal.toLocaleString()}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCheckoutOpen(true)}
                        className="mt-4 w-full bg-[#F5F2EB] py-3.5 text-xs font-semibold tracking-wider text-[#0B0B0C] hover:bg-[#C2A878]"
                      >
                        Proceed to Demo Checkout
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </DemoShell>
  );
}
