// GoVibez — shared UI enhancements

document.addEventListener('DOMContentLoaded', () => {
  // Sticky navbar shadow on scroll
  const navbar = document.querySelector('.gv-navbar');
  if (navbar) {
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Hamburger navigation menu
  const menuBtn = document.getElementById('gvMenuBtn');
  const navMenu = document.getElementById('gvNavMenu');

  const setMenu = (open) => {
    if (!menuBtn || !navMenu) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    navMenu.classList.toggle('open', open);
  };

  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenu(!navMenu.classList.contains('open'));
    });

    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && e.target !== menuBtn && !menuBtn.contains(e.target)) {
        setMenu(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMenu(false);
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });
  }

  // Hero search: prevent past dates
  const checkin = document.getElementById('sCheckin');
  const checkout = document.getElementById('sCheckout');
  if (checkin && checkout) {
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    checkin.min = today;
    checkout.min = tomorrow;
    checkin.addEventListener('change', () => {
      checkout.min = checkin.value || tomorrow;
    });
  }

  const bookingForm = document.getElementById('bookingForm');
  const bookingSuccess = document.getElementById('bookingSuccess');
  const startDate = document.getElementById('startDate');
  const endDate = document.getElementById('endDate');
  if (bookingForm && bookingSuccess && startDate && endDate) {
    const today = new Date().toISOString().split('T')[0];
    startDate.min = today;
    endDate.min = today;
    startDate.addEventListener('change', () => {
      endDate.min = startDate.value || today;
    });

    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      bookingSuccess.hidden = false;
      bookingForm.reset();
      endDate.min = startDate.value || today;
    });
  }

  const contactForm = document.getElementById('contactForm');
  const contactFormNotice = document.getElementById('contactFormNotice');
  if (contactForm && contactFormNotice) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      contactFormNotice.hidden = false;
    });
  }

  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', (event) => {
      event.preventDefault();
      window.location.href = 'signin.html';
    });
  }

  const signinForm = document.getElementById('signinForm');
  if (signinForm) {
    signinForm.addEventListener('submit', (event) => {
      event.preventDefault();
      window.location.href = 'index.html';
    });
  }

  // Reveal-on-scroll animation
  const revealEls = document.querySelectorAll('.gv-reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // Show selected package name inside the booking modal
  const bookingModal = document.getElementById('bookingModal');
  const packageLabel = document.getElementById('bookingPackageName');
  if (bookingModal && packageLabel) {
    bookingModal.addEventListener('show.bs.modal', (event) => {
      const btn = event.relatedTarget;
      const name = btn ? btn.getAttribute('data-package') : '';
      packageLabel.textContent = name ? `Package: ${name}` : '';
    });
  }
});
