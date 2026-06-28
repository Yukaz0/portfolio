/**
 * Portfolio — script.js
 * Nav toggle, scroll effects, typing animation, back-to-top,
 * contact toast, scroll reveal (IntersectionObserver).
 */

(function () {
  'use strict';

  /* ============================================================
   *  NAV — Hamburger Toggle + Close on Link Click
   * ============================================================ */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  function closeMenu() {
    if (!navMenu || !hamburger) return;
    navMenu.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  function openMenu() {
    if (!navMenu || !hamburger) return;
    navMenu.classList.add('open');
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
  }

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      if (navMenu.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  // Close menu when a nav link is clicked (mobile)
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeMenu();
    });
  });

  /* ============================================================
   *  NAV — Scroll Background Change (> 50px)
   * ============================================================ */
  const navbar = document.getElementById('navbar');

  function updateNavBg() {
    if (!navbar) return;
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNavBg, { passive: true });
  // Initial check in case page loaded scrolled
  updateNavBg();

  /* ============================================================
   *  ACTIVE SECTION HIGHLIGHT — IntersectionObserver
   * ============================================================ */
  const sections = document.querySelectorAll('section[id]');

  function highlightNav() {
    if (!sections.length) return;

    if (typeof IntersectionObserver === 'undefined') {
      // Fallback: highlight first section's nav link
      navLinks.forEach(function (link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#hero') {
          link.classList.add('active');
        }
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(function (link) {
              link.classList.remove('active');
              if (link.getAttribute('href') === '#' + id) {
                link.classList.add('active');
              }
            });
          }
        });
      },
      {
        rootMargin: '-80px 0px -50% 0px',
        threshold: 0,
      }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  highlightNav();

  /* ============================================================
   *  TYPING EFFECT — Rotating Roles
   * ============================================================ */
  var roles = [
    'Senior Technical Architect',
    'Industrial Automation Engineer',
    'Crypto Quant Trader',
  ];

  /**
   * Start a typing + deleting carousel on the given element.
   * @param {HTMLElement} el  — the element to type into
   * @param {string[]}    words — array of strings to cycle through
   * @param {number}       typeSpeed  — ms per character typed (default 80)
   * @param {number}       deleteSpeed — ms per character deleted (default 40)
   * @param {number}       pause      — ms pause between words (default 2000)
   */
  function typeWords(el, words, typeSpeed, deleteSpeed, pause) {
    typeSpeed = typeSpeed || 80;
    deleteSpeed = deleteSpeed || 40;
    pause = pause || 2000;

    var wordIndex = 0;
    var charIndex = 0;
    var isDeleting = false;

    function tick() {
      var current = words[wordIndex];

      if (isDeleting) {
        el.textContent = current.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(tick, typeSpeed);
          return;
        }
        setTimeout(tick, deleteSpeed);
      } else {
        el.textContent = current.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === current.length) {
          isDeleting = true;
          setTimeout(tick, pause);
          return;
        }
        setTimeout(tick, typeSpeed);
      }
    }

    tick();
  }

  var typingEl = document.getElementById('typing-text');
  if (typingEl) {
    typeWords(typingEl, roles, 70, 35, 2200);
  }

  /* ============================================================
   *  BACK TO TOP — Visibility (> 300px)
   * ============================================================ */
  var backToTop = document.getElementById('backToTop');

  function updateBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();

  /* ============================================================
   *  CONTACT FORM — Toast (prevent default, show, auto-hide 3s)
   * ============================================================ */
  var contactForm = document.querySelector('.contact-form');

  function showToast(message) {
    // Remove existing toast if any
    var existing = document.querySelector('.toast');
    if (existing) {
      existing.remove();
    }

    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    // Trigger reflow for transition
    void toast.offsetWidth;
    toast.classList.add('show');

    setTimeout(function () {
      toast.classList.remove('show');
      // Remove from DOM after transition
      setTimeout(function () {
        if (toast.parentNode) {
          toast.remove();
        }
      }, 400);
    }, 3000);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      showToast('Message sent! (demo — not actually delivered)');
      contactForm.reset();
    });
  }

  /* ============================================================
   *  SCROLL REVEAL — IntersectionObserver on .reveal elements
   * ============================================================ */
  var revealEls = document.querySelectorAll('.reveal');

  if (revealEls.length > 0) {
    if (typeof IntersectionObserver === 'undefined') {
      // Fallback: reveal all immediately
      revealEls.forEach(function (el) {
        el.classList.add('revealed');
      });
    } else {
      var revealObserver = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              obs.unobserve(entry.target);
            }
          });
        },
        {
          rootMargin: '0px 0px -60px 0px',
          threshold: 0.1,
        }
      );

      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });
    }
  }
})();
