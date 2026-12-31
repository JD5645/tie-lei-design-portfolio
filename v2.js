/* V2 Enhancements: Hero 5-angle AI switcher, eager image preloading, active nav */
(() => {
  // 1. Hero multi-angle AI consistency switcher
  const heroBtn = document.getElementById('hero-main-open');
  const heroImg = heroBtn?.querySelector('img');
  const heroCaption = document.getElementById('hero-angle-caption');
  const angleButtons = [...document.querySelectorAll('.hero-angle-btn')];

  if (heroBtn && heroImg && angleButtons.length) {
    const selectAngle = btn => {
      const { thumb, full, label, caption } = btn.dataset;
      for (const item of angleButtons) {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      }
      if (heroImg.getAttribute('src') !== thumb) {
        heroImg.style.opacity = '0.45';
        const loader = new Image();
        loader.onload = () => {
          heroImg.src = thumb;
          heroImg.alt = label;
          heroImg.style.opacity = '1';
        };
        loader.onerror = () => {
          heroImg.src = thumb;
          heroImg.style.opacity = '1';
        };
        loader.src = thumb;
      }
      heroBtn.dataset.full = full;
      heroBtn.dataset.label = label;
      heroBtn.setAttribute('aria-label', `查看完整作品：${label}`);
      if (heroCaption && caption) heroCaption.textContent = caption;
    };

    for (const btn of angleButtons) {
      btn.addEventListener('click', () => selectAngle(btn));
    }
  }

  // 2. Eliminate blank lazy-load voids: promote loading="lazy" -> eager well ahead of viewport
  const lazyImages = [...document.querySelectorAll('img[loading="lazy"]')];
  const markLoaded = img => {
    const wrap = img.closest('.asset-image');
    if (wrap) wrap.classList.remove('is-pending');
  };

  for (const img of lazyImages) {
    const wrap = img.closest('.asset-image');
    if (!img.complete && wrap) wrap.classList.add('is-pending');
    img.addEventListener('load', () => markLoaded(img), { once: true });
    img.addEventListener('error', () => markLoaded(img), { once: true });
  }

  if ('IntersectionObserver' in window) {
    const preloadObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const img = entry.target;
        img.loading = 'eager';
        preloadObserver.unobserve(img);
      }
    }, { rootMargin: '900px 0px' });
    lazyImages.forEach(img => preloadObserver.observe(img));
  }

  // When clicking any internal anchor (like #chapter-03), immediately warm images in target section
  for (const anchor of document.querySelectorAll('a[href^="#"]')) {
    anchor.addEventListener('click', () => {
      const id = anchor.getAttribute('href').slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      for (const img of target.querySelectorAll('img[loading="lazy"]')) {
        img.loading = 'eager';
      }
    });
  }

  // 3. Subtle active section highlight in top nav
  const navLinks = [...document.querySelectorAll('.site-header nav a[href^="#"]')];
  const trackedSections = navLinks
    .map(link => ({ link, el: document.getElementById(link.getAttribute('href').slice(1)) }))
    .filter(item => item.el);

  if ('IntersectionObserver' in window && trackedSections.length) {
    const sectionObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const match = trackedSections.find(item => item.el === entry.target);
        if (!match) continue;
        for (const item of trackedSections) {
          item.link.classList.toggle('is-current', item === match);
        }
      }
    }, { rootMargin: '-25% 0px -60% 0px' });
    trackedSections.forEach(item => sectionObserver.observe(item.el));
  }
})();
