/**
 * Core Site Interactions
 * Sticky header, active section highlighting, mobile drawer,
 * scroll reveal observer, copy email button, WhatsApp inquiry form, back-to-top.
 */
(function () {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('back-to-top');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailLabel = document.getElementById('copy-email-label');
  const emailLink = document.getElementById('email-link');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  /* Header scroll state & Back-to-top visibility */
  function onScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', y > 24);
    }
    if (backToTop) {
      backToTop.classList.toggle('visible', y > 420);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Mobile navigation drawer */
  function setMenuOpen(isOpen) {
    if (!mainNav || !menuToggle) return;
    mainNav.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('menu-open', isOpen);
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mainNav.classList.contains('open')) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* Scroll-spy active navigation link */
  const sections = document.querySelectorAll('main section[id]');
  if (sections.length && 'IntersectionObserver' in window) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === `#${id}`);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => spyObserver.observe(section));
  }

  /* Scroll reveal animations */
  const revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length) {
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealItems.forEach((el) => revealObserver.observe(el));
    } else {
      revealItems.forEach((el) => el.classList.add('is-visible'));
    }
  }

  /* Copy email to clipboard */
  if (copyEmailBtn && emailLink) {
    copyEmailBtn.addEventListener('click', async () => {
      const address = emailLink.textContent.trim();
      try {
        await navigator.clipboard.writeText(address);
        copyEmailBtn.classList.add('copied');
        if (copyEmailLabel) copyEmailLabel.textContent = 'Copied!';
      } catch (err) {
        if (copyEmailLabel) copyEmailLabel.textContent = address;
      }
      setTimeout(() => {
        copyEmailBtn.classList.remove('copied');
        if (copyEmailLabel) copyEmailLabel.textContent = 'Copy';
      }, 2200);
    });
  }

  /* Contact form -> validated WhatsApp handoff */
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const service = document.getElementById('project-type').value;
      const message = document.getElementById('project-message').value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = 'Please fill in your name, email, and project details.';
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        formStatus.textContent = 'Please enter a valid email address.';
        return;
      }

      const text = encodeURIComponent(
        `Hello Hamza,\n\nName: ${name}\nEmail: ${email}\nProject Type: ${service}\n\n${message}`
      );
      const url = `https://wa.me/212642861345?text=${text}`;

      formStatus.textContent = 'Opening WhatsApp with your project brief...';
      window.open(url, '_blank', 'noopener,noreferrer');
      contactForm.reset();
    });
  }
})();
