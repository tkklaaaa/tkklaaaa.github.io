'use strict';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sidebar toggle on mobile
  const sidebar = document.querySelector('[data-sidebar]');
  const sidebarBtn = document.querySelector('[data-sidebar-btn]');

  if (sidebar && sidebarBtn) {
    sidebarBtn.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('active');
      sidebarBtn.setAttribute('aria-expanded', String(isOpen));
      const label = sidebarBtn.querySelector('span');
      const lang = localStorage.getItem('lang') || 'en';
      if (label && typeof TRANSLATIONS !== 'undefined') {
        label.textContent = TRANSLATIONS[lang][isOpen ? 'sidebar.hideContacts' : 'sidebar.showContacts'];
      }
    });
  }

  // 2. Page / Tab Navigation
  const navLinks = document.querySelectorAll('[data-nav-link]');
  const pages = document.querySelectorAll('[data-page]');

  navLinks.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.navTarget;
      navLinks.forEach((b) => b.classList.toggle('active', b === btn));
      pages.forEach((p) => p.classList.toggle('active', p.dataset.page === target));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // 3. Portfolio Category Filter
  const filterBtns = document.querySelectorAll('[data-filter-btn]');
  const filterItems = document.querySelectorAll('[data-filter-item]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filterBtn;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      filterItems.forEach((item) => {
        const match = category === 'all' || item.dataset.category === category;
        item.classList.toggle('active', match);
      });
    });
  });

  // 4. Lightbox Modal for Certificates & Photos
  const modalContainer = document.querySelector('[data-modal-container]');
  const modalOverlay = document.querySelector('[data-modal-overlay]');
  const modalClose = document.querySelector('[data-modal-close]');
  const modalImg = document.querySelector('[data-modal-img]');
  const modalTitle = document.querySelector('[data-modal-title]');
  const modalDesc = document.querySelector('[data-modal-desc]');
  const modalTriggers = document.querySelectorAll('[data-modal-trigger]');

  const closeModal = () => {
    if (!modalContainer) return;
    modalContainer.classList.remove('active');
    modalContainer.setAttribute('aria-hidden', 'true');
  };

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (!modalContainer) return;
      const lang = localStorage.getItem('lang') || 'en';
      const dict = (typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS[lang]) || {};

      modalImg.src = trigger.dataset.modalImg || '';
      modalTitle.textContent = dict[trigger.dataset.modalTitleKey] || '';
      modalDesc.textContent = dict[trigger.dataset.modalDescKey] || '';
      modalContainer.classList.add('active');
      modalContainer.setAttribute('aria-hidden', 'false');
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) modalOverlay.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // 5. Bilingual Switcher (EN / TH)
  const langBtns = document.querySelectorAll('[data-lang-btn]');

  const applyLanguage = (lang) => {
    if (typeof TRANSLATIONS === 'undefined' || !TRANSLATIONS[lang]) return;
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);

    langBtns.forEach((b) => b.classList.toggle('active', b.dataset.langBtn === lang));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key]) el.placeholder = dict[key];
    });
  };

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.langBtn));
  });

  const savedLang = localStorage.getItem('lang') || 'en';
  applyLanguage(savedLang);

  // 6. Contact Form -> mailto
  const contactForm = document.querySelector('[data-contact-form]');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.fullname.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();
      const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:phacharaphol09052548@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
