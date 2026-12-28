import React, { useEffect, useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { CLUB_INFO, MARQUEE_BRANDS, MEDIA_ASSETS, MarqueeBrand } from './data/padelxData';
import { SITE_PAGES } from './data/catalogData';
import { SafeImage } from './components/SafeImage';
import { BookingModal } from './components/BookingModal';
import { CartDrawer } from './components/CartDrawer';
import { PageShell, SiteFooter } from './components/PageShell';
import { AppLink, useRouter } from './lib/router';
import { useCart } from './lib/cartContext';
import { CollectionsPage } from './pages/CollectionsPage';
import { CollectionCatalogPage } from './pages/CollectionCatalogPage';
import {
  CoachingPage,
  ContactPage,
  CorporateEventsPage,
  CourtsForSalePage,
  KidsPartiesPage,
  LegalPage,
} from './pages/ClubPages';

const HERO_CARD_COUNT = 7;

function shortestWrappedDelta(index: number, center: number, count: number): number {
  let d = (index - center) % count;
  if (d > count / 2) d -= count;
  if (d < -count / 2) d += count;
  return d;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

const StarIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5 text-amber-400' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.96c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.96a1 1 0 00-.364-1.118L2.05 9.387c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.96z" />
  </svg>
);

const InstagramIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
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

const FacebookIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
  </svg>
);

const BRAND_ROUTE_MAP: Record<string, string> = {
  head: '/collections/head-rackets',
  adidas: '/collections/adidas-rackets',
  bullpadel: '/collections/bullpadel-rackets',
  babolat: '/collections/babolat-rackets',
  nox: '/collections/nox-rackets',
  'outer-armour': '/collections/accessories',
};

const BrandCard = React.forwardRef<
  HTMLAnchorElement,
  { brand: MarqueeBrand; duplicate?: boolean; onCardClick: (e: React.MouseEvent<HTMLAnchorElement>) => void }
>(({ brand, duplicate = false, onCardClick }, ref) => {
  const leadItem = brand.items[0];
  const subLabel =
    brand.id === 'outer-armour' ? 'Accessories & Gear' : leadItem?.value || brand.badge;
  const targetRoute = BRAND_ROUTE_MAP[brand.id] || SITE_PAGES.collections;

  return (
    <AppLink
      ref={ref}
      to={targetRoute}
      draggable={false}
      aria-hidden={duplicate || undefined}
      tabIndex={duplicate ? -1 : undefined}
      onClick={onCardClick}
      className="brand-curve-card"
    >
      <img
        src={brand.coverImage}
        alt={`${brand.name} padel gear at PadelX South Africa`}
        loading="eager"
        decoding="async"
        referrerPolicy="no-referrer"
        draggable={false}
      />
      <div className="brand-curve-label">
        <span className="text-[0.8rem] sm:text-[0.86rem] font-semibold tracking-[0.04em] uppercase text-white leading-tight">
          {brand.name}
        </span>
        <span className="text-[0.68rem] font-medium text-white/75 tracking-[0.01em] tabular-nums">
          {subLabel}
        </span>
      </div>
    </AppLink>
  );
});
BrandCard.displayName = 'BrandCard';

const HomeLanding: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalCount, openCart } = useCart();
  const fanMaskRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const targetPosRef = useRef<number>(3);
  const dragDistanceRef = useRef<number>(0);
  const curveStageRef = useRef<HTMLDivElement>(null);
  const curveCardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const brandDragDistanceRef = useRef<number>(0);

  // Liquid Arc Carousel spring physics, drag, wheel, and keyboard controls
  useEffect(() => {
    const fanMask = fanMaskRef.current;
    if (!fanMask) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let currentPos = 3;
    targetPosRef.current = 3;
    let velocity = 0;

    let isDragging = false;
    let dragStartX = 0;
    let dragStartTarget = 3;
    let lastTime = performance.now();
    let rafId = 0;

    const updateFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (prefersReduced) {
        currentPos = targetPosRef.current;
        velocity = 0;
      } else {
        const stiffness = isDragging ? 260 : 125;
        const damping = isDragging ? 30 : 21;
        const displacement = targetPosRef.current - currentPos;
        const accel = displacement * stiffness - velocity * damping;
        velocity += accel * dt;
        currentPos += velocity * dt;
      }

      const isMobile = window.innerWidth <= 720;
      const spacingX = isMobile ? 114 : 162;
      const maxVisibleOffset = 3.35;

      slotRefs.current.forEach((el, i) => {
        if (!el) return;
        const offset = shortestWrappedDelta(i, currentPos, HERO_CARD_COUNT);
        const absOffset = Math.abs(offset);

        const edgeFade = 1 - smoothstep(2.0, maxVisibleOffset, absOffset);
        const centerFocus = Math.exp(-absOffset * absOffset * 0.22);

        const velocityTilt = prefersReduced ? 0 : Math.max(-6, Math.min(6, velocity * 1.4));
        const angle = offset * 8.2 + velocityTilt * (0.35 + 0.65 * edgeFade);

        const wave = prefersReduced ? 0 : Math.sin(now * 0.0016 + i * 0.85) * 3.5 * edgeFade;
        const translateX = offset * spacingX;
        const translateY = absOffset * absOffset * (isMobile ? 7.5 : 10.5) + wave - 28;
        const scale = 0.8 + 0.28 * centerFocus;

        const zIndex = Math.round(100 - absOffset * 20);
        const brightness = 0.72 + 0.34 * centerFocus;
        const blur = Math.max(0, (absOffset - 1.85) * 1.1);

        el.style.zIndex = String(zIndex);
        el.style.opacity = String(edgeFade);
        el.style.pointerEvents = edgeFade > 0.15 ? 'auto' : 'none';
        el.style.filter = `brightness(${brightness.toFixed(3)}) blur(${blur.toFixed(2)}px)`;
        el.style.transform = `translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0) rotate(${angle.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      });

      rafId = requestAnimationFrame(updateFrame);
    };

    const onPointerDown = (e: PointerEvent) => {
      // Allow direct anchor clicks inside cards without hijacking pointer capture
      if ((e.target as HTMLElement).closest('a')) return;
      isDragging = true;
      dragStartX = e.clientX;
      dragStartTarget = targetPosRef.current;
      dragDistanceRef.current = 0;
      fanMask.classList.add('is-dragging');
      fanMask.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      dragDistanceRef.current = Math.max(dragDistanceRef.current, Math.abs(dx));
      const sensitivity = window.innerWidth <= 720 ? 105 : 155;
      targetPosRef.current = dragStartTarget - dx / sensitivity;
    };

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      fanMask.classList.remove('is-dragging');
      targetPosRef.current = Math.round(targetPosRef.current + velocity * 0.08);
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      targetPosRef.current += delta * 0.0045;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') targetPosRef.current = Math.round(targetPosRef.current) - 1;
      if (e.key === 'ArrowRight') targetPosRef.current = Math.round(targetPosRef.current) + 1;
    };

    fanMask.addEventListener('pointerdown', onPointerDown);
    fanMask.addEventListener('pointermove', onPointerMove);
    fanMask.addEventListener('pointerup', endDrag);
    fanMask.addEventListener('pointercancel', endDrag);
    fanMask.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);

    rafId = requestAnimationFrame(updateFrame);
    return () => {
      cancelAnimationFrame(rafId);
      fanMask.removeEventListener('pointerdown', onPointerDown);
      fanMask.removeEventListener('pointermove', onPointerMove);
      fanMask.removeEventListener('pointerup', endDrag);
      fanMask.removeEventListener('pointercancel', endDrag);
      fanMask.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const focusHeroCard = (index: number) => {
    if (Math.abs(dragDistanceRef.current) > 6) return;
    const currentMod = ((targetPosRef.current % HERO_CARD_COUNT) + HERO_CARD_COUNT) % HERO_CARD_COUNT;
    let delta = index - currentMod;
    if (delta > HERO_CARD_COUNT / 2) delta -= HERO_CARD_COUNT;
    if (delta < -HERO_CARD_COUNT / 2) delta += HERO_CARD_COUNT;
    targetPosRef.current += delta;
  };

  // Curved 3D Brand Slider auto-scroll, hover deceleration, and drag controls
  useEffect(() => {
    const stage = curveStageRef.current;
    if (!stage) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let offset = 0;
    let velocity = 0.45;
    let isDragging = false;
    let isHovered = false;
    let hasCapture = false;
    let activePointerId: number | null = null;
    let dragStartX = 0;
    let dragStartOffset = 0;
    let rafId = 0;

    const render = () => {
      const cards = curveCardRefs.current.filter((el): el is HTMLAnchorElement => el !== null);
      if (cards.length > 0) {
        const cardWidth = cards[0].getBoundingClientRect().width || 240;
        const spacing = cardWidth + Math.max(14, window.innerWidth * 0.016);
        const totalWidth = cards.length * spacing;

        if (!isDragging) {
          const targetSpeed = isHovered ? 0.08 : 0.45;
          velocity += (targetSpeed - velocity) * 0.06;
          offset -= velocity;
        }

        const half = totalWidth / 2;
        const stageHalf = stage.clientWidth * 0.56;

        cards.forEach((card, i) => {
          let x = i * spacing + offset;
          x = ((((x + half) % totalWidth) + totalWidth) % totalWidth) - half;

          const norm = Math.max(-1.35, Math.min(1.35, x / Math.max(360, stageHalf)));
          const arcY = norm * norm * 34;
          const rotateY = -norm * 18;
          const rotateZ = norm * 2.2;
          const scale = 1 - Math.min(0.14, norm * norm * 0.07);

          card.style.transform = `translate3d(${x.toFixed(1)}px, calc(-50% + ${arcY.toFixed(1)}px), 0) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          card.style.zIndex = String(Math.round((1.5 - Math.abs(norm)) * 10));
        });
      }

      rafId = requestAnimationFrame(render);
    };

    const onPointerEnter = () => {
      isHovered = true;
    };
    const onPointerLeave = () => {
      isHovered = false;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      isDragging = true;
      hasCapture = false;
      activePointerId = e.pointerId;
      dragStartX = e.clientX;
      dragStartOffset = offset;
      brandDragDistanceRef.current = 0;
      stage.classList.add('is-dragging');
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      brandDragDistanceRef.current = Math.max(brandDragDistanceRef.current, Math.abs(dx));
      if (!hasCapture && Math.abs(dx) > 4 && activePointerId !== null) {
        hasCapture = true;
        stage.setPointerCapture(activePointerId);
      }
      offset = dragStartOffset + dx * 1.15;
    };
    const stopDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      hasCapture = false;
      activePointerId = null;
      stage.classList.remove('is-dragging');
    };

    stage.addEventListener('pointerenter', onPointerEnter);
    stage.addEventListener('pointerleave', onPointerLeave);
    stage.addEventListener('pointerdown', onPointerDown);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerup', stopDrag);
    stage.addEventListener('pointercancel', stopDrag);

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener('pointerenter', onPointerEnter);
      stage.removeEventListener('pointerleave', onPointerLeave);
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerup', stopDrag);
      stage.removeEventListener('pointercancel', stopDrag);
    };
  }, []);

  const handleBrandCardClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (brandDragDistanceRef.current > 6) {
      e.preventDefault();
    }
  };

  // Scroll Reveal + Counters
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const doneCounters = new WeakSet<Element>();

    const animateCounter = (el: Element) => {
      const target = parseInt(el.getAttribute('data-target') || '0', 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1100;
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('visible'));
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.querySelectorAll('.counter').forEach((c) => {
              if (!doneCounters.has(c)) {
                doneCounters.add(c);
                animateCounter(c);
              }
            });
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealEls.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#111315]">
      {/* =====================================================================
          HERO SECTION — PadelX Court & Sky Background + Floating Cards
      ====================================================================== */}
      <div id="home" className="relative w-full">
        <section
          className="relative overflow-x-clip min-h-[640px] sm:min-h-[690px] lg:min-h-[760px] flex flex-col justify-between bg-white"
        >
          {/* Background Photo Layer with smooth gradient fade into page body */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <SafeImage
              src={MEDIA_ASSETS.heroCourtSky}
              alt="Blue padel court under clear sunny South African sky"
              fallbackLabel="PadelX Indoor Courts"
              className="w-full h-full object-cover object-center hero-bg-animate select-none pointer-events-none"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(6,68,128,0.72) 0%, rgba(10,95,168,0.38) 38%, rgba(10,95,168,0.0) 60%)',
              }}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-[44%] pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.22) 32%, rgba(255,255,255,0.68) 68%, rgba(255,255,255,0.94) 88%, #ffffff 100%)',
              }}
            />
          </div>

          {/* Navigation Bar */}
          <header className="relative z-30 w-full max-w-[1440px] mx-auto flex items-center justify-between px-5 sm:px-8 lg:px-12 pt-5 sm:pt-7">
            <a
              href="#home"
              className="flex items-center gap-2.5 text-white font-bold tracking-tight text-lg group whitespace-nowrap shrink-0"
            >
              <span className="tracking-tight text-xl font-semibold">
                Padel<span className="text-[#D4FA53]">X</span>
              </span>
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-6 lg:gap-8 text-[11px] font-medium tracking-[0.14em] text-white/90 uppercase"
            >
              <a href="#home" className="hover:text-[#D4FA53] transition-colors py-1 whitespace-nowrap">
                Home
              </a>
              <AppLink to={SITE_PAGES.collections} className="hover:text-[#D4FA53] transition-colors py-1 whitespace-nowrap">
                Collections
              </AppLink>
              <AppLink to={SITE_PAGES.rackets} className="hover:text-[#D4FA53] transition-colors py-1 whitespace-nowrap">
                Rackets
              </AppLink>
              <AppLink to={SITE_PAGES.coaching} className="hover:text-[#D4FA53] transition-colors py-1 whitespace-nowrap">
                Coaching
              </AppLink>
              <AppLink to={SITE_PAGES.corporate} className="hover:text-[#D4FA53] transition-colors py-1 whitespace-nowrap">
                Events
              </AppLink>
              <AppLink to={SITE_PAGES.courtsForSale} className="hover:text-[#D4FA53] transition-colors py-1 whitespace-nowrap">
                Courts
              </AppLink>
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={openCart}
                aria-label={`Open shopping bag (${totalCount} items)`}
                className="relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-[#D4FA53] hover:text-[#111315] backdrop-blur-md border border-white/25 text-white transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                {totalCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#D4FA53] text-[#111315] text-[9.5px] font-bold flex items-center justify-center tabular-nums">
                    {totalCount}
                  </span>
                )}
              </button>
              <a
                href={CLUB_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow PadelX South Africa on Instagram"
                title="Instagram"
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-[#D4FA53] hover:text-[#111315] backdrop-blur-md border border-white/25 text-white transition-all duration-200 hover:-translate-y-0.5"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={CLUB_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow PadelX South Africa on Facebook"
                title="Facebook"
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-[#D4FA53] hover:text-[#111315] backdrop-blur-md border border-white/25 text-white transition-all duration-200 hover:-translate-y-0.5"
              >
                <FacebookIcon size={16} />
              </a>
              <button
                type="button"
                onClick={onOpenBooking}
                className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#D4FA53] hover:bg-[#C3EC3D] text-[#111315] text-[11px] font-semibold tracking-[0.09em] uppercase px-5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 shadow-sm whitespace-nowrap cursor-pointer"
              >
                Book a Court
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white cursor-pointer"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              </button>
            </div>
          </header>

          {/* Mobile Dropdown Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden relative z-30 mx-5 mt-3 rounded-2xl bg-[#073a69]/95 backdrop-blur-xl border border-white/20 p-4 text-white shadow-xl">
              <div className="flex flex-col gap-3 text-xs font-medium tracking-[0.12em] uppercase">
                <a
                  href="#home"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 px-2 rounded-lg hover:bg-white/10"
                >
                  Home
                </a>
                <AppLink
                  to={SITE_PAGES.collections}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 px-2 rounded-lg hover:bg-white/10"
                >
                  All Collections
                </AppLink>
                <AppLink
                  to={SITE_PAGES.rackets}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 px-2 rounded-lg hover:bg-white/10"
                >
                  Padel Rackets
                </AppLink>
                <AppLink
                  to={SITE_PAGES.coaching}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 px-2 rounded-lg hover:bg-white/10"
                >
                  Coaching
                </AppLink>
                <AppLink
                  to={SITE_PAGES.corporate}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 px-2 rounded-lg hover:bg-white/10"
                >
                  Corporate Events
                </AppLink>
                <AppLink
                  to={SITE_PAGES.kidsParties}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 px-2 rounded-lg hover:bg-white/10"
                >
                  Kids Parties
                </AppLink>
                <AppLink
                  to={SITE_PAGES.courtsForSale}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 px-2 rounded-lg hover:bg-white/10"
                >
                  Courts for Sale
                </AppLink>
                <div className="flex items-center gap-2 pt-2 border-t border-white/15">
                  <a
                    href={CLUB_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2 rounded-full bg-white/10 text-[11px] hover:bg-[#D4FA53] hover:text-[#111315] transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href={CLUB_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2 rounded-full bg-white/10 text-[11px] hover:bg-[#D4FA53] hover:text-[#111315] transition-colors"
                  >
                    Facebook
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="mt-1 rounded-full bg-[#D4FA53] text-[#111315] font-semibold py-2.5 px-4 text-center cursor-pointer"
                >
                  Book a Court
                </button>
              </div>
            </div>
          )}

          {/* Center Hero Headline & CTAs */}
          <div className="relative z-20 text-center px-5 pt-7 sm:pt-9 lg:pt-11 max-w-3xl mx-auto">
            <h1 className="hero-enter hero-enter-1 text-white text-[34px] sm:text-[48px] lg:text-[56px] leading-[1.06] tracking-[-0.03em] font-medium drop-shadow-[0_4px_20px_rgba(4,40,78,0.35)]">
              Where the game
              <span className="block font-light text-white/95">comes alive</span>
            </h1>
            <p className="hero-enter hero-enter-2 mt-4 text-white/90 text-xs sm:text-[14px] leading-relaxed max-w-md mx-auto">
              Premium indoor padel courts, top international racket brands, and a passionate community at PadelX South Africa.
            </p>

            <div className="hero-enter hero-enter-3 mt-6 flex flex-wrap items-center justify-center gap-3">
              <AppLink
                to={SITE_PAGES.rackets}
                className="inline-flex items-center justify-center rounded-full bg-[#093257]/60 hover:bg-[#093257]/80 backdrop-blur-md border border-white/25 text-white text-[11px] font-semibold tracking-[0.09em] uppercase px-6 py-3 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                Shop Rackets
              </AppLink>
              <button
                type="button"
                onClick={onOpenBooking}
                className="cta-arrow inline-flex items-center gap-2.5 rounded-full bg-[#D4FA53] hover:bg-[#C3EC3D] text-[#111315] text-[11px] font-semibold tracking-[0.09em] uppercase pl-5 pr-1.5 py-1.5 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#093257]/25 whitespace-nowrap cursor-pointer"
              >
                <span>Book a Court</span>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#111315] text-[#D4FA53]">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </span>
              </button>
            </div>
          </div>

          {/* Liquid Arc Carousel 7-Card Strip */}
          <div className="relative z-20 w-full mt-6 sm:mt-8 pb-8 sm:pb-12 px-0 hero-enter hero-enter-4">
            <div
              ref={fanMaskRef}
              className="fan-mask"
              aria-label="PadelX highlights — drag, scroll, or use arrow keys to browse"
            >
              <div className="fan-stage">
                {/* Card 1: Get Coached */}
                <div
                  ref={(el) => {
                    slotRefs.current[0] = el;
                  }}
                  onClick={() => focusHeroCard(0)}
                  className="hero-arc-card"
                >
                  <div className="w-[144px] sm:w-[156px] h-[152px] sm:h-[162px]">
                    <div className="hero-card-inner h-full bg-gradient-to-br from-emerald-50/95 via-lime-100/90 to-white/90 backdrop-blur-md border border-white/80 shadow-xl p-3.5 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="w-7 h-7 rounded-full bg-emerald-600/15 text-emerald-700 flex items-center justify-center">
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        <span className="text-[9px] font-semibold uppercase tracking-wider text-emerald-800/80">
                          Coaching
                        </span>
                      </div>
                      <div>
                        <p className="text-[10px] font-medium text-emerald-950/70">Private lessons</p>
                        <p className="text-[18px] font-semibold text-emerald-950 tracking-tight leading-tight">
                          Get Coached
                        </p>
                        <p className="text-[9.5px] text-emerald-900/65 mt-0.5">1-on-1 &amp; groups</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 2: Corporate Events */}
                <div
                  ref={(el) => {
                    slotRefs.current[1] = el;
                  }}
                  onClick={() => focusHeroCard(1)}
                  className="hero-arc-card"
                >
                  <div className="w-[144px] sm:w-[156px] h-[152px] sm:h-[162px]">
                    <div className="hero-card-inner h-full bg-white/95 backdrop-blur-md border border-white/80 shadow-xl flex flex-col">
                      <div className="bg-[#111315] text-white px-3.5 py-2 flex items-center justify-between">
                        <span className="text-[9.5px] font-semibold uppercase tracking-wider">
                          Corporate
                        </span>
                        <span className="w-2 h-2 rounded-full bg-[#D4FA53]" aria-hidden="true" />
                      </div>
                      <div className="p-3.5 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-[10px] text-slate-400">Host your team</p>
                          <p className="text-[16px] font-semibold text-[#111315] tracking-tight leading-tight mt-0.5">
                            Corporate Events
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1 text-[8.5px] font-medium text-slate-600">
                          <span className="rounded-full bg-slate-100 px-2 py-0.5">Teams</span>
                          <span className="rounded-full bg-[#D4FA53]/55 text-[#111315] px-2 py-0.5">
                            Catering
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 3: Kids Parties */}
                <div
                  ref={(el) => {
                    slotRefs.current[2] = el;
                  }}
                  onClick={() => focusHeroCard(2)}
                  className="hero-arc-card"
                >
                  <div className="w-[146px] sm:w-[158px] h-[154px] sm:h-[164px]">
                    <div className="hero-card-inner h-full bg-white/95 backdrop-blur-md border border-white/85 shadow-xl p-3.5 flex flex-col justify-between">
                      <div className="flex flex-wrap gap-1">
                        <span className="text-[8.5px] font-medium px-1.5 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700">
                          Birthdays
                        </span>
                        <span className="text-[8.5px] font-medium px-1.5 py-0.5 rounded-full bg-[#D4FA53]/45 text-[#111315]">
                          Indoor
                        </span>
                      </div>
                      <div>
                        <p className="text-[9.5px] font-medium text-slate-400">Book for kids</p>
                        <p className="text-[19px] font-semibold text-[#111315] tracking-tight leading-tight mt-0.5">
                          Kids Parties
                        </p>
                        <p className="text-[9.5px] text-slate-500 mt-1">Safe play &amp; fun</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 4: Center Featured Glass Card (Open Daily) */}
                <div
                  ref={(el) => {
                    slotRefs.current[3] = el;
                  }}
                  onClick={() => focusHeroCard(3)}
                  className="hero-arc-card"
                >
                  <div className="w-[152px] sm:w-[166px] h-[160px] sm:h-[170px]">
                    <div className="hero-card-inner glass-sheen relative h-full bg-gradient-to-br from-sky-400/60 via-blue-600/55 to-sky-800/70 backdrop-blur-xl border border-white/60 shadow-2xl p-4 flex flex-col items-center justify-center text-center text-white">
                      <div className="w-9 h-9 rounded-full bg-white text-sky-700 flex items-center justify-center shadow-md mb-2.5">
                        <svg
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="12" r="9" />
                          <polyline points="12 7 12 12 15 14" />
                        </svg>
                      </div>
                      <p className="text-[15px] font-semibold tracking-tight leading-tight">
                        Open Daily
                      </p>
                      <p className="text-[11px] font-medium text-[#D4FA53] mt-1 tabular-nums">
                        06:00 – 22:00
                      </p>
                      <p className="text-[9px] text-white/80 mt-0.5">Mon – Sun</p>
                    </div>
                  </div>
                </div>

                {/* Card 5: Weekly Tournaments */}
                <div
                  ref={(el) => {
                    slotRefs.current[4] = el;
                  }}
                  onClick={() => focusHeroCard(4)}
                  className="hero-arc-card"
                >
                  <div className="w-[146px] sm:w-[158px] h-[154px] sm:h-[164px]">
                    <div className="hero-card-inner h-full bg-[#111315] border border-white/15 shadow-xl p-3.5 flex flex-col justify-between text-white">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#D4FA53]">
                          Weekly
                        </span>
                        <span
                          className="w-2 h-2 rounded-full bg-[#D4FA53] animate-pulse"
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <p className="text-[14px] font-medium leading-snug">
                          Weekly Tournaments
                        </p>
                        <p className="text-[9.5px] text-white/65 mt-1">
                          All skill levels welcome
                        </p>
                      </div>
                      <a
                        href="#services"
                        className="text-[9.5px] font-medium text-[#D4FA53] hover:text-white transition-colors"
                      >
                        Enter now →
                      </a>
                    </div>
                  </div>
                </div>

                {/* Card 6: Pro Shop */}
                <div
                  ref={(el) => {
                    slotRefs.current[5] = el;
                  }}
                  onClick={() => focusHeroCard(5)}
                  className="hero-arc-card"
                >
                  <div className="w-[144px] sm:w-[156px] h-[152px] sm:h-[162px]">
                    <div className="hero-card-inner h-full bg-white/95 backdrop-blur-md border border-white/85 shadow-xl flex flex-col">
                      <div className="bg-[#111315] text-white px-3.5 py-2 flex items-center justify-between">
                        <span className="text-[9.5px] font-semibold uppercase tracking-wider">
                          Pro Shop
                        </span>
                        <span className="w-2 h-2 rounded-full bg-[#D4FA53]" aria-hidden="true" />
                      </div>
                      <div className="p-3.5 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-[10px] text-slate-400">Best gear</p>
                          <p className="text-[17px] font-semibold text-[#111315] tracking-tight leading-tight mt-0.5">
                            Top Brands
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1 text-[8.5px] font-medium text-slate-600">
                          <span className="rounded-full bg-slate-100 px-2 py-0.5">HEAD</span>
                          <span className="rounded-full bg-slate-100 px-2 py-0.5">NOX</span>
                          <span className="rounded-full bg-[#D4FA53]/55 text-[#111315] px-2 py-0.5">
                            Adidas
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 7: Somerset West Location */}
                <div
                  ref={(el) => {
                    slotRefs.current[6] = el;
                  }}
                  onClick={() => focusHeroCard(6)}
                  className="hero-arc-card"
                >
                  <div className="w-[144px] sm:w-[156px] h-[152px] sm:h-[162px]">
                    <div className="hero-card-inner h-full bg-white/80 backdrop-blur-xl border border-white/75 shadow-xl p-3.5 flex flex-col justify-between">
                      <span className="w-7 h-7 rounded-lg bg-sky-500/15 text-sky-700 flex items-center justify-center">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                      </span>
                      <div>
                        <p className="text-[9.5px] font-medium text-slate-500">Cape Town</p>
                        <p className="text-[13px] font-semibold text-[#111315] leading-tight mt-0.5">
                          Somerset West
                        </p>
                        <p className="text-[9px] text-slate-500 mt-0.5">Somerset Crossing</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* =====================================================================
          SHOP SECTION — CURVED 3D BRAND SLIDER
      ====================================================================== */}
      <section
        id="shop"
        className="w-full py-[clamp(2.75rem,6vw,5rem)] text-center border-b border-slate-100 overflow-hidden"
        aria-label="Shop Top Padel Brands"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8 reveal">
          <h2 className="text-[clamp(1.9rem,4.3vw,3.15rem)] font-semibold tracking-[-0.03em] text-[#111315] leading-[1.12] mb-[clamp(1.75rem,4vw,2.75rem)]">
            Gear up with top padel brands
          </h2>
        </div>

        <div className="curve-stage" ref={curveStageRef}>
          <div className="curve-track">
            {MARQUEE_BRANDS.map((brand, idx) => (
              <BrandCard
                key={brand.id}
                brand={brand}
                ref={(el) => {
                  curveCardRefs.current[idx] = el;
                }}
                onCardClick={handleBrandCardClick}
              />
            ))}
            {MARQUEE_BRANDS.map((brand, idx) => (
              <BrandCard
                key={`${brand.id}-dup`}
                brand={brand}
                duplicate
                ref={(el) => {
                  curveCardRefs.current[MARQUEE_BRANDS.length + idx] = el;
                }}
                onCardClick={handleBrandCardClick}
              />
            ))}
          </div>
        </div>

        <div className="mt-[clamp(1.75rem,4vw,2.75rem)] reveal flex justify-center">
          <AppLink
            to={SITE_PAGES.collections}
            className="cta-arrow inline-flex items-center gap-2.5 rounded-full bg-[#111315] hover:bg-[#23272b] text-white text-[12px] font-semibold tracking-[0.06em] uppercase pl-5 pr-2 py-2 shadow-lg shadow-slate-900/15 transition-all hover:-translate-y-0.5 whitespace-nowrap"
          >
            <span>Shop All Collections</span>
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#D4FA53] text-[#111315]">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </span>
          </AppLink>
        </div>
      </section>

      {/* =====================================================================
          ABOUT CLUB SECTION — Somerset West Indoor Padel Hub
      ====================================================================== */}
      <section id="about" className="py-16 sm:py-24 px-5 sm:px-8 max-w-6xl mx-auto">
        <div className="text-center reveal">
          <h2 className="mt-5 text-[28px] sm:text-[38px] lg:text-[44px] leading-[1.16] tracking-[-0.03em] font-medium max-w-2xl mx-auto text-[#111315]">
            South Africa&apos;s premier indoor padel club built for{' '}
            <span className="badge-pulse inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-sky-500 text-white align-middle mx-1 shadow-md shadow-sky-200">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
              </svg>
            </span>{' '}
            players{' '}
            <span className="text-slate-400 font-normal">
              and{' '}
              <span
                className="badge-pulse inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#D4FA53] text-[#111315] align-middle mx-1 shadow-md shadow-lime-200"
                style={{ animationDelay: '0.8s' }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </span>{' '}
              community
            </span>
          </h2>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {/* Left Photo Card: Indoor Club */}
          <div className="reveal md:col-span-4 relative rounded-[24px] overflow-hidden min-h-[290px] shadow-sm group">
            <SafeImage
              src={MEDIA_ASSETS.indoorLounge}
              alt="PadelX modern indoor padel courts and lounge area"
              fallbackLabel="Somerset Crossing Indoor Club"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="relative z-10 h-full p-4 flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <span className="px-3 py-1 rounded-full bg-[#111315]/70 backdrop-blur-md text-white text-[10px] font-semibold tracking-wider uppercase">
                  Somerset Crossing
                </span>
              </div>
              <div className="bg-white/95 backdrop-blur-md rounded-[18px] p-5 shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
                <p className="text-[36px] sm:text-[40px] font-medium tracking-[-0.03em] leading-none text-[#111315] tabular-nums">
                  <span className="counter" data-target="16" data-suffix=" hrs">
                    16 hrs
                  </span>
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-slate-600">
                  Open daily from 06:00 to 22:00 at 12 Pacific Close, Somerset West.
                </p>
              </div>
            </div>
          </div>

          {/* Middle Review Card */}
          <div
            className="reveal md:col-span-4 rounded-[24px] bg-[#F5F6F7] p-6 sm:p-7 flex flex-col justify-between min-h-[290px] border border-slate-100 hover:shadow-lg transition-shadow duration-300"
            style={{ transitionDelay: '0.08s' }}
          >
            <div>
              <p className="text-[11px] font-medium text-slate-500">Google Club Rating</p>
              <p className="mt-1 text-[40px] sm:text-[44px] font-medium tracking-[-0.03em] leading-none text-[#111315] tabular-nums">
                {CLUB_INFO.rating}
                <span className="text-2xl text-slate-400">/5</span>
              </p>
              <p className="mt-1 text-[11px] text-slate-500 tabular-nums">
                Based on {CLUB_INFO.reviewCount} reviews
              </p>
            </div>

            <div className="mt-6">
              <div className="flex items-center gap-0.5 text-amber-400 text-sm mb-2" aria-hidden="true">
                ★★★★★
              </div>
              <p className="text-[12.5px] leading-relaxed text-slate-700">
                &ldquo;Best place to play padel in Somerset West. Indoors means weather isn&apos;t so much of a factor. Equipment to rent and buy, couches, kids play area, eatery and drinks.&rdquo;
              </p>
              <p className="mt-2 text-[10.5px] font-semibold text-slate-500">
                — Verified Google Reviewer
              </p>
            </div>
          </div>

          {/* Right Stacked Cards */}
          <div
            className="reveal md:col-span-4 flex flex-col gap-4 sm:gap-5"
            style={{ transitionDelay: '0.16s' }}
          >
            <div className="flex-1 rounded-[24px] bg-[#D4FA53] p-6 sm:p-7 flex flex-col justify-between min-h-[190px] hover:-translate-y-1 hover:shadow-xl hover:shadow-lime-200/70 transition-all duration-300">
              <div>
                <p className="text-[11px] font-medium text-[#111315]/70">International Brands</p>
                <p className="mt-1 text-[40px] sm:text-[44px] font-medium tracking-[-0.03em] leading-none text-[#111315] tabular-nums">
                  <span className="counter" data-target="6" data-suffix="+">
                    6+
                  </span>
                </p>
              </div>
              <p className="mt-4 text-[12px] leading-relaxed text-[#111315]/80">
                HEAD, Adidas, Bullpadel, Babolat, NOX, and Outer Armour stocked in-store &amp; online.
              </p>
            </div>

            <div className="rounded-[20px] bg-[#111315] text-white px-6 py-5 flex items-center justify-between hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300">
              <div>
                <p className="text-[10px] text-white/60 uppercase tracking-wider">Call the Club</p>
                <a
                  href={CLUB_INFO.phoneHref}
                  className="text-sm font-semibold hover:text-[#D4FA53] transition-colors tabular-nums"
                >
                  {CLUB_INFO.phoneDisplay}
                </a>
              </div>
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/10 text-[#D4FA53]">
                Cape Town
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          EXPERIENCE / SERVICES SECTION
      ====================================================================== */}
      <section id="services" className="py-16 sm:py-24 px-5 sm:px-8 max-w-6xl mx-auto">
        <div className="text-center reveal">
          <h2 className="mt-5 text-[28px] sm:text-[38px] lg:text-[44px] leading-[1.14] tracking-[-0.03em] font-medium max-w-xl mx-auto text-[#111315]">
            Quality gear, great courts, and a welcoming lounge
          </h2>
          <p className="mt-4 text-xs sm:text-[13.5px] leading-relaxed text-slate-500 max-w-md mx-auto">
            Play better. Gear up. Live padel — all under one roof in Somerset West.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={onOpenBooking}
              className="cta-arrow inline-flex items-center gap-2.5 rounded-full bg-[#111315] hover:bg-[#23272b] text-white text-[11px] font-semibold tracking-[0.09em] uppercase pl-5 pr-1.5 py-1.5 transition-all duration-200 hover:-translate-y-0.5 shadow-md cursor-pointer"
            >
              <span>Book a Court</span>
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#D4FA53] text-[#111315]">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </button>
          </div>
        </div>

        <div className="reveal mt-12 sm:mt-16 rounded-[28px] bg-[#F5F6F7] p-2.5 sm:p-3 border border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-3">
            {/* Indoor Courts */}
            <article className="md:col-span-3 rounded-[20px] bg-white p-6 flex flex-col justify-between min-h-[250px] border border-slate-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group">
              <div>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#D4FA53] text-[#111315] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <line x1="12" y1="5" x2="12" y2="19" />
                  </svg>
                </span>
              </div>
              <div className="mt-8">
                <h3 className="text-[18px] font-medium tracking-tight text-[#111315]">
                  Indoor Courts
                </h3>
                <p className="mt-2 text-[12px] leading-relaxed text-slate-500">
                  Weather-proof glass courts open 7 days a week so wind or rain never stops your match.
                </p>
              </div>
            </article>

            {/* Lounge & Eatery */}
            <article className="md:col-span-3 rounded-[20px] bg-white p-6 flex flex-col justify-between min-h-[250px] border border-slate-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group">
              <div>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#D4FA53] text-[#111315] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                    <line x1="6" y1="1" x2="6" y2="4" />
                    <line x1="10" y1="1" x2="10" y2="4" />
                    <line x1="14" y1="1" x2="14" y2="4" />
                  </svg>
                </span>
              </div>
              <div className="mt-8">
                <h3 className="text-[18px] font-medium tracking-tight text-[#111315]">
                  Lounge &amp; Eatery
                </h3>
                <p className="mt-2 text-[12px] leading-relaxed text-slate-500">
                  Relax on court-side couches with snacks, drinks (beer &amp; gin), and a kids play area.
                </p>
              </div>
            </article>

            {/* Pro Shop & Rentals */}
            <article className="md:col-span-6 rounded-[20px] bg-white p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch min-h-[250px] border border-slate-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group">
              <div className="sm:col-span-6 p-1 sm:p-2 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#D4FA53] text-[#111315] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                  </span>
                </div>
                <div className="mt-6 sm:mt-0">
                  <h3 className="text-[18px] font-medium tracking-tight text-[#111315]">
                    Pro Shop &amp; Rentals
                  </h3>
                  <p className="mt-2 text-[12px] leading-relaxed text-slate-500">
                    Rent gear for your session or upgrade to the latest rackets from HEAD, Adidas, Bullpadel, Babolat &amp; NOX.
                  </p>
                  <AppLink
                    to={SITE_PAGES.rackets}
                    className="inline-flex items-center gap-1 mt-3 text-[11px] font-semibold text-[#0A5FA8] hover:underline"
                  >
                    Shop Rackets Online →
                  </AppLink>
                </div>
              </div>

              <div className="sm:col-span-6 rounded-[16px] overflow-hidden min-h-[185px] sm:min-h-full">
                <SafeImage
                  src={MEDIA_ASSETS.racketBalls}
                  alt="Carbon padel racket and lime-yellow balls on blue court"
                  fallbackLabel="PadelX Pro Shop"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export function App() {
  const { pathname } = useRouter();
  const [bookModalOpen, setBookModalOpen] = useState(false);

  const renderPage = () => {
    if (pathname === '/' || pathname === '') {
      return <HomeLanding onOpenBooking={() => setBookModalOpen(true)} />;
    }

    let content: React.ReactNode;
    if (pathname === '/collections') {
      content = <CollectionsPage />;
    } else if (pathname.startsWith('/collections/')) {
      const slug = pathname.replace('/collections/', '');
      content = <CollectionCatalogPage slug={slug} />;
    } else if (pathname === SITE_PAGES.coaching) {
      content = <CoachingPage onOpenBooking={() => setBookModalOpen(true)} />;
    } else if (pathname === SITE_PAGES.corporate) {
      content = <CorporateEventsPage />;
    } else if (pathname === SITE_PAGES.kidsParties) {
      content = <KidsPartiesPage />;
    } else if (pathname === SITE_PAGES.courtsForSale) {
      content = <CourtsForSalePage />;
    } else if (pathname === SITE_PAGES.contact) {
      content = <ContactPage />;
    } else if (pathname === SITE_PAGES.privacy) {
      content = <LegalPage mode="privacy" />;
    } else if (pathname === SITE_PAGES.terms) {
      content = <LegalPage mode="terms" />;
    } else {
      content = <CollectionsPage />;
    }

    return <PageShell onOpenBooking={() => setBookModalOpen(true)}>{content}</PageShell>;
  };

  return (
    <>
      {renderPage()}
      <CartDrawer />
      <BookingModal open={bookModalOpen} onClose={() => setBookModalOpen(false)} />
    </>
  );
}

export default App;
