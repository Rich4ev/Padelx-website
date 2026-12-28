import React, { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../lib/cartContext';
import { CLUB_INFO, formatZAR } from '../data/padelxData';
import { SafeImage } from './SafeImage';
import { AppLink } from '../lib/router';

export const CartDrawer: React.FC = () => {
  const { items, isOpen, subtotal, closeCart, updateQty, removeItem, clearCart } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111315]/55 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={closeCart}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#111315]" />
            <h2 className="text-lg font-semibold tracking-tight text-[#111315]">Your Bag</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-2xl bg-[#F5F6F7] flex items-center justify-center text-slate-400 mb-3">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="text-sm font-medium text-[#111315]">Your bag is empty</p>
              <p className="text-xs text-slate-500 mt-1 max-w-xs">
                Browse rackets, bags, grips, and accessories from HEAD, Adidas, Bullpadel, Babolat, NOX, Outer Armour, and 4on.
              </p>
              <AppLink
                to="/collections/rackets"
                onClick={closeCart}
                className="mt-5 inline-flex items-center justify-center rounded-full bg-[#111315] hover:bg-[#23272b] text-[#D4FA53] text-[11px] font-semibold uppercase tracking-[0.08em] px-5 py-2.5 transition-colors"
              >
                Shop Rackets
              </AppLink>
            </div>
          ) : (
            items.map((item) => {
              const { key, product, variantLabel, unitPrice, image, maxQty, quantity } = item;
              const atMax = typeof maxQty === 'number' && maxQty > 0 && quantity >= maxQty;
              return (
                <div
                  key={key}
                  className="flex gap-3.5 p-3 rounded-2xl bg-[#F5F6F7] border border-slate-100"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-white p-1.5 border border-slate-100">
                    <SafeImage
                      src={image}
                      alt={product.title}
                      fallbackLabel={product.brand}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-semibold text-[#111315] leading-snug line-clamp-2">
                          {product.title}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeItem(key)}
                          aria-label={`Remove ${product.title}`}
                          className="text-slate-400 hover:text-red-500 cursor-pointer shrink-0 p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {product.brand}
                        {variantLabel ? ` · ${variantLabel}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="inline-flex items-center rounded-full bg-white border border-slate-200 px-1 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQty(key, quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-6 h-6 rounded-full hover:bg-slate-100 flex items-center justify-center text-[#111315] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          disabled={atMax}
                          onClick={() => updateQty(key, quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-6 h-6 rounded-full hover:bg-slate-100 flex items-center justify-center text-[#111315] cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="text-xs font-semibold text-[#111315] tabular-nums">
                        {formatZAR(unitPrice * quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-slate-100 bg-[#FAFBFB] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Subtotal</span>
              <span className="font-semibold text-[#111315] tabular-nums">
                {formatZAR(subtotal)}
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Free pickup at Somerset Crossing, Somerset West. Complete orders directly on padelx.co.za.
            </p>
            <a
              href={CLUB_INFO.collectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center rounded-full bg-[#D4FA53] hover:bg-[#C3EC3D] text-[#111315] text-xs font-semibold uppercase tracking-[0.08em] py-3.5 transition-colors shadow-sm"
            >
              Checkout on padelx.co.za ↗
            </a>
            <button
              type="button"
              onClick={clearCart}
              className="w-full text-[11px] font-medium text-slate-500 hover:text-[#111315] cursor-pointer py-1"
            >
              Clear bag
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
