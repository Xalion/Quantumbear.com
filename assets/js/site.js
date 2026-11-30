(() => {
  'use strict';

  const announcer = document.getElementById('live-announcer');

  function announce(message) {
    if (!announcer) return;
    announcer.textContent = '';
    window.requestAnimationFrame(() => {
      announcer.textContent = message;
    });
  }

  /* ------------------------------------------------------------------------
     1. Responsive Site Navigation (ResizeObserver + native Popover)
     ------------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  const headerInner = header ? header.querySelector('.header-inner') : null;
  const menuBtn = header ? header.querySelector('.menu-button') : null;
  const siteMenu = document.getElementById('site-menu');
  const supportsPopover = Object.hasOwn(HTMLElement.prototype, 'popover');

  if (header && headerInner && menuBtn && siteMenu) {
    let lastWidth = 0;

    function syncNavbar() {
      const currentWidth = headerInner.getBoundingClientRect().width;
      const wasWide = header.classList.contains('is-wide');
      if (!wasWide && currentWidth <= lastWidth && lastWidth !== 0) {
        return;
      }
      lastWidth = currentWidth;

      const wasOpen =
        supportsPopover && siteMenu.matches(':popover-open');

      header.classList.add('is-measuring', 'is-wide');
      siteMenu.removeAttribute('popover');
      siteMenu.classList.remove('is-open-fallback');

      const fitsInline = headerInner.scrollWidth <= headerInner.clientWidth + 1;

      if (!fitsInline) {
        header.classList.remove('is-wide');
        if (supportsPopover) {
          siteMenu.setAttribute('popover', 'auto');
          if (wasOpen) {
            try {
              siteMenu.showPopover();
            } catch {
              /* ignore if already open */
            }
          }
        }
      }

      window.requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    }

    if (!supportsPopover) {
      menuBtn.addEventListener('click', () => {
        const open = siteMenu.classList.toggle('is-open-fallback');
        menuBtn.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && siteMenu.classList.contains('is-open-fallback')) {
          siteMenu.classList.remove('is-open-fallback');
          menuBtn.setAttribute('aria-expanded', 'false');
          menuBtn.focus();
        }
      });
    }

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => syncNavbar());
      ro.observe(headerInner);
      ro.observe(siteMenu);
    } else {
      window.addEventListener('resize', syncNavbar);
    }

    syncNavbar();
  }

  /* ------------------------------------------------------------------------
     2. Native <dialog> Screenshot Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));

  if (lightbox && triggers.length > 0) {
    const lbImg = document.getElementById('lightbox-image');
    const lbTitle = document.getElementById('lightbox-caption');
    const lbCounter = document.getElementById('lightbox-counter');
    const lbPrev = document.getElementById('lightbox-prev');
    const lbNext = document.getElementById('lightbox-next');
    const lbClose = document.getElementById('lightbox-close');
    let currentIndex = 0;

    function showSlide(index) {
      currentIndex = (index + triggers.length) % triggers.length;
      const item = triggers[currentIndex];
      const src = item.getAttribute('data-lightbox-src') || '';
      const alt = item.getAttribute('data-lightbox-alt') || '';
      const caption = item.getAttribute('data-lightbox-caption') || alt;

      if (lbImg) {
        lbImg.src = src;
        lbImg.alt = alt;
      }
      if (lbTitle) {
        lbTitle.textContent = caption;
      }
      if (lbCounter) {
        lbCounter.textContent = `${currentIndex + 1} / ${triggers.length}`;
      }
    }

    triggers.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        showSlide(idx);
        lightbox.showModal();
      });
    });

    if (lbPrev) {
      lbPrev.addEventListener('click', () => showSlide(currentIndex - 1));
    }
    if (lbNext) {
      lbNext.addEventListener('click', () => showSlide(currentIndex + 1));
    }
    if (lbClose) {
      lbClose.addEventListener('click', () => lightbox.close('close'));
    }

    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showSlide(currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showSlide(currentIndex + 1);
      }
    });

    lightbox.addEventListener('close', () => {
      lightbox.returnValue = '';
    });

    // Mandatory fallback for browsers without <dialog closedby="any"> (e.g. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, dlg) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      lightbox.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, lightbox);
      });
      lightbox.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, lightbox)) {
          lightbox.close('backdrop');
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Privacy-Enhanced YouTube Trailer Loader
     ------------------------------------------------------------------------ */
  const trailerContainer = document.querySelector('.trailer-embed[data-youtube-id]');
  if (trailerContainer) {
    const trailerBtn = trailerContainer.querySelector('.trailer-poster-btn');
    const youtubeId = (trailerContainer.getAttribute('data-youtube-id') || '').trim();

    if (trailerBtn) {
      trailerBtn.addEventListener('click', () => {
        if (!youtubeId || youtubeId === 'PLACEHOLDER_VIDEO_ID') {
          const label = trailerBtn.querySelector('.trailer-label');
          if (label) {
            label.textContent = 'Official trailer coming soon — Steam launch pending';
          }
          announce('Official trailer coming soon.');
          return;
        }

        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&rel=0`;
        iframe.title = 'Obsidian Border Official Trailer';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        trailerContainer.replaceChildren(iframe);
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Copy Email Helper
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    const defaultLabel = btn.textContent.trim();
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email') || '';
      if (!email) return;

      let copied = false;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const tmp = document.createElement('textarea');
        tmp.value = email;
        tmp.setAttribute('readonly', '');
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        try {
          copied = document.execCommand('copy');
        } catch {
          copied = false;
        }
        document.body.removeChild(tmp);
      }

      if (copied) {
        btn.textContent = 'Copied!';
        announce(`Copied ${email} to clipboard.`);
        window.setTimeout(() => {
          btn.textContent = defaultLabel;
        }, 2000);
      }
    });
  });
})();
