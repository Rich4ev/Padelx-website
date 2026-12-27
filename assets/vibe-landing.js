/**
 * PadelX South Africa — Shopify Online Store 2.0 Section Script
 * Strictly scoped to `#shopify-section-<section.id>` so multiple sections and
 * theme scripts never conflict. Handles Shopify Theme Editor reloads cleanly.
 */
(function () {
  'use strict';

  var instances = new WeakMap();

  function shortestWrappedDelta(index, center, count) {
    var d = (index - center) % count;
    if (d > count / 2) d -= count;
    if (d < -count / 2) d += count;
    return d;
  }

  function smoothstep(edge0, edge1, x) {
    var t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function initVibeLanding(sectionEl) {
    if (!sectionEl) return;
    var root = sectionEl.querySelector('[data-vl-root]');
    if (!root) return;

    // Clean up any existing instance on this section (e.g. Theme Editor re-render)
    var prev = instances.get(sectionEl);
    if (prev && typeof prev.destroy === 'function') {
      prev.destroy();
    }

    var cleanups = [];
    var prefersReduced = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function listen(target, type, handler, opts) {
      if (!target) return;
      target.addEventListener(type, handler, opts);
      cleanups.push(function () {
        target.removeEventListener(type, handler, opts);
      });
    }

    /* ----------------------------------------------------------------------
       1. Mobile Navigation Menu
    ---------------------------------------------------------------------- */
    var menuToggle = root.querySelector('[data-vl-menu-toggle]');
    var mobileMenu = root.querySelector('[data-vl-mobile-menu]');

    if (menuToggle && mobileMenu) {
      var setMenuOpen = function (open) {
        mobileMenu.hidden = !open;
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      };

      listen(menuToggle, 'click', function () {
        setMenuOpen(mobileMenu.hidden);
      });

      mobileMenu.querySelectorAll('a, [data-vl-open-modal]').forEach(function (el) {
        listen(el, 'click', function () {
          setMenuOpen(false);
        });
      });
    }

    /* ----------------------------------------------------------------------
       2. Booking Modal
    ---------------------------------------------------------------------- */
    var modal = root.querySelector('[data-vl-modal]');
    var modalClose = root.querySelector('[data-vl-modal-close]');
    var lastFocused = null;

    if (modal) {
      var openModal = function () {
        lastFocused = document.activeElement;
        modal.hidden = false;
        if (modalClose) modalClose.focus();
      };
      var closeModal = function () {
        modal.hidden = true;
        if (lastFocused && typeof lastFocused.focus === 'function') {
          lastFocused.focus();
        }
      };

      root.querySelectorAll('[data-vl-open-modal]').forEach(function (btn) {
        listen(btn, 'click', openModal);
      });
      listen(modalClose, 'click', closeModal);
      listen(modal, 'click', function (e) {
        if (e.target === modal) closeModal();
      });
      listen(document, 'keydown', function (e) {
        if (e.key === 'Escape' && !modal.hidden) closeModal();
      });
    }

    /* ----------------------------------------------------------------------
       3. Liquid Arc 7-Card Hero Carousel
    ---------------------------------------------------------------------- */
    var fanMask = root.querySelector('[data-vl-fan-mask]');
    var arcCards = Array.prototype.slice.call(root.querySelectorAll('[data-vl-arc-card]'));

    if (fanMask && arcCards.length > 0) {
      var cardCount = arcCards.length;
      var centerIdx = Math.floor(cardCount / 2);
      var currentPos = centerIdx;
      var targetPos = centerIdx;
      var arcVelocity = 0;
      var arcDragging = false;
      var arcDragStartX = 0;
      var arcDragStartTarget = centerIdx;
      var arcDragDistance = 0;
      var arcLastTime = performance.now();
      var arcRafId = 0;

      var updateArc = function (now) {
        var dt = Math.min(0.05, (now - arcLastTime) / 1000);
        arcLastTime = now;

        if (prefersReduced) {
          currentPos = targetPos;
          arcVelocity = 0;
        } else {
          var stiffness = arcDragging ? 260 : 125;
          var damping = arcDragging ? 30 : 21;
          var displacement = targetPos - currentPos;
          var accel = displacement * stiffness - arcVelocity * damping;
          arcVelocity += accel * dt;
          currentPos += arcVelocity * dt;
        }

        var isMobile = window.innerWidth <= 720;
        var spacingX = isMobile ? 114 : 162;
        var maxVisibleOffset = 3.35;

        arcCards.forEach(function (el, i) {
          var offset = shortestWrappedDelta(i, currentPos, cardCount);
          var absOffset = Math.abs(offset);

          var edgeFade = 1 - smoothstep(2.0, maxVisibleOffset, absOffset);
          var centerFocus = Math.exp(-absOffset * absOffset * 0.22);

          var velocityTilt = prefersReduced ? 0 : Math.max(-6, Math.min(6, arcVelocity * 1.4));
          var angle = offset * 8.2 + velocityTilt * (0.35 + 0.65 * edgeFade);

          var wave = prefersReduced ? 0 : Math.sin(now * 0.0016 + i * 0.85) * 3.5 * edgeFade;
          var translateX = offset * spacingX;
          var translateY = absOffset * absOffset * (isMobile ? 7.5 : 10.5) + wave - 28;
          var scale = 0.8 + 0.28 * centerFocus;

          var zIndex = Math.round(100 - absOffset * 20);
          var brightness = 0.72 + 0.34 * centerFocus;
          var blur = Math.max(0, (absOffset - 1.85) * 1.1);

          el.style.zIndex = String(zIndex);
          el.style.opacity = String(edgeFade);
          el.style.pointerEvents = edgeFade > 0.15 ? 'auto' : 'none';
          el.style.filter = 'brightness(' + brightness.toFixed(3) + ') blur(' + blur.toFixed(2) + 'px)';
          el.style.transform =
            'translate3d(' + translateX.toFixed(2) + 'px, ' + translateY.toFixed(2) + 'px, 0) ' +
            'rotate(' + angle.toFixed(2) + 'deg) scale(' + scale.toFixed(3) + ')';
        });

        arcRafId = requestAnimationFrame(updateArc);
      };

      listen(fanMask, 'pointerdown', function (e) {
        if (e.target.closest('a')) return;
        arcDragging = true;
        arcDragStartX = e.clientX;
        arcDragStartTarget = targetPos;
        arcDragDistance = 0;
        fanMask.classList.add('is-dragging');
        if (fanMask.setPointerCapture) fanMask.setPointerCapture(e.pointerId);
      });

      listen(fanMask, 'pointermove', function (e) {
        if (!arcDragging) return;
        var dx = e.clientX - arcDragStartX;
        arcDragDistance = Math.max(arcDragDistance, Math.abs(dx));
        var sensitivity = window.innerWidth <= 720 ? 105 : 155;
        targetPos = arcDragStartTarget - dx / sensitivity;
      });

      var endArcDrag = function () {
        if (!arcDragging) return;
        arcDragging = false;
        fanMask.classList.remove('is-dragging');
        targetPos = Math.round(targetPos + arcVelocity * 0.08);
      };

      listen(fanMask, 'pointerup', endArcDrag);
      listen(fanMask, 'pointercancel', endArcDrag);

      listen(fanMask, 'wheel', function (e) {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          e.preventDefault();
          targetPos += e.deltaX * 0.0045;
        } else if (e.shiftKey) {
          e.preventDefault();
          targetPos += e.deltaY * 0.0045;
        }
      }, { passive: false });

      listen(fanMask, 'keydown', function (e) {
        if (e.key === 'ArrowLeft') targetPos = Math.round(targetPos) - 1;
        if (e.key === 'ArrowRight') targetPos = Math.round(targetPos) + 1;
      });

      arcCards.forEach(function (card, idx) {
        listen(card, 'click', function () {
          if (Math.abs(arcDragDistance) > 6) return;
          var currentMod = ((targetPos % cardCount) + cardCount) % cardCount;
          var delta = idx - currentMod;
          if (delta > cardCount / 2) delta -= cardCount;
          if (delta < -cardCount / 2) delta += cardCount;
          targetPos += delta;
        });
      });

      arcRafId = requestAnimationFrame(updateArc);
      cleanups.push(function () {
        cancelAnimationFrame(arcRafId);
      });
    }

    /* ----------------------------------------------------------------------
       4. Curved 3D Brand Slider
    ---------------------------------------------------------------------- */
    var curveStage = root.querySelector('[data-vl-curve-stage]');
    var curveCards = Array.prototype.slice.call(root.querySelectorAll('[data-vl-curve-card]'));

    if (curveStage && curveCards.length > 0 && !prefersReduced) {
      var curveOffset = 0;
      var curveVelocity = 0.45;
      var curveDragging = false;
      var curveHovered = false;
      var curveHasCapture = false;
      var curvePointerId = null;
      var curveDragStartX = 0;
      var curveDragStartOffset = 0;
      var curveDragDistance = 0;
      var curveRafId = 0;

      var renderCurve = function () {
        var firstRect = curveCards[0].getBoundingClientRect();
        var cardWidth = firstRect.width || 240;
        var spacing = cardWidth + Math.max(14, window.innerWidth * 0.016);
        var totalWidth = curveCards.length * spacing;

        if (!curveDragging) {
          var targetSpeed = curveHovered ? 0.08 : 0.45;
          curveVelocity += (targetSpeed - curveVelocity) * 0.06;
          curveOffset -= curveVelocity;
        }

        var half = totalWidth / 2;
        var stageHalf = curveStage.clientWidth * 0.56;

        curveCards.forEach(function (card, i) {
          var x = i * spacing + curveOffset;
          x = ((((x + half) % totalWidth) + totalWidth) % totalWidth) - half;

          var norm = Math.max(-1.35, Math.min(1.35, x / Math.max(360, stageHalf)));
          var arcY = norm * norm * 34;
          var rotateY = -norm * 18;
          var rotateZ = norm * 2.2;
          var scale = 1 - Math.min(0.14, norm * norm * 0.07);

          card.style.transform =
            'translate3d(' + x.toFixed(1) + 'px, calc(-50% + ' + arcY.toFixed(1) + 'px), 0) ' +
            'rotateY(' + rotateY.toFixed(2) + 'deg) ' +
            'rotateZ(' + rotateZ.toFixed(2) + 'deg) ' +
            'scale(' + scale.toFixed(3) + ')';
          card.style.zIndex = String(Math.round((1.5 - Math.abs(norm)) * 10));
        });

        curveRafId = requestAnimationFrame(renderCurve);
      };

      listen(curveStage, 'pointerenter', function () {
        curveHovered = true;
      });
      listen(curveStage, 'pointerleave', function () {
        curveHovered = false;
      });
      listen(curveStage, 'pointerdown', function (e) {
        if (e.button !== 0) return;
        if (e.target.closest('[data-vl-add-to-cart]')) return;
        curveDragging = true;
        curveHasCapture = false;
        curvePointerId = e.pointerId;
        curveDragStartX = e.clientX;
        curveDragStartOffset = curveOffset;
        curveDragDistance = 0;
        curveStage.classList.add('is-dragging');
      });
      listen(curveStage, 'pointermove', function (e) {
        if (!curveDragging) return;
        var dx = e.clientX - curveDragStartX;
        curveDragDistance = Math.max(curveDragDistance, Math.abs(dx));
        if (!curveHasCapture && Math.abs(dx) > 4 && curvePointerId !== null && curveStage.setPointerCapture) {
          curveHasCapture = true;
          curveStage.setPointerCapture(curvePointerId);
        }
        curveOffset = curveDragStartOffset + dx * 1.15;
      });

      var stopCurveDrag = function () {
        if (!curveDragging) return;
        curveDragging = false;
        curveHasCapture = false;
        curvePointerId = null;
        curveStage.classList.remove('is-dragging');
      };

      listen(curveStage, 'pointerup', stopCurveDrag);
      listen(curveStage, 'pointercancel', stopCurveDrag);

      curveCards.forEach(function (card) {
        listen(card, 'click', function (e) {
          if (curveDragDistance > 6) {
            e.preventDefault();
          }
        });
      });

      curveRafId = requestAnimationFrame(renderCurve);
      cleanups.push(function () {
        cancelAnimationFrame(curveRafId);
      });
    }

    /* ----------------------------------------------------------------------
       5. Optional Shopify `/cart/add.js` Quick-Add Handler
          Active only on brand cards where a merchant enters a Variant ID.
    ---------------------------------------------------------------------- */
    var cartStatus = root.querySelector('[data-vl-cart-status]');
    var showCartStatus = function (msg) {
      if (!cartStatus) return;
      cartStatus.textContent = msg;
    };

    root.querySelectorAll('[data-vl-add-to-cart]').forEach(function (btn) {
      listen(btn, 'click', function (e) {
        e.preventDefault();
        e.stopPropagation();

        var variantId = btn.getAttribute('data-variant-id');
        if (!variantId) {
          showCartStatus('Add a Shopify Variant ID in the Theme Editor to enable quick-add.');
          return;
        }

        var originalLabel = btn.textContent;
        btn.disabled = true;
        btn.textContent = 'Adding…';

        var cartRoot = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || '/';
        fetch(cartRoot + 'cart/add.js', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            items: [{ id: Number(variantId), quantity: 1 }],
          }),
        })
          .then(function (res) {
            if (!res.ok) throw new Error('Could not add item to cart');
            return res.json();
          })
          .then(function (data) {
            btn.textContent = 'Added';
            showCartStatus('Added to your cart.');
            document.dispatchEvent(new CustomEvent('cart:refresh', { detail: data }));
            root.dispatchEvent(new CustomEvent('vl:cart-added', { bubbles: true, detail: data }));
            setTimeout(function () {
              btn.textContent = originalLabel;
              btn.disabled = false;
            }, 1800);
          })
          .catch(function () {
            btn.textContent = originalLabel;
            btn.disabled = false;
            showCartStatus('Unable to add item right now. Please try the product page.');
          });
      });
    });

    /* ----------------------------------------------------------------------
       6. Scroll Reveal & Counters (Scoped to section root)
    ---------------------------------------------------------------------- */
    var revealEls = root.querySelectorAll('.vl-reveal');
    var doneCounters = new WeakSet();

    var animateCounter = function (el) {
      var target = parseInt(el.getAttribute('data-target') || '0', 10);
      var suffix = el.getAttribute('data-suffix') || '';
      if (prefersReduced || isNaN(target)) {
        el.textContent = target + suffix;
        return;
      }
      var duration = 1100;
      var start = performance.now();
      var tick = function (now) {
        var p = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window) || prefersReduced) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    } else {
      var obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              entry.target.querySelectorAll('[data-vl-counter]').forEach(function (c) {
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

      revealEls.forEach(function (el) {
        obs.observe(el);
      });

      cleanups.push(function () {
        obs.disconnect();
      });
    }

    instances.set(sectionEl, {
      destroy: function () {
        cleanups.forEach(function (fn) {
          fn();
        });
      },
    });
  }

  function initAll() {
    document.querySelectorAll('.shopify-section').forEach(function (sectionEl) {
      if (sectionEl.querySelector('[data-vl-root]')) {
        initVibeLanding(sectionEl);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  // Shopify Online Store 2.0 Theme Editor lifecycle hooks
  document.addEventListener('shopify:section:load', function (e) {
    if (e.target && e.target.querySelector('[data-vl-root]')) {
      initVibeLanding(e.target);
    }
  });

  document.addEventListener('shopify:section:unload', function (e) {
    var inst = instances.get(e.target);
    if (inst && typeof inst.destroy === 'function') {
      inst.destroy();
      instances.delete(e.target);
    }
  });
})();
