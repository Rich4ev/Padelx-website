/**
 * PadelX South Africa — Shopify Online Store 2.0 Section Module
 * - Zero global scope pollution (module IIFE + ES6 class)
 * - Uses const/let (no var), for...of loops (no forEach), and private # methods
 * - Scoped strictly to each `.shopify-section` instance
 * - Cleanly supports Shopify Theme Editor load/unload lifecycle events
 */
(() => {
  'use strict';

  const instances = new WeakMap();

  const shortestWrappedDelta = (index, center, count) => {
    let delta = (index - center) % count;
    if (delta > count / 2) delta -= count;
    if (delta < -count / 2) delta += count;
    return delta;
  };

  const smoothstep = (edge0, edge1, x) => {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  };

  class VibeLandingController {
    #root;
    #cleanups = [];
    #prefersReduced = false;

    constructor(sectionEl) {
      this.#root = sectionEl.querySelector('[data-vl-root]');
      if (!this.#root) return;

      this.#prefersReduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.#bindMenu();
      this.#bindModal();
      this.#initArcCarousel();
      this.#initCurveSlider();
      this.#bindQuickAdd();
      this.#initScrollReveal();
    }

    destroy() {
      for (const cleanup of this.#cleanups) {
        cleanup();
      }
      this.#cleanups = [];
    }

    #listen(target, type, handler, options) {
      if (!target) return;
      target.addEventListener(type, handler, options);
      this.#cleanups.push(() => {
        target.removeEventListener(type, handler, options);
      });
    }

    /* ----------------------------------------------------------------------
       Feature Area: Mobile Navigation Menu
    ---------------------------------------------------------------------- */
    #bindMenu() {
      const toggle = this.#root.querySelector('[data-vl-menu-toggle]');
      const menu = this.#root.querySelector('[data-vl-mobile-menu]');
      if (!toggle || !menu) return;

      const setOpen = (isOpen) => {
        menu.hidden = !isOpen;
        toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      };

      this.#listen(toggle, 'click', () => {
        setOpen(menu.hidden);
      });

      const items = menu.querySelectorAll('a, [data-vl-open-modal]');
      for (const item of items) {
        this.#listen(item, 'click', () => {
          setOpen(false);
        });
      }
    }

    /* ----------------------------------------------------------------------
       Feature Area: Accessible Booking Modal
    ---------------------------------------------------------------------- */
    #bindModal() {
      const localModal = this.#root.querySelector('[data-vl-modal]');
      const getModal = () => localModal || document.querySelector('[data-vl-modal]');
      const triggers = this.#root.querySelectorAll('[data-vl-open-modal]');

      let lastFocused = null;

      const openModal = () => {
        const modal = getModal();
        if (!modal) return;
        lastFocused = document.activeElement;
        modal.hidden = false;
        const closeBtn = modal.querySelector('[data-vl-modal-close]');
        if (closeBtn) closeBtn.focus();
      };

      for (const btn of triggers) {
        this.#listen(btn, 'click', openModal);
      }

      if (!localModal) return;
      const closeBtn = localModal.querySelector('[data-vl-modal-close]');

      const closeModal = () => {
        localModal.hidden = true;
        if (lastFocused && typeof lastFocused.focus === 'function') {
          lastFocused.focus();
        }
      };

      this.#listen(closeBtn, 'click', closeModal);
      this.#listen(localModal, 'click', (event) => {
        if (event.target === localModal) closeModal();
      });
      this.#listen(document, 'keydown', (event) => {
        if (event.key === 'Escape' && !localModal.hidden) closeModal();
      });
    }

    /* ----------------------------------------------------------------------
       Feature Area: Liquid Arc 7-Card Hero Carousel
    ---------------------------------------------------------------------- */
    #initArcCarousel() {
      const fanMask = this.#root.querySelector('[data-vl-fan-mask]');
      const cards = Array.from(this.#root.querySelectorAll('[data-vl-arc-card]'));
      if (!fanMask || cards.length === 0) return;

      const count = cards.length;
      const centerIdx = Math.floor(count / 2);
      let currentPos = centerIdx;
      let targetPos = centerIdx;
      let velocity = 0;
      let isDragging = false;
      let dragStartX = 0;
      let dragStartTarget = centerIdx;
      let dragDistance = 0;
      let lastTime = performance.now();
      let rafId = 0;

      const renderFrame = (now) => {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (this.#prefersReduced) {
          currentPos = targetPos;
          velocity = 0;
        } else {
          const stiffness = isDragging ? 260 : 125;
          const damping = isDragging ? 30 : 21;
          const displacement = targetPos - currentPos;
          const accel = displacement * stiffness - velocity * damping;
          velocity += accel * dt;
          currentPos += velocity * dt;
        }

        const isMobile = window.innerWidth <= 720;
        const spacingX = isMobile ? 114 : 162;
        const maxVisibleOffset = 3.35;

        for (let i = 0; i < count; i += 1) {
          const card = cards[i];
          const offset = shortestWrappedDelta(i, currentPos, count);
          const absOffset = Math.abs(offset);

          const edgeFade = 1 - smoothstep(2.0, maxVisibleOffset, absOffset);
          const centerFocus = Math.exp(-absOffset * absOffset * 0.22);
          const velocityTilt = this.#prefersReduced ? 0 : Math.max(-6, Math.min(6, velocity * 1.4));
          const angle = offset * 8.2 + velocityTilt * (0.35 + 0.65 * edgeFade);
          const wave = this.#prefersReduced ? 0 : Math.sin(now * 0.0016 + i * 0.85) * 3.5 * edgeFade;
          const translateX = offset * spacingX;
          const translateY = absOffset * absOffset * (isMobile ? 7.5 : 10.5) + wave - 28;
          const scale = 0.8 + 0.28 * centerFocus;
          const zIndex = Math.round(100 - absOffset * 20);
          const brightness = 0.72 + 0.34 * centerFocus;
          const blur = Math.max(0, (absOffset - 1.85) * 1.1);

          card.style.zIndex = String(zIndex);
          card.style.opacity = String(edgeFade);
          card.style.pointerEvents = edgeFade > 0.15 ? 'auto' : 'none';
          card.style.filter = `brightness(${brightness.toFixed(3)}) blur(${blur.toFixed(2)}px)`;
          card.style.transform =
            `translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0) ` +
            `rotate(${angle.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        }

        rafId = requestAnimationFrame(renderFrame);
      };

      this.#listen(fanMask, 'pointerdown', (event) => {
        if (event.target.closest('a')) return;
        isDragging = true;
        dragStartX = event.clientX;
        dragStartTarget = targetPos;
        dragDistance = 0;
        fanMask.classList.add('vibe-landing__fan-mask--dragging');
        if (typeof fanMask.setPointerCapture === 'function') {
          fanMask.setPointerCapture(event.pointerId);
        }
      });

      this.#listen(fanMask, 'pointermove', (event) => {
        if (!isDragging) return;
        const dx = event.clientX - dragStartX;
        dragDistance = Math.max(dragDistance, Math.abs(dx));
        const sensitivity = window.innerWidth <= 720 ? 105 : 155;
        targetPos = dragStartTarget - dx / sensitivity;
      });

      const endDrag = () => {
        if (!isDragging) return;
        isDragging = false;
        fanMask.classList.remove('vibe-landing__fan-mask--dragging');
        targetPos = Math.round(targetPos + velocity * 0.08);
      };

      this.#listen(fanMask, 'pointerup', endDrag);
      this.#listen(fanMask, 'pointercancel', endDrag);

      this.#listen(
        fanMask,
        'wheel',
        (event) => {
          if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
            event.preventDefault();
            targetPos += event.deltaX * 0.0045;
          } else if (event.shiftKey) {
            event.preventDefault();
            targetPos += event.deltaY * 0.0045;
          }
        },
        { passive: false }
      );

      this.#listen(fanMask, 'keydown', (event) => {
        if (event.key === 'ArrowLeft') targetPos = Math.round(targetPos) - 1;
        if (event.key === 'ArrowRight') targetPos = Math.round(targetPos) + 1;
      });

      for (let i = 0; i < count; i += 1) {
        const card = cards[i];
        this.#listen(card, 'click', () => {
          if (Math.abs(dragDistance) > 6) return;
          const currentMod = ((targetPos % count) + count) % count;
          let delta = i - currentMod;
          if (delta > count / 2) delta -= count;
          if (delta < -count / 2) delta += count;
          targetPos += delta;
        });
      }

      rafId = requestAnimationFrame(renderFrame);
      this.#cleanups.push(() => {
        cancelAnimationFrame(rafId);
      });
    }

    /* ----------------------------------------------------------------------
       Feature Area: Curved 3D Brand Slider
    ---------------------------------------------------------------------- */
    #initCurveSlider() {
      const stage = this.#root.querySelector('[data-vl-curve-stage]');
      const cards = Array.from(this.#root.querySelectorAll('[data-vl-curve-card]'));
      if (!stage || cards.length === 0 || this.#prefersReduced) return;

      let offset = 0;
      let velocity = 0.45;
      let isDragging = false;
      let isHovered = false;
      let hasCapture = false;
      let activePointerId = null;
      let dragStartX = 0;
      let dragStartOffset = 0;
      let dragDistance = 0;
      let rafId = 0;

      const renderCurve = () => {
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

        for (let i = 0; i < cards.length; i += 1) {
          const card = cards[i];
          let x = i * spacing + offset;
          x = ((((x + half) % totalWidth) + totalWidth) % totalWidth) - half;

          const norm = Math.max(-1.35, Math.min(1.35, x / Math.max(360, stageHalf)));
          const arcY = norm * norm * 34;
          const rotateY = -norm * 18;
          const rotateZ = norm * 2.2;
          const scale = 1 - Math.min(0.14, norm * norm * 0.07);

          card.style.transform =
            `translate3d(${x.toFixed(1)}px, calc(-50% + ${arcY.toFixed(1)}px), 0) ` +
            `rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          card.style.zIndex = String(Math.round((1.5 - Math.abs(norm)) * 10));
        }

        rafId = requestAnimationFrame(renderCurve);
      };

      this.#listen(stage, 'pointerenter', () => {
        isHovered = true;
      });
      this.#listen(stage, 'pointerleave', () => {
        isHovered = false;
      });
      this.#listen(stage, 'pointerdown', (event) => {
        if (event.button !== 0 || event.target.closest('[data-vl-add-to-cart]')) return;
        isDragging = true;
        hasCapture = false;
        activePointerId = event.pointerId;
        dragStartX = event.clientX;
        dragStartOffset = offset;
        dragDistance = 0;
        stage.classList.add('vibe-landing__curve-stage--dragging');
      });
      this.#listen(stage, 'pointermove', (event) => {
        if (!isDragging) return;
        const dx = event.clientX - dragStartX;
        dragDistance = Math.max(dragDistance, Math.abs(dx));
        if (
          !hasCapture &&
          Math.abs(dx) > 4 &&
          activePointerId !== null &&
          typeof stage.setPointerCapture === 'function'
        ) {
          hasCapture = true;
          stage.setPointerCapture(activePointerId);
        }
        offset = dragStartOffset + dx * 1.15;
      });

      const stopDrag = () => {
        if (!isDragging) return;
        isDragging = false;
        hasCapture = false;
        activePointerId = null;
        stage.classList.remove('vibe-landing__curve-stage--dragging');
      };

      this.#listen(stage, 'pointerup', stopDrag);
      this.#listen(stage, 'pointercancel', stopDrag);

      for (const card of cards) {
        this.#listen(card, 'click', (event) => {
          if (dragDistance > 6) {
            event.preventDefault();
          }
        });
      }

      rafId = requestAnimationFrame(renderCurve);
      this.#cleanups.push(() => {
        cancelAnimationFrame(rafId);
      });
    }

    /* ----------------------------------------------------------------------
       Feature Area: Optional Shopify /cart/add.js Quick-Add
    ---------------------------------------------------------------------- */
    #bindQuickAdd() {
      const statusEl = this.#root.querySelector('[data-vl-cart-status]');
      const addingText = this.#root.getAttribute('data-text-adding') || 'Adding…';
      const addedText = this.#root.getAttribute('data-text-added') || 'Added';
      const addedMsg = this.#root.getAttribute('data-text-added-msg') || 'Added to your cart.';
      const missingMsg =
        this.#root.getAttribute('data-text-missing-variant') ||
        'Add a Shopify Variant ID to enable quick-add.';
      const errorMsg =
        this.#root.getAttribute('data-text-add-error') ||
        'Unable to add item right now.';

      const announce = (message) => {
        if (statusEl) statusEl.textContent = message;
      };

      const buttons = this.#root.querySelectorAll('[data-vl-add-to-cart]');
      for (const btn of buttons) {
        this.#listen(btn, 'click', async (event) => {
          event.preventDefault();
          event.stopPropagation();

          const variantId = btn.getAttribute('data-variant-id');
          if (!variantId) {
            announce(missingMsg);
            return;
          }

          const originalLabel = btn.textContent;
          btn.disabled = true;
          btn.textContent = addingText;

          try {
            const cartRoot =
              (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || '/';
            const response = await fetch(`${cartRoot}cart/add.js`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
              },
              body: JSON.stringify({
                items: [{ id: Number(variantId), quantity: 1 }],
              }),
            });

            if (!response.ok) throw new Error('Cart request failed');
            const data = await response.json();

            btn.textContent = addedText;
            announce(addedMsg);
            document.dispatchEvent(new CustomEvent('cart:refresh', { detail: data }));
            this.#root.dispatchEvent(new CustomEvent('vl:cart-added', { bubbles: true, detail: data }));

            window.setTimeout(() => {
              btn.textContent = originalLabel;
              btn.disabled = false;
            }, 1800);
          } catch (_err) {
            btn.textContent = originalLabel;
            btn.disabled = false;
            announce(errorMsg);
          }
        });
      }
    }

    /* ----------------------------------------------------------------------
       Feature Area: Scroll Reveal & Animated Counters
    ---------------------------------------------------------------------- */
    #initScrollReveal() {
      const revealEls = this.#root.querySelectorAll('.vibe-landing__reveal');
      const doneCounters = new WeakSet();

      const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target') || '0', 10);
        const suffix = el.getAttribute('data-suffix') || '';
        if (this.#prefersReduced || Number.isNaN(target)) {
          el.textContent = `${target}${suffix}`;
          return;
        }
        const duration = 1100;
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = `${Math.round(eased * target)}${suffix}`;
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };

      if (!('IntersectionObserver' in window) || this.#prefersReduced) {
        for (const el of revealEls) {
          el.classList.add('vibe-landing__reveal--visible');
        }
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('vibe-landing__reveal--visible');
            const counters = entry.target.querySelectorAll('[data-vl-counter]');
            for (const counter of counters) {
              if (!doneCounters.has(counter)) {
                doneCounters.add(counter);
                animateCounter(counter);
              }
            }
            observer.unobserve(entry.target);
          }
        },
        { threshold: 0.14 }
      );

      for (const el of revealEls) {
        observer.observe(el);
      }

      this.#cleanups.push(() => {
        observer.disconnect();
      });
    }
  }

  const mountSection = (sectionEl) => {
    if (!sectionEl || !sectionEl.querySelector('[data-vl-root]')) return;
    const previous = instances.get(sectionEl);
    if (previous) previous.destroy();
    instances.set(sectionEl, new VibeLandingController(sectionEl));
  };

  const initAll = () => {
    const sections = document.querySelectorAll('.shopify-section');
    for (const sectionEl of sections) {
      mountSection(sectionEl);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  document.addEventListener('shopify:section:load', (event) => {
    mountSection(event.target);
  });

  document.addEventListener('shopify:section:unload', (event) => {
    const existing = instances.get(event.target);
    if (existing) {
      existing.destroy();
      instances.delete(event.target);
    }
  });
})();
