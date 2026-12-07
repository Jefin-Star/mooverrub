import React, { useMemo, useState } from 'react';
import { Check, ArrowUpRight, Search, X } from 'lucide-react';
import {
  FlooringProduct,
  PRODUCT_CATEGORIES,
  ProductCategory,
  PRODUCTS,
} from '../data/products';
import { SurfaceProfileGraphic } from './SurfaceProfileGraphic';

interface ProductCatalogProps {
  activeCategory: ProductCategory;
  onCategoryChange: (category: ProductCategory) => void;
  selectedProductNames: string[];
  onSelectForQuote: (productName: string) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  activeCategory,
  onCategoryChange,
  selectedProductNames,
  onSelectForQuote,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'All' || product.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.thicknesses.toLowerCase().includes(q) ||
        product.features.some((f) => f.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="products"
      className="border-b border-[#DDE5E9] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#0E7A84] uppercase">
              Product Catalog
            </p>
            <h2
              className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0D2B3B] sm:text-3xl lg:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              11 specialized rubber &amp; entrance flooring systems.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#4A6572]">
            Filter by application or select any product directly to pre-fill your custom
            quote request.
          </p>
        </div>

        {/* Interactive filter bar & search */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-y border-[#DDE5E9] py-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Filter flooring products by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'All'
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`min-h-10 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA3AE] ${
                    isActive
                      ? 'bg-[#133C50] text-white'
                      : 'bg-[#F7F9FA] text-[#334E5E] hover:bg-[#EAEFF2] hover:text-[#0D2B3B]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5A7382]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mat, thickness, or use..."
              aria-label="Search flooring products"
              className="h-10 w-full rounded-lg border border-[#DDE5E9] bg-[#F7F9FA] pr-9 pl-9 text-sm text-[#0D2B3B] placeholder:text-[#5A7382] focus:border-[#1AA3AE] focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#5A7382] hover:text-[#0D2B3B] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 rounded-xl border border-[#DDE5E9] bg-[#F7F9FA] px-6 py-12 text-center">
            <p className="font-display text-lg font-semibold text-[#0D2B3B]">
              No matching flooring products found
            </p>
            <p className="mt-2 text-sm text-[#4A6572]">
              Try clearing your search query or viewing all 11 Mooverrub flooring lines.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex min-h-10 items-center rounded-lg bg-[#133C50] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0D2B3B] cursor-pointer"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isSelected={selectedProductNames.includes(product.name)}
                hasImageError={Boolean(failedImages[product.id])}
                onImageError={() => handleImageError(product.id)}
                onSelectForQuote={() => onSelectForQuote(product.name)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

interface ProductCardProps {
  product: FlooringProduct;
  isSelected: boolean;
  hasImageError: boolean;
  onImageError: () => void;
  onSelectForQuote: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isSelected,
  hasImageError,
  onImageError,
  onSelectForQuote,
}) => {
  const showPhoto = Boolean(product.image) && !hasImageError;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#DDE5E9] bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#286688]/60">
      {/* Uniform 4:3 visual media header */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#DDE5E9] bg-[#EEF3F5]">
        {showPhoto ? (
          <img
            src={product.image}
            alt={`${product.name} by Mooverrub`}
            referrerPolicy="no-referrer"
            onError={onImageError}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <SurfaceProfileGraphic
            profileType={product.profileType}
            surfaceCode={product.surfaceCode}
            thicknesses={product.thicknesses}
          />
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          {/* Unboxed clean metadata with typographic separator */}
          <div className="flex items-center gap-2 text-xs text-[#4A6572]">
            <span className="font-medium text-[#0E7A84]">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{product.surfaceCode}</span>
          </div>

          <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#0D2B3B]">
            {product.name}
          </h3>

          {/* Structured Sizes & Thicknesses */}
          <dl className="mt-4 space-y-2.5 border-y border-[#DDE5E9] py-3.5 text-sm">
            <div>
              <dt className="text-xs font-semibold text-[#5A7382]">Sizes</dt>
              <dd className="mt-0.5 text-[#0D2B3B]">{product.sizes}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[#5A7382]">Thicknesses</dt>
              <dd className="mt-0.5 font-mono text-xs font-medium text-[#133C50] tabular-nums sm:text-sm">
                {product.thicknesses}
              </dd>
            </div>
          </dl>

          {/* Key Features */}
          <div className="mt-4">
            <p className="text-xs font-semibold text-[#5A7382]">Key Features</p>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#334E5E]">
              {product.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-px w-2.5 shrink-0 bg-[#1AA3AE]"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-6 pt-2">
          <button
            type="button"
            onClick={onSelectForQuote}
            className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA3AE] ${
              isSelected
                ? 'border border-[#0E7A84] bg-[#0E7A84]/10 text-[#0E7A84] hover:bg-[#0E7A84]/15'
                : 'bg-[#133C50] text-white hover:bg-[#0D2B3B]'
            }`}
          >
            {isSelected ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Selected for Quote — Go to Form</span>
              </>
            ) : (
              <>
                <span>Select for Quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
