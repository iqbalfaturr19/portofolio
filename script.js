// Scroll-Spy and Active Link Handling for Floating Pill Navigation
document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.floating-nav-item, .floating-nav a');
  const targets = Array.from(navItems)
    .map(nav => {
      const href = nav.getAttribute('href');
      if (!href || !href.startsWith('#')) return null;
      return document.querySelector(href);
    })
    .filter(Boolean);

  function setActive(id) {
    navItems.forEach(nav => {
      const href = nav.getAttribute('href');
      const isActive = href === '#' + id;
      nav.classList.toggle('active', isActive);
      if (isActive) {
        nav.setAttribute('aria-current', 'page');
      } else {
        nav.removeAttribute('aria-current');
      }
    });
  }

  function updateScrollSpy() {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight
    );
    const winHeight = window.innerHeight;

    // Jika sudah mendekati dasar halaman (atau scrollY + winHeight >= docHeight - 40),
    // otomatis aktifkan ikon terakhir (Get in Touch / #contact).
    if (winHeight + scrollY >= docHeight - 40 && targets.length) {
      setActive(targets[targets.length - 1].id);
      return;
    }

    // Gunakan getBoundingClientRect().top untuk mencari section yang aktif
    let currentId = targets[0]?.id;
    const threshold = winHeight * 0.35;

    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      // Jika bagian atas section berada di atas threshold viewport
      if (rect.top <= threshold) {
        currentId = el.id;
      }
    }

    if (currentId) {
      setActive(currentId);
    }
  }

  window.addEventListener('scroll', updateScrollSpy, { passive: true });
  window.addEventListener('resize', updateScrollSpy, { passive: true });
  
  // Langsung jalankan pengecekan sekali saat halaman selesai dimuat
  updateScrollSpy();
  setTimeout(updateScrollSpy, 50);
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


