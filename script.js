/* ============================================================
   Simple Café — JavaScript
   Handles: Mobile menu, scroll effects, fade-in animations,
            and contact form validation/feedback
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     1. HEADER SCROLL EFFECT
     ---------------------------------------------------------- */
  const header = document.querySelector('.header');

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Run once on load

  /* ----------------------------------------------------------
     2. MOBILE HAMBURGER MENU
     ---------------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  const navOverlay = document.getElementById('navOverlay');
  const navLinks = document.querySelectorAll('.nav__link');

  /** Toggle the mobile nav open/closed */
  const toggleMenu = () => {
    const isOpen = nav.classList.toggle('nav--open');
    hamburger.classList.toggle('hamburger--active');
    navOverlay.classList.toggle('nav-overlay--visible');

    // Accessibility: update aria attributes
    hamburger.setAttribute('aria-expanded', isOpen);
    nav.setAttribute('aria-hidden', !isOpen);

    // Prevent background scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  /** Close the mobile nav */
  const closeMenu = () => {
    nav.classList.remove('nav--open');
    hamburger.classList.remove('hamburger--active');
    navOverlay.classList.remove('nav-overlay--visible');
    hamburger.setAttribute('aria-expanded', 'false');
    nav.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
  }

  if (navOverlay) {
    navOverlay.addEventListener('click', closeMenu);
  }

  // Close menu when a nav link is clicked (for SPA-like feel)
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('nav--open')) {
      closeMenu();
    }
  });

  /* ----------------------------------------------------------
     3. SCROLL FADE-IN ANIMATIONS (IntersectionObserver)
     ---------------------------------------------------------- */
  const fadeElements = document.querySelectorAll('.fade-in');
  const staggerElements = document.querySelectorAll('.stagger');

  if ('IntersectionObserver' in window) {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    };

    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in--visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    fadeElements.forEach(el => fadeObserver.observe(el));

    const staggerObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('stagger--visible');
          staggerObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    staggerElements.forEach(el => staggerObserver.observe(el));
  } else {
    // Fallback: just show everything
    fadeElements.forEach(el => el.classList.add('fade-in--visible'));
    staggerElements.forEach(el => el.classList.add('stagger--visible'));
  }

  /* ----------------------------------------------------------
     4. CONTACT FORM VALIDATION & FEEDBACK
     ---------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    const formFields = contactForm.querySelectorAll('.form-group__input, .form-group__textarea');

    /**
     * Validate a single field
     * @param {HTMLElement} field - The input/textarea element
     * @returns {boolean} Whether the field is valid
     */
    const validateField = (field) => {
      const value = field.value.trim();
      const errorEl = field.parentElement.querySelector('.form-group__error');
      let isValid = true;

      // Check required
      if (!value) {
        isValid = false;
        showError(field, errorEl, 'This field is required.');
        return isValid;
      }

      // Check email format
      if (field.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          isValid = false;
          showError(field, errorEl, 'Please enter a valid email address.');
          return isValid;
        }
      }

      // Valid — clear errors
      clearError(field, errorEl);
      return isValid;
    };

    /** Show error state on a field */
    const showError = (field, errorEl, message) => {
      field.classList.add('form-group__input--error');
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.add('form-group__error--visible');
      }
    };

    /** Clear error state from a field */
    const clearError = (field, errorEl) => {
      field.classList.remove('form-group__input--error');
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.remove('form-group__error--visible');
      }
    };

    // Real-time validation on blur
    formFields.forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        const errorEl = field.parentElement.querySelector('.form-group__error');
        if (field.classList.contains('form-group__input--error')) {
          clearError(field, errorEl);
        }
      });
    });

    // Form submission
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isFormValid = true;

      formFields.forEach(field => {
        if (!validateField(field)) {
          isFormValid = false;
        }
      });

      if (isFormValid) {
        // Hide the form and show success message
        const formContent = contactForm.querySelector('.contact-form__content');
        const formSuccess = contactForm.querySelector('.form-success');

        if (formContent && formSuccess) {
          formContent.style.display = 'none';
          formSuccess.classList.add('form-success--visible');
        }

        // Reset form data after a delay
        setTimeout(() => {
          contactForm.reset();
        }, 500);
      }
    });
  }

});
