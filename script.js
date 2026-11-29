/* ==========================================================================
   ARCADIA DENTAL — Interactive Studio Logic & Configuration
   ========================================================================== */

/**
 * CLINIC CONFIGURATION
 * Replace `whatsappNumber` (country code + number, digits only, no "+" or spaces)
 * and display/phone values with the real clinic's details before live deployment.
 */
var CLINIC_CONFIG = {
  clinicName: 'ARCADIA DENTAL',
  whatsappNumber: '919800000000', // PLACEHOLDER DEMO NUMBER — Replace before deployment
  phoneDisplay: '+91 98000 00000 (Demo)',
  phoneHref: 'tel:+919800000000'
};

var THEMES = {
  'calm-sage': {
    label: 'Calm Sage',
    dots: ['#F7F8F5', '#427C78', '#1F3535']
  },
  'ivory-luxury': {
    label: 'Ivory Luxury',
    dots: ['#F5EFE6', '#B78B58', '#34302A']
  },
  'ocean-clinical': {
    label: 'Ocean Clinical',
    dots: ['#F3F8FC', '#5296C8', '#18344F']
  },
  'rose-stone': {
    label: 'Rose & Stone',
    dots: ['#FAF7F2', '#B76E67', '#413332']
  }
};

var TREATMENT_DETAILS = {
  'General Dentistry': {
    image: 'https://images.pexels.com/photos/3845766/pexels-photo-3845766.jpeg?auto=compress&cs=tinysrgb&w=1000',
    alt: 'Dentist conducting a gentle routine dental checkup in a bright modern suite',
    summary: 'Calm, thorough preventive dentistry focused on early detection, gentle hygiene cleanings and conservative restoration.',
    points: [
      'Comprehensive oral & gum wellness examination with clear visual explanations',
      'Gentle ultrasonic scaling and enamel polishing',
      'Low-dose digital X-rays reviewed together on screen',
      'Tooth-colored conservative restorations when needed'
    ]
  },
  'Teeth Whitening': {
    image: 'https://images.pexels.com/photos/6627572/pexels-photo-6627572.jpeg?auto=compress&cs=tinysrgb&w=1000',
    alt: 'Dentist matching natural enamel tooth shade carefully with a patient',
    summary: 'Thoughtful shade brightening calibrated to keep teeth luminous and lifelike while safeguarding enamel comfort.',
    points: [
      'Enamel and gum suitability check prior to brightening',
      'Custom-calibrated in-studio or take-home tray options',
      'Desensitizing care protocols for comfortable sessions',
      'Guidance for maintaining natural brightness between visits'
    ]
  },
  'Dental Implants': {
    image: 'https://images.unsplash.com/photo-1609918438269-9a4c5f8fe3a4?auto=format&fit=crop&w=1000&q=80',
    alt: 'Detailed ceramic dental crown and precision implant restoration model',
    summary: '3D-guided implant planning and custom ceramic restorations designed for long-term comfort, stability and natural aesthetics.',
    points: [
      'Digital 3D CBCT imaging and personalized bone-support evaluation',
      'Step-by-step surgical and healing timeline explained clearly',
      'Biocompatible titanium/ceramic implant options',
      'Custom shade-matched final crown crafted for natural bite balance'
    ]
  },
  'Invisalign & Orthodontics': {
    image: 'https://images.pexels.com/photos/3845985/pexels-photo-3845985.jpeg?auto=compress&cs=tinysrgb&w=1000',
    alt: 'Clean minimalist hand holding a transparent orthodontic clear aligner',
    summary: 'Discreet, removable clear aligners planned digitally so you can straighten your teeth comfortably around everyday life.',
    points: [
      'Mess-free digital intraoral scan instead of traditional putty moulds',
      'Visual preview of projected tooth movement stages',
      'Smooth, transparent aligners easy to remove for meals and brushing',
      'Dedicated retention guidance to preserve long-term alignment'
    ]
  },
  'Root Canal Treatment': {
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80',
    alt: 'Dental clinician examining detailed 3D root anatomy scans on a lightbox',
    summary: 'Modern, gentle endodontic care designed to calm tooth pain, resolve deep infection cleanly and save your natural tooth.',
    points: [
      'Effective local numbing and calm pacing before treatment begins',
      'Optical magnification and rotary precision cleaning',
      'Clear guidance on protective crown restoration afterward',
      'Attentive follow-up check to ensure comfortable recovery'
    ]
  },
  'Veneers & Smile Design': {
    image: 'https://images.pexels.com/photos/3845623/pexels-photo-3845623.jpeg?auto=compress&cs=tinysrgb&w=1000',
    alt: 'Clinician consulting with a smiling patient while selecting natural porcelain shade options',
    summary: 'Tailored cosmetic artistry balancing tooth proportions, natural translucency and conservative enamel preparation.',
    points: [
      'Facial-harmony smile assessment aligned with your preferences',
      'Trial smile preview so you can evaluate shape and balance first',
      'Handcrafted ultra-thin porcelain veneers with lifelike texture',
      'Personalized care recommendations to protect your restoration'
    ]
  }
};

(function () {
  'use strict';

  var THEME_STORAGE_KEY = 'arcadia_demo_theme';
  var toastTimer = null;
  var lastFocusedElement = null;

  /* ------------------------------------------------------------------------
     1. THEME STUDIO CONTROLLER
     ------------------------------------------------------------------------ */
  var themeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-theme-choice]'));
  var themeStudio = document.getElementById('theme-studio');
  var mobileThemeBtn = document.getElementById('theme-mobile-trigger');
  var mobileActiveDots = document.getElementById('mobile-active-dots');
  var footerThemeName = document.getElementById('footer-theme-name');

  function applyTheme(themeId, announce) {
    if (!THEMES[themeId]) {
      themeId = 'calm-sage';
    }
    document.documentElement.setAttribute('data-theme', themeId);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, themeId);
    } catch (e) {}

    themeButtons.forEach(function (btn) {
      var isSelected = btn.getAttribute('data-theme-choice') === themeId;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    if (mobileActiveDots && THEMES[themeId]) {
      var dots = mobileActiveDots.querySelectorAll('.dot');
      THEMES[themeId].dots.forEach(function (color, index) {
        if (dots[index]) {
          dots[index].style.backgroundColor = color;
        }
      });
    }

    if (footerThemeName && THEMES[themeId]) {
      footerThemeName.textContent = THEMES[themeId].label;
    }

    if (announce && THEMES[themeId]) {
      showToast('Theme switched to ' + THEMES[themeId].label);
    }
  }

  function toggleMobileThemePanel(forceOpen) {
    if (!themeStudio || !mobileThemeBtn) return;
    var isOpen = typeof forceOpen === 'boolean'
      ? forceOpen
      : !themeStudio.classList.contains('is-panel-open');
    themeStudio.classList.toggle('is-panel-open', isOpen);
    mobileThemeBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  themeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var chosen = btn.getAttribute('data-theme-choice');
      applyTheme(chosen, true);
      if (window.innerWidth <= 900) {
        toggleMobileThemePanel(false);
      }
    });
  });

  if (mobileThemeBtn) {
    mobileThemeBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleMobileThemePanel();
    });
  }

  document.addEventListener('click', function (e) {
    if (themeStudio && themeStudio.classList.contains('is-panel-open')) {
      if (!themeStudio.contains(e.target)) {
        toggleMobileThemePanel(false);
      }
    }
  });

  // Auto-collapse mobile theme popover on scroll so it never covers content while scrolling
  window.addEventListener('scroll', function () {
    if (themeStudio && themeStudio.classList.contains('is-panel-open')) {
      toggleMobileThemePanel(false);
    }
  }, { passive: true });

  // Sync initial UI state with pre-painted theme
  var initialTheme = document.documentElement.getAttribute('data-theme') || 'calm-sage';
  applyTheme(initialTheme, false);

  /* ------------------------------------------------------------------------
     2. STICKY HEADER, SCROLLSPY & MOBILE MENU
     ------------------------------------------------------------------------ */
  var siteHeader = document.getElementById('site-header');
  var menuToggle = document.getElementById('menu-toggle');
  var mobileDrawer = document.getElementById('mobile-drawer');
  var mobileBackdrop = document.getElementById('mobile-backdrop');
  var drawerCloseBtn = document.getElementById('drawer-close-btn');
  var mobileNavLinks = Array.prototype.slice.call(document.querySelectorAll('.mobile-nav-link, .mobile-drawer-cta'));
  var desktopNavLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));

  function updateHeaderOnScroll() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 18);
  }

  window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
  updateHeaderOnScroll();

  function setDrawerOpen(open) {
    if (!mobileDrawer || !menuToggle || !mobileBackdrop) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileBackdrop.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';

    if (open) {
      lastFocusedElement = document.activeElement;
      if (drawerCloseBtn) {
        drawerCloseBtn.focus();
      }
    } else if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      var currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!currentlyOpen);
    });
  }

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', function () {
      setDrawerOpen(false);
    });
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', function () {
      setDrawerOpen(false);
    });
  }

  mobileNavLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      setDrawerOpen(false);
    });
  });

  // Active nav link tracking on scroll
  var trackedSections = ['home', 'treatments', 'approach', 'gallery', 'reviews', 'contact']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function updateActiveNavLink() {
    if (!trackedSections.length || !desktopNavLinks.length) return;
    var scrollPos = window.scrollY + 180;
    var activeId = trackedSections[0].getAttribute('id');

    trackedSections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) {
        activeId = section.getAttribute('id');
      }
    });

    desktopNavLinks.forEach(function (link) {
      var matches = link.getAttribute('href') === '#' + activeId;
      link.classList.toggle('is-active', matches);
    });
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  updateActiveNavLink();

  /* ------------------------------------------------------------------------
     3. RESTRAINED SCROLL REVEAL (IntersectionObserver)
     ------------------------------------------------------------------------ */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.08
    });

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     4. TREATMENT DETAIL MODAL & PRE-SELECTION
     ------------------------------------------------------------------------ */
  var modal = document.getElementById('treatment-modal');
  var modalTitle = document.getElementById('modal-title');
  var modalImage = document.getElementById('modal-image');
  var modalSummary = document.getElementById('modal-summary');
  var modalPoints = document.getElementById('modal-points');
  var modalClose = document.getElementById('modal-close');
  var modalDismissBtn = document.getElementById('modal-dismiss-btn');
  var modalBookBtn = document.getElementById('modal-book-btn');
  var treatmentSelect = document.getElementById('booking-treatment');
  var activeModalTreatment = '';

  function openTreatmentModal(treatmentName) {
    var data = TREATMENT_DETAILS[treatmentName];
    if (!modal || !data) return;

    lastFocusedElement = document.activeElement;
    activeModalTreatment = treatmentName;

    modalTitle.textContent = treatmentName;
    modalImage.src = data.image;
    modalImage.alt = data.alt;
    modalSummary.textContent = data.summary;

    modalPoints.innerHTML = '';
    data.points.forEach(function (point) {
      var li = document.createElement('li');
      li.textContent = point;
      modalPoints.appendChild(li);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeTreatmentModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }

  document.querySelectorAll('[data-open-treatment]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      openTreatmentModal(trigger.getAttribute('data-open-treatment'));
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeTreatmentModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeTreatmentModal);

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeTreatmentModal();
      }
    });
  }

  function preselectTreatmentAndScroll(name) {
    if (treatmentSelect && name) {
      treatmentSelect.value = name;
    }
    var target = document.getElementById('appointment');
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      setTimeout(function () {
        var nameInput = document.getElementById('booking-name');
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 450);
    }
  }

  if (modalBookBtn) {
    modalBookBtn.addEventListener('click', function () {
      var chosen = activeModalTreatment;
      closeTreatmentModal();
      preselectTreatmentAndScroll(chosen);
    });
  }

  document.querySelectorAll('[data-select-treatment]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      preselectTreatmentAndScroll(link.getAttribute('data-select-treatment'));
    });
  });

  // Global Escape handler for drawer, modal, and mobile theme panel
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (modal && !modal.hidden) {
        closeTreatmentModal();
      } else if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      } else if (themeStudio && themeStudio.classList.contains('is-panel-open')) {
        toggleMobileThemePanel(false);
      }
    }
  });

  /* ------------------------------------------------------------------------
     5. FAQ ACCORDION
     ------------------------------------------------------------------------ */
  var faqTriggers = Array.prototype.slice.call(document.querySelectorAll('.faq-trigger'));

  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var targetId = trigger.getAttribute('aria-controls');
      var targetPanel = document.getElementById(targetId);
      if (!targetPanel) return;

      var isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Close other panels for clean single-focus reading
      faqTriggers.forEach(function (other) {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          var otherPanel = document.getElementById(other.getAttribute('aria-controls'));
          if (otherPanel) otherPanel.classList.remove('is-open');
        }
      });

      trigger.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
      targetPanel.classList.toggle('is-open', !isExpanded);
    });
  });

  /* ------------------------------------------------------------------------
     6. CLINIC CONTACT HYDRATION & FOOTER DEMO ACTIONS
     ------------------------------------------------------------------------ */
  var contactPhoneLink = document.getElementById('contact-phone-link');
  var btnCallClinic = document.getElementById('btn-call-clinic');
  var footerPhoneLink = document.getElementById('footer-phone-link');
  var btnWhatsappDirect = document.getElementById('btn-whatsapp-direct');
  var currentYearEl = document.getElementById('current-year');

  if (contactPhoneLink) {
    contactPhoneLink.href = CLINIC_CONFIG.phoneHref;
    contactPhoneLink.textContent = CLINIC_CONFIG.phoneDisplay;
  }
  if (btnCallClinic) {
    btnCallClinic.href = CLINIC_CONFIG.phoneHref;
  }
  if (footerPhoneLink) {
    footerPhoneLink.href = CLINIC_CONFIG.phoneHref;
    footerPhoneLink.textContent = CLINIC_CONFIG.phoneDisplay;
  }
  if (btnWhatsappDirect) {
    var quickMsg = 'Hello ' + CLINIC_CONFIG.clinicName + ', I would like to inquire about dental appointments.';
    btnWhatsappDirect.href = 'https://wa.me/' + CLINIC_CONFIG.whatsappNumber + '?text=' + encodeURIComponent(quickMsg);
  }
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  document.querySelectorAll('[data-demo-social]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var network = btn.getAttribute('data-demo-social');
      showToast('Demo showcase: Connect the clinic\'s real ' + network + ' link before launch.');
    });
  });

  /* ------------------------------------------------------------------------
     7. APPOINTMENT BOOKING FORM VALIDATION & WHATSAPP LAUNCHER
     ------------------------------------------------------------------------ */
  var bookingForm = document.getElementById('booking-form');
  var dateInput = document.getElementById('booking-date');
  var bookingFeedback = document.getElementById('booking-feedback');

  // Prevent picking dates in the past
  if (dateInput) {
    var today = new Date();
    var yyyy = today.getFullYear();
    var mm = String(today.getMonth() + 1).padStart(2, '0');
    var dd = String(today.getDate()).padStart(2, '0');
    dateInput.setAttribute('min', yyyy + '-' + mm + '-' + dd);
  }

  function setFieldError(inputId, errorId, message) {
    var input = document.getElementById(inputId);
    var errorEl = document.getElementById(errorId);
    if (input) {
      if (message) {
        input.setAttribute('aria-invalid', 'true');
      } else {
        input.removeAttribute('aria-invalid');
      }
    }
    if (errorEl) {
      errorEl.textContent = message || '';
    }
  }

  function clearAllErrors() {
    setFieldError('booking-name', 'error-name', '');
    setFieldError('booking-age', 'error-age', '');
    setFieldError('booking-gender', 'error-gender', '');
    setFieldError('booking-mobile', 'error-mobile', '');
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate) return 'Not specified';
    var parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    return parts[2] + '/' + parts[1] + '/' + parts[0];
  }

  // Clear error cleanly on input
  [
    ['booking-name', 'error-name'],
    ['booking-age', 'error-age'],
    ['booking-gender', 'error-gender'],
    ['booking-mobile', 'error-mobile']
  ].forEach(function (pair) {
    var el = document.getElementById(pair[0]);
    if (el) {
      el.addEventListener('input', function () {
        setFieldError(pair[0], pair[1], '');
      });
      el.addEventListener('change', function () {
        setFieldError(pair[0], pair[1], '');
      });
    }
  });

  if (bookingForm) {
    // Keep mobile Theme Studio out of the way while user is actively interacting with form inputs
    bookingForm.addEventListener('focusin', function (e) {
      if (themeStudio && window.innerWidth <= 900) {
        toggleMobileThemePanel(false);
        if (e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) {
          themeStudio.classList.add('is-hidden-for-input');
        }
      }
    });

    bookingForm.addEventListener('focusout', function () {
      if (!themeStudio) return;
      setTimeout(function () {
        var active = document.activeElement;
        if (!active || !bookingForm.contains(active) || !/^(INPUT|SELECT|TEXTAREA)$/.test(active.tagName)) {
          themeStudio.classList.remove('is-hidden-for-input');
        }
      }, 120);
    });

    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearAllErrors();

      var nameEl = document.getElementById('booking-name');
      var ageEl = document.getElementById('booking-age');
      var genderEl = document.getElementById('booking-gender');
      var mobileEl = document.getElementById('booking-mobile');
      var treatmentEl = document.getElementById('booking-treatment');
      var messageEl = document.getElementById('booking-message');

      var fullName = nameEl ? nameEl.value.trim() : '';
      var ageRaw = ageEl ? ageEl.value.trim() : '';
      var ageNum = Number(ageRaw);
      var gender = genderEl ? genderEl.value.trim() : '';
      var mobileRaw = mobileEl ? mobileEl.value.trim() : '';
      var mobileDigits = mobileRaw.replace(/\D/g, '');
      var treatment = treatmentEl && treatmentEl.value ? treatmentEl.value.trim() : 'Not specified';
      var prefDate = dateInput && dateInput.value ? formatDisplayDate(dateInput.value) : 'Not specified';
      var messageText = messageEl && messageEl.value.trim() ? messageEl.value.trim() : 'None';

      var firstInvalid = null;

      if (!fullName || fullName.length < 2) {
        setFieldError('booking-name', 'error-name', 'Please enter your full name.');
        firstInvalid = firstInvalid || nameEl;
      }

      if (!ageRaw || isNaN(ageNum) || !Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
        setFieldError('booking-age', 'error-age', 'Please enter a valid age (1–120).');
        firstInvalid = firstInvalid || ageEl;
      }

      if (!gender) {
        setFieldError('booking-gender', 'error-gender', 'Please select your gender option.');
        firstInvalid = firstInvalid || genderEl;
      }

      if (!mobileRaw || mobileDigits.length < 10 || mobileDigits.length > 15) {
        setFieldError('booking-mobile', 'error-mobile', 'Please enter a valid 10–15 digit mobile number.');
        firstInvalid = firstInvalid || mobileEl;
      }

      if (firstInvalid) {
        firstInvalid.focus();
        if (bookingFeedback) {
          bookingFeedback.hidden = true;
        }
        return;
      }

      var whatsappMessage = [
        'Hello ' + CLINIC_CONFIG.clinicName + ',',
        '',
        'I would like to request an appointment.',
        '',
        'Name: ' + fullName,
        'Age: ' + ageNum,
        'Gender: ' + gender,
        'Mobile: ' + mobileRaw,
        'Treatment: ' + treatment,
        'Preferred Date: ' + prefDate,
        'Message: ' + messageText,
        '',
        'Please contact me regarding appointment availability.'
      ].join('\n');

      var waUrl = 'https://wa.me/' + CLINIC_CONFIG.whatsappNumber + '?text=' + encodeURIComponent(whatsappMessage);

      // Open WhatsApp in new tab/window
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      // Show honest local confirmation draft (explicitly NOT confirming an appointment)
      if (bookingFeedback) {
        bookingFeedback.innerHTML = '';
        var note = document.createElement('span');
        note.textContent = 'Your appointment request has been prepared in WhatsApp. Please send the message there — our team will follow up to confirm availability.';
        var link = document.createElement('a');
        link.href = waUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Open WhatsApp message again';
        bookingFeedback.appendChild(note);
        bookingFeedback.appendChild(document.createElement('br'));
        bookingFeedback.appendChild(link);
        bookingFeedback.hidden = false;
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. TOAST HELPER
     ------------------------------------------------------------------------ */
  function showToast(text) {
    var toast = document.getElementById('studio-toast');
    if (!toast) return;
    toast.textContent = text;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 2400);
  }
})();
