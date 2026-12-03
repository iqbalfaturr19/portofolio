// Year setup
document.querySelector("#year").textContent = new Date().getFullYear();

// Scroll-Spy and Active Link Handling for Floating Pill Navigation
document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.floating-nav-item');
  const targets = Array.from(navItems)
    .map(nav => document.querySelector(nav.getAttribute('href')))
    .filter(Boolean);

  function setActive(id) {
    navItems.forEach(nav => {
      nav.classList.toggle('active', nav.getAttribute('href') === '#' + id);
    });
  }

  function updateScrollSpy() {
    const scrollY = window.scrollY;
    const docHeight = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight
    );

    // Jika sudah mendekati dasar halaman, paksa aktifkan item terakhir (#contact)
    if (window.innerHeight + scrollY >= docHeight - 60 && targets.length) {
      setActive(targets[targets.length - 1].id);
      return;
    }

    // Cek posisi section berdasarkan garis 40% dari atas viewport
    const triggerPoint = scrollY + window.innerHeight * 0.4;
    let currentId = targets[0]?.id;

    for (const el of targets) {
      const top = el.getBoundingClientRect().top + scrollY;
      if (triggerPoint >= top) {
        currentId = el.id;
      }
    }

    if (currentId) setActive(currentId);
  }

  window.addEventListener('scroll', updateScrollSpy, { passive: true });
  window.addEventListener('resize', updateScrollSpy, { passive: true });
  updateScrollSpy();
});


// Contact Modal Functionality
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.querySelector('#contact-modal');
  const triggerBtn = document.querySelector('.contact-modal-trigger');
  const closeBtn = document.querySelector('.contact-modal-close');
  const backdrop = document.querySelector('.contact-modal-backdrop');

  if (!modal || !triggerBtn) return;

  function openModal(e) {
    e.preventDefault();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    triggerBtn.focus();
  }

  triggerBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
});


