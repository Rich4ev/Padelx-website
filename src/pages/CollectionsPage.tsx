import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/catalogData';
import { SafeImage } from '../components/SafeImage';
import { AppLink } from '../lib/router';

export const CollectionsPage: React.FC = () => {
  const getStats = (slug: string) => {
    const col = COLLECTIONS.find((c) => c.slug === slug);
    if (!col) return { total: 0, inStock: 0 };
    const matched =
      col.filterType === 'category'
        ? PRODUCTS.filter((p) => p.category === col.filterValue)
        : col.filterType === 'brand'
          ? PRODUCTS.filter((p) => p.brand === col.filterValue)
          : PRODUCTS;
    return {
      total: matched.length,
      inStock: matched.filter((p) => p.inStock).length,
    };
  };

  return (
    <div className="w-full">
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A5FA8]">
              Online Pro Shop
            </p>
            <h1 className="mt-2 text-[34px] sm:text-[46px] font-medium tracking-[-0.03em] leading-[1.08] text-[#111315]">
              All Collections
            </h1>
            <p className="mt-3 text-sm text-slate-500 max-w-xl leading-relaxed">
              Explore {PRODUCTS.length} official padel rackets, bags, grips, and accessories from the
              world&apos;s top brands — available online and in-store at Somerset Crossing, Somerset West.
            </p>
          </div>
          <AppLink
            to="/collections/rackets"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#111315] hover:bg-[#23272b] text-white text-[11px] font-semibold tracking-[0.08em] uppercase pl-5 pr-2 py-2 transition-all hover:-translate-y-0.5 self-start md:self-auto whitespace-nowrap"
          >
            <span>Browse All Rackets</span>
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#D4FA53] text-[#111315]">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </AppLink>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COLLECTIONS.map((col) => {
            const { total, inStock } = getStats(col.slug);
            const isStudioCutout = Boolean(col.isProductPhoto);

            if (isStudioCutout) {
              return (
                <AppLink
                  key={col.slug}
                  to={`/collections/${col.slug}`}
                  className="group relative rounded-[24px] overflow-hidden bg-white border border-slate-100 min-h-[330px] flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative flex-1 bg-[#FAFBFB] p-6 pt-12 flex items-center justify-center min-h-[205px]">
                    <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.1em] px-3 py-1 rounded-full bg-[#F1F3F5] text-[#111315]">
                        {col.eyebrow}
                      </span>
                      {col.badge && (
                        <span className="text-[10px] font-semibold uppercase tracking-[0.06em] px-2.5 py-1 rounded-full bg-[#D4FA53] text-[#111315]">
                          {col.badge}
                        </span>
                      )}
                    </div>
                    <SafeImage
                      src={col.image}
                      alt={`${col.title} at PadelX South Africa`}
                      fallbackLabel={col.title}
                      className="w-full h-44 object-contain transition-transform duration-500 group-hover:scale-105 mix-blend-multiply"
                    />
                  </div>

                  <div className="p-5 bg-white border-t border-slate-100">
                    <div className="flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="text-xl font-medium tracking-tight text-[#111315]">
                          {col.title}
                        </h2>
                        <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                          {col.description}
                        </p>
                      </div>
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#111315] text-white group-hover:bg-[#D4FA53] group-hover:text-[#111315] transition-colors shrink-0">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="mt-3 text-[11px] font-medium text-[#0A5FA8] tabular-nums">
                      {total} {total === 1 ? 'item' : 'items'}
                      {inStock < total ? ` · ${inStock} in stock` : ' · all in stock'}
                    </p>
                  </div>
                </AppLink>
              );
            }

            return (
              <AppLink
                key={col.slug}
                to={`/collections/${col.slug}`}
                className="group relative rounded-[24px] overflow-hidden bg-[#111315] min-h-[330px] flex flex-col justify-between p-6 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <SafeImage
                  src={col.image}
                  alt={`${col.title} at PadelX South Africa`}
                  fallbackLabel={col.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(17,19,21,0.32) 0%, rgba(17,19,21,0.18) 40%, rgba(17,19,21,0.88) 100%)',
                  }}
                />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.1em] px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white">
                    {col.eyebrow}
                  </span>
                  {col.badge && (
                    <span className="text-[10px] font-semibold uppercase tracking-[0.06em] px-2.5 py-1 rounded-full bg-[#D4FA53] text-[#111315]">
                      {col.badge}
                    </span>
                  )}
                </div>

                <div className="relative z-10">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h2 className="text-2xl font-medium tracking-tight text-white">
                        {col.title}
                      </h2>
                      <p className="mt-1.5 text-xs text-white/80 line-clamp-2 leading-relaxed">
                        {col.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white text-[#111315] group-hover:bg-[#D4FA53] transition-colors shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-[11px] font-medium text-[#D4FA53] tabular-nums">
                    {total} {total === 1 ? 'item' : 'items'}
                    {inStock < total ? ` · ${inStock} in stock` : ' · all in stock'}
                  </p>
                </div>
              </AppLink>
            );
          })}
        </div>
      </section>
    </div>
  );
};
