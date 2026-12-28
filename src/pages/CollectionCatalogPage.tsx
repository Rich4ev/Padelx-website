import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Search, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import { COLLECTIONS, PRODUCTS, Product, ProductVariant } from '../data/catalogData';
import { formatZAR } from '../data/padelxData';
import { SafeImage } from '../components/SafeImage';
import { AppLink } from '../lib/router';
import { useCart } from '../lib/cartContext';

interface CollectionCatalogPageProps {
  slug: string;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name';

export const CollectionCatalogPage: React.FC<CollectionCatalogPageProps> = ({ slug }) => {
  const { addItem } = useCart();
  const collection = COLLECTIONS.find((c) => c.slug === slug) || COLLECTIONS[0];

  const baseProducts = useMemo(() => {
    if (collection.filterType === 'category') {
      return PRODUCTS.filter((p) => p.category === collection.filterValue);
    }
    if (collection.filterType === 'brand') {
      return PRODUCTS.filter((p) => p.brand === collection.filterValue);
    }
    return PRODUCTS;
  }, [collection]);

  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState<string>('');
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);

  // Reset filters when navigating between collections
  useEffect(() => {
    setSelectedBrand('All');
    setSelectedLevel('All');
    setInStockOnly(false);
    setSearchQuery('');
    setSortBy('featured');
    setActiveProduct(null);
  }, [slug]);

  // Close Quick View on Escape
  useEffect(() => {
    if (!activeProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProduct]);

  const openQuickView = (product: Product) => {
    const defaultVariant =
      product.variants.find((v) => v.inventoryQty > 0) || product.variants[0] || null;
    setActiveProduct(product);
    setSelectedVariant(defaultVariant);
    setActiveImage(defaultVariant?.image || product.image || product.images[0] || '');
  };

  const handleSelectVariant = (variant: ProductVariant) => {
    setSelectedVariant(variant);
    if (variant.image) {
      setActiveImage(variant.image);
    }
  };

  const availableBrands = useMemo(() => {
    const set = new Set(baseProducts.map((p) => p.brand));
    return ['All', ...Array.from(set)];
  }, [baseProducts]);

  const availableLevels = useMemo(() => {
    const set = new Set(baseProducts.map((p) => p.level));
    return ['All', ...Array.from(set)];
  }, [baseProducts]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = baseProducts.filter((p) => {
      if (inStockOnly && !p.inStock) return false;
      if (selectedBrand !== 'All' && p.brand !== selectedBrand) return false;
      if (selectedLevel !== 'All' && p.level !== selectedLevel) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.brand.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'name') return [...list].sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [baseProducts, selectedBrand, selectedLevel, inStockOnly, searchQuery, sortBy]);

  const activePrice = selectedVariant?.price ?? activeProduct?.price ?? 0;
  const activeCompareAt = selectedVariant?.compareAtPrice ?? activeProduct?.compareAtPrice;
  const activeQty = selectedVariant?.inventoryQty ?? activeProduct?.totalStock ?? 0;
  const activeInStock = activeQty > 0;
  const galleryImages = useMemo(() => {
    if (!activeProduct) return [];
    const unique = new Set<string>(activeProduct.images);
    activeProduct.variants.forEach((v) => {
      if (v.image) unique.add(v.image);
    });
    if (activeProduct.image) unique.add(activeProduct.image);
    return Array.from(unique).filter(Boolean);
  }, [activeProduct]);

  const activeSpecEntries = useMemo(() => {
    if (!activeProduct) return [];
    const entries: Array<[string, string]> = [];
    if (activeProduct.specs) {
      Object.entries(activeProduct.specs).forEach(([k, v]) => {
        if (v) entries.push([k, v]);
      });
    }
    if (!entries.some(([k]) => k.toLowerCase() === 'level')) {
      entries.push(['Level', activeProduct.level]);
    }
    if (activeProduct.shape && !entries.some(([k]) => k.toLowerCase() === 'shape')) {
      entries.push(['Shape', activeProduct.shape]);
    }
    if (activeProduct.weight && !entries.some(([k]) => k.toLowerCase() === 'weight')) {
      entries.push(['Weight', activeProduct.weight]);
    }
    return entries.slice(0, 8);
  }, [activeProduct]);

  return (
    <div className="w-full">
      {/* Header Banner */}
      <section className="bg-[#FAFBFB] border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-10">
          <AppLink
            to="/collections"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#111315] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Collections
          </AppLink>

          <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0A5FA8]">
                  {collection.eyebrow}
                </span>
                {collection.badge && (
                  <span className="text-[10px] font-semibold uppercase tracking-[0.06em] px-2.5 py-0.5 rounded-full bg-[#D4FA53] text-[#111315]">
                    {collection.badge}
                  </span>
                )}
              </div>
              <h1 className="mt-2 text-[32px] sm:text-[44px] font-medium tracking-[-0.03em] leading-[1.08] text-[#111315]">
                {collection.title}
              </h1>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">{collection.description}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {COLLECTIONS.filter((c) => c.slug !== slug)
                .slice(0, 4)
                .map((c) => (
                  <AppLink
                    key={c.slug}
                    to={`/collections/${c.slug}`}
                    className="rounded-full bg-white hover:bg-[#111315] hover:text-[#D4FA53] border border-slate-200 px-3.5 py-1.5 text-[11px] font-semibold text-[#111315] transition-colors whitespace-nowrap"
                  >
                    {c.title}
                  </AppLink>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Toolbar */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 pb-4">
        <div className="rounded-[20px] bg-[#F5F6F7] p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${collection.title.toLowerCase()}...`}
              className="w-full rounded-full bg-white border border-slate-200 pl-10 pr-4 py-2 text-xs text-[#111315] placeholder:text-slate-400 focus:outline-none focus:border-[#0A5FA8]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setInStockOnly((v) => !v)}
              aria-pressed={inStockOnly}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                inStockOnly
                  ? 'bg-[#111315] border-[#111315] text-[#D4FA53]'
                  : 'bg-white border-slate-200 text-[#111315] hover:border-slate-300'
              }`}
            >
              {inStockOnly && <Check className="w-3.5 h-3.5" />}
              In Stock Only
            </button>

            {availableBrands.length > 2 && (
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3 py-1.5 text-xs">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  aria-label="Filter by brand"
                  className="bg-transparent text-xs font-medium text-[#111315] focus:outline-none cursor-pointer"
                >
                  {availableBrands.map((b) => (
                    <option key={b} value={b}>
                      {b === 'All' ? 'All Brands' : b}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {availableLevels.length > 2 && (
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3 py-1.5 text-xs">
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  aria-label="Filter by player level"
                  className="bg-transparent text-xs font-medium text-[#111315] focus:outline-none cursor-pointer"
                >
                  {availableLevels.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl === 'All' ? 'All Levels' : lvl}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3 py-1.5 text-xs">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="bg-transparent text-xs font-medium text-[#111315] focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Alphabetical</option>
              </select>
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs text-slate-500 tabular-nums">
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
        </p>
      </section>

      {/* Product Grid */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-16">
        {filteredProducts.length === 0 ? (
          <div className="rounded-[24px] bg-[#F5F6F7] p-12 text-center">
            <p className="text-sm font-medium text-[#111315]">No products match your filters.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedBrand('All');
                setSelectedLevel('All');
                setInStockOnly(false);
                setSearchQuery('');
              }}
              className="mt-4 rounded-full bg-[#111315] text-[#D4FA53] text-xs font-semibold uppercase tracking-[0.08em] px-5 py-2.5 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProducts.map((product) => {
              const hasVariants = product.variants.length > 1;
              return (
                <article
                  key={product.id}
                  className="group rounded-[24px] bg-white border border-slate-100 overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300"
                >
                  <button
                    type="button"
                    onClick={() => openQuickView(product)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAFBFB] p-5 text-left cursor-pointer border-b border-slate-100"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.title}
                      fallbackLabel={product.brand}
                      className={`w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 mix-blend-multiply ${
                        !product.inStock ? 'opacity-55 grayscale-[30%]' : ''
                      }`}
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full bg-[#111315]/85 text-white">
                        {product.brand}
                      </span>
                      {product.badge && (
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-[0.06em] px-2.5 py-1 rounded-full ${
                            !product.inStock
                              ? 'bg-slate-200 text-slate-700'
                              : 'bg-[#D4FA53] text-[#111315]'
                          }`}
                        >
                          {product.badge}
                        </span>
                      )}
                    </div>
                    {product.images.length > 1 && (
                      <span className="absolute bottom-2.5 right-3 text-[10px] font-medium text-slate-500 bg-white/90 border border-slate-200/80 rounded-full px-2 py-0.5 tabular-nums">
                        {product.images.length} photos
                      </span>
                    )}
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-medium text-slate-500">
                        <span>{product.level}</span>
                        {product.shape && (
                          <>
                            <span aria-hidden="true">•</span>
                            <span>{product.shape}</span>
                          </>
                        )}
                        {product.weight && (
                          <>
                            <span aria-hidden="true">•</span>
                            <span className="tabular-nums">{product.weight}</span>
                          </>
                        )}
                      </div>
                      <h2 className="mt-1.5 text-base font-semibold tracking-tight text-[#111315]">
                        <button
                          type="button"
                          onClick={() => openQuickView(product)}
                          className="text-left hover:text-[#0A5FA8] transition-colors cursor-pointer"
                        >
                          {product.title}
                        </button>
                      </h2>
                      <p className="mt-1.5 text-xs text-slate-500 leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                      <p className="mt-2.5 text-[11px] font-medium tabular-nums">
                        {!product.inStock ? (
                          <span className="text-slate-400">Out of stock</span>
                        ) : product.totalStock === 1 ? (
                          <span className="text-amber-600">Only 1 left in stock</span>
                        ) : (
                          <span className="text-emerald-700">
                            In stock ({product.totalStock})
                            {hasVariants ? ` · ${product.variants.length} options` : ''}
                          </span>
                        )}
                      </p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-base font-semibold text-[#111315] tabular-nums">
                          {formatZAR(product.price)}
                        </p>
                        {product.compareAtPrice && product.compareAtPrice > product.price && (
                          <p className="text-[11px] text-slate-400 line-through tabular-nums">
                            {formatZAR(product.compareAtPrice)}
                          </p>
                        )}
                      </div>

                      {!product.inStock ? (
                        <button
                          type="button"
                          onClick={() => openQuickView(product)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-semibold uppercase tracking-[0.06em] px-4 py-2.5 transition-colors cursor-pointer"
                        >
                          Sold Out
                        </button>
                      ) : hasVariants ? (
                        <button
                          type="button"
                          onClick={() => openQuickView(product)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#111315] hover:bg-[#D4FA53] text-white hover:text-[#111315] text-[11px] font-semibold uppercase tracking-[0.06em] px-4 py-2.5 transition-colors cursor-pointer"
                        >
                          Select Option
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addItem(product)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#111315] hover:bg-[#D4FA53] text-white hover:text-[#111315] text-[11px] font-semibold uppercase tracking-[0.06em] px-4 py-2.5 transition-colors cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Add to Bag
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Quick View Modal */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#111315]/55 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeProduct.title}
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="bg-white rounded-[28px] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl grid grid-cols-1 md:grid-cols-12 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProduct(null)}
              aria-label="Close product view"
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/95 hover:bg-slate-200 border border-slate-200 flex items-center justify-center text-[#111315] cursor-pointer shadow-sm"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-6 bg-[#FAFBFB] p-6 flex flex-col justify-between gap-4 border-b md:border-b-0 md:border-r border-slate-100">
              <div className="aspect-square w-full flex items-center justify-center rounded-2xl bg-white p-4 border border-slate-100">
                <SafeImage
                  src={activeImage || activeProduct.image}
                  alt={activeProduct.title}
                  fallbackLabel={activeProduct.brand}
                  loading="eager"
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>

              {galleryImages.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {galleryImages.map((imgUrl, idx) => {
                    const selected = (activeImage || activeProduct.image) === imgUrl;
                    return (
                      <button
                        key={imgUrl}
                        type="button"
                        onClick={() => setActiveImage(imgUrl)}
                        aria-label={`View image ${idx + 1}`}
                        className={`w-16 h-16 shrink-0 rounded-xl bg-white p-1.5 border transition-all cursor-pointer ${
                          selected
                            ? 'border-[#111315] ring-2 ring-[#D4FA53]'
                            : 'border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        <SafeImage
                          src={imgUrl}
                          alt={`${activeProduct.title} view ${idx + 1}`}
                          fallbackLabel=""
                          className="w-full h-full object-contain mix-blend-multiply"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="md:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap gap-1.5 pr-8">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full bg-[#F5F6F7] text-[#111315]">
                    {activeProduct.brand}
                  </span>
                  {activeProduct.badge && (
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.06em] px-2.5 py-1 rounded-full ${
                        !activeInStock
                          ? 'bg-slate-200 text-slate-700'
                          : 'bg-[#D4FA53] text-[#111315]'
                      }`}
                    >
                      {activeProduct.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#111315]">
                  {activeProduct.title}
                </h3>

                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="text-xl font-semibold text-[#111315] tabular-nums">
                    {formatZAR(activePrice)}
                  </span>
                  {activeCompareAt && activeCompareAt > activePrice && (
                    <span className="text-xs text-slate-400 line-through tabular-nums">
                      {formatZAR(activeCompareAt)}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                  {activeProduct.description}
                </p>

                {activeProduct.variants.length > 1 && (
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                      {activeProduct.optionName || 'Option'}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeProduct.variants.map((variant) => {
                        const isSelected = selectedVariant?.label === variant.label;
                        const soldOut = variant.inventoryQty <= 0;
                        return (
                          <button
                            key={variant.label}
                            type="button"
                            disabled={soldOut}
                            onClick={() => handleSelectVariant(variant)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#111315] border-[#111315] text-[#D4FA53]'
                                : soldOut
                                  ? 'bg-slate-50 border-slate-200 text-slate-400 line-through cursor-not-allowed'
                                  : 'bg-white border-slate-200 text-[#111315] hover:border-[#111315]'
                            }`}
                          >
                            <span className="capitalize">{variant.label}</span>
                            {!soldOut && (
                              <span className="text-[10px] opacity-75 tabular-nums">
                                ({variant.inventoryQty})
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <dl className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-x-3 gap-y-2.5 text-xs">
                  {activeSpecEntries.map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-slate-400 text-[10px] uppercase tracking-wider">
                        {label}
                      </dt>
                      <dd className="font-medium text-[#111315] mt-0.5 leading-snug">{value}</dd>
                    </div>
                  ))}
                  <div>
                    <dt className="text-slate-400 text-[10px] uppercase tracking-wider">
                      Availability
                    </dt>
                    <dd
                      className={`font-medium mt-0.5 tabular-nums ${
                        !activeInStock
                          ? 'text-slate-400'
                          : activeQty === 1
                            ? 'text-amber-600'
                            : 'text-emerald-700'
                      }`}
                    >
                      {!activeInStock
                        ? 'Out of stock'
                        : activeQty === 1
                          ? 'Only 1 left'
                          : `In stock (${activeQty})`}
                    </dd>
                  </div>
                  {selectedVariant?.sku && (
                    <div>
                      <dt className="text-slate-400 text-[10px] uppercase tracking-wider">SKU</dt>
                      <dd className="font-medium text-slate-600 mt-0.5 tabular-nums">
                        {selectedVariant.sku}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="mt-6 space-y-2">
                <button
                  type="button"
                  disabled={!activeInStock}
                  onClick={() => {
                    if (!activeInStock) return;
                    addItem(activeProduct, selectedVariant || undefined);
                    setActiveProduct(null);
                  }}
                  className={`w-full rounded-full text-xs font-semibold uppercase tracking-[0.08em] py-3 transition-colors ${
                    activeInStock
                      ? 'bg-[#D4FA53] hover:bg-[#C3EC3D] text-[#111315] cursor-pointer'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {activeInStock ? 'Add to Bag' : 'Out of Stock'}
                </button>
                <a
                  href={activeProduct.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center rounded-full bg-[#F5F6F7] hover:bg-slate-200 text-[#111315] text-[11px] font-semibold py-2.5 transition-colors"
                >
                  View on padelx.co.za ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
