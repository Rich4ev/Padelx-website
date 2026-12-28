import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { CLUB_INFO } from '../data/padelxData';
import { SITE_PAGES } from '../data/catalogData';
import { AppLink, useRouter } from '../lib/router';
import { useCart } from '../lib/cartContext';

const InstagramIcon: React.FC<{ size?: number }> = ({ size = 15 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon: React.FC<{ size?: number }> = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
  </svg>
);

export const SiteFooter: React.FC = () => (
  <footer className="mt-12 border-t border-slate-100 bg-[#FAFBFB] py-12 px-5 sm:px-8">
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
      <div className="md:col-span-5">
        <AppLink to="/" className="inline-flex items-center gap-2.5 text-[#111315] font-bold text-lg">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#111315] text-[#D4FA53] text-xs font-black">
            PX
          </span>
          <span>{CLUB_INFO.name}</span>
        </AppLink>
        <p className="mt-3 text-xs text-slate-500 max-w-sm leading-relaxed">
          {CLUB_INFO.address}
          <br />
          {CLUB_INFO.hours} •{' '}
          <a href={`mailto:${CLUB_INFO.email}`} className="hover:text-[#111315] underline">
            {CLUB_INFO.email}
          </a>{' '}
          •{' '}
          <a href={CLUB_INFO.phoneHref} className="hover:text-[#111315] tabular-nums">
            {CLUB_INFO.phoneDisplay}
          </a>
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <a
            href={CLUB_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#111315] hover:text-[#D4FA53] border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#111315] transition-all"
          >
            <InstagramIcon size={14} />
            Instagram
          </a>
          <a
            href={CLUB_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#111315] hover:text-[#D4FA53] border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#111315] transition-all"
          >
            <FacebookIcon size={14} />
            Facebook
          </a>
        </div>
      </div>

      <div className="md:col-span-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111315] mb-3">
          Shop
        </p>
        <ul className="space-y-2 text-xs text-slate-500">
          <li>
            <AppLink to={SITE_PAGES.collections} className="hover:text-[#111315] transition-colors">
              All Collections
            </AppLink>
          </li>
          <li>
            <AppLink to={SITE_PAGES.rackets} className="hover:text-[#111315] transition-colors">
              Padel Rackets
            </AppLink>
          </li>
          <li>
            <AppLink to="/collections/bags" className="hover:text-[#111315] transition-colors">
              Bags &amp; Backpacks
            </AppLink>
          </li>
          <li>
            <AppLink to="/collections/accessories" className="hover:text-[#111315] transition-colors">
              Accessories &amp; Grips
            </AppLink>
          </li>
        </ul>
      </div>

      <div className="md:col-span-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111315] mb-3">
          Club &amp; Events
        </p>
        <ul className="space-y-2 text-xs text-slate-500">
          <li>
            <AppLink to={SITE_PAGES.coaching} className="hover:text-[#111315] transition-colors">
              Private &amp; Group Coaching
            </AppLink>
          </li>
          <li>
            <AppLink to={SITE_PAGES.corporate} className="hover:text-[#111315] transition-colors">
              Corporate Events
            </AppLink>
          </li>
          <li>
            <AppLink to={SITE_PAGES.kidsParties} className="hover:text-[#111315] transition-colors">
              Kids&apos; Birthday Parties
            </AppLink>
          </li>
          <li>
            <AppLink to={SITE_PAGES.courtsForSale} className="hover:text-[#111315] transition-colors">
              Padel Courts for Sale
            </AppLink>
          </li>
        </ul>
      </div>

      <div className="md:col-span-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111315] mb-3">
          Info
        </p>
        <ul className="space-y-2 text-xs text-slate-500">
          <li>
            <AppLink to={SITE_PAGES.contact} className="hover:text-[#111315] transition-colors">
              Contact &amp; Location
            </AppLink>
          </li>
          <li>
            <AppLink to={SITE_PAGES.privacy} className="hover:text-[#111315] transition-colors">
              Privacy Policy
            </AppLink>
          </li>
          <li>
            <AppLink to={SITE_PAGES.terms} className="hover:text-[#111315] transition-colors">
              Terms of Service
            </AppLink>
          </li>
        </ul>
      </div>
    </div>

    <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
      <p>© 2026 PadelX South Africa (padelx.co.za). All rights reserved.</p>
      <p>Play better. Gear up. Live padel.</p>
    </div>
  </footer>
);

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: SITE_PAGES.collections },
  { label: 'Rackets', to: SITE_PAGES.rackets },
  { label: 'Coaching', to: SITE_PAGES.coaching },
  { label: 'Events', to: SITE_PAGES.corporate },
  { label: 'Courts', to: SITE_PAGES.courtsForSale },
];

export const PageShell: React.FC<{
  children: React.ReactNode;
  onOpenBooking: () => void;
}> = ({ children, onOpenBooking }) => {
  const { pathname } = useRouter();
  const { totalCount, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111315]">
      <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <AppLink
            to="/"
            className="text-xl font-semibold tracking-tight text-[#111315] whitespace-nowrap shrink-0"
          >
            Padel<span className="text-[#0A5FA8]">X</span>
          </AppLink>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-[11px] font-medium tracking-[0.12em] uppercase text-slate-600"
          >
            {NAV_ITEMS.map((item) => {
              const active =
                item.to === '/'
                  ? pathname === '/'
                  : pathname === item.to ||
                    (item.to === SITE_PAGES.corporate && pathname === SITE_PAGES.kidsParties);
              return (
                <AppLink
                  key={item.to}
                  to={item.to}
                  className={`py-1 transition-colors whitespace-nowrap ${
                    active ? 'text-[#0A5FA8] font-semibold' : 'hover:text-[#111315]'
                  }`}
                >
                  {item.label}
                </AppLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping bag (${totalCount} items)`}
              className="relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F5F6F7] hover:bg-slate-200 text-[#111315] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D4FA53] text-[#111315] text-[10px] font-bold flex items-center justify-center tabular-nums shadow-sm">
                  {totalCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenBooking}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#D4FA53] hover:bg-[#C3EC3D] text-[#111315] text-[11px] font-semibold tracking-[0.09em] uppercase px-5 py-2.5 transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              Book a Court
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F5F6F7] text-[#111315] cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-5 py-4 space-y-2 shadow-lg">
            {NAV_ITEMS.map((item) => (
              <AppLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="block py-2 px-3 rounded-xl text-xs font-medium uppercase tracking-[0.12em] text-slate-700 hover:bg-[#F5F6F7]"
              >
                {item.label}
              </AppLink>
            ))}
            <AppLink
              to={SITE_PAGES.kidsParties}
              onClick={() => setMenuOpen(false)}
              className="block py-2 px-3 rounded-xl text-xs font-medium uppercase tracking-[0.12em] text-slate-700 hover:bg-[#F5F6F7]"
            >
              Kids Parties
            </AppLink>
            <AppLink
              to={SITE_PAGES.contact}
              onClick={() => setMenuOpen(false)}
              className="block py-2 px-3 rounded-xl text-xs font-medium uppercase tracking-[0.12em] text-slate-700 hover:bg-[#F5F6F7]"
            >
              Contact
            </AppLink>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full mt-2 rounded-full bg-[#D4FA53] text-[#111315] text-xs font-semibold uppercase tracking-[0.09em] py-3 cursor-pointer"
            >
              Book a Court
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <SiteFooter />
    </div>
  );
};
