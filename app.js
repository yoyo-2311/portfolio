/* Portfolio: shared navigation, filters, gallery, and progressive motion. */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('header nav');
  const setMenu = open => {
    nav?.classList.toggle('open', open);
    menu?.setAttribute('aria-expanded', String(open));
  };
  menu?.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav?.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });

  function initReveals() {
    if (reduced || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .08, rootMargin: '0px 0px -7% 0px' });
    document.querySelectorAll('.reveal').forEach((element, i) => {
      element.classList.add('pending');
      const siblingIndex = [...(element.parentElement?.children || [])].indexOf(element);
      element.style.setProperty('--stagger', Math.min(siblingIndex, 5) * 75 + 'ms');
      observer.observe(element);
    });
  }

  function initFilters() {
    const filters = [...document.querySelectorAll('[data-filter]')];
    const projects = [...document.querySelectorAll('[data-category]')];
    const count = document.querySelector('.filter-count');
    filters.forEach(button => button.addEventListener('click', () => {
      filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      projects.forEach(project => {
        project.hidden = button.dataset.filter !== 'All' && project.dataset.category !== button.dataset.filter;
        if (!project.hidden) project.classList.add('visible');
      });
      if (count) count.textContent = projects.filter(project => !project.hidden).length + ' selected projects';
    }));
  }

  function initGallery() {
    const dialog = document.querySelector('#lightbox');
    if (!dialog) return;
    let lastPhoto;
    document.querySelectorAll('[data-photo]').forEach(button => button.addEventListener('click', () => {
      lastPhoto = button;
      const img = dialog.querySelector('img');
      img.src = button.dataset.photo;
      img.alt = button.querySelector('img')?.alt || 'Expanded project photograph';
      dialog.showModal();
    }));
    dialog.querySelector('button')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => lastPhoto?.focus());
  }

  function initScrollEffects() {
    const progress = document.querySelector('#progress');
    const hero = document.querySelector('.hero-visual');
    const sections = [...document.querySelectorAll('main>section[id]')];
    const links = [...document.querySelectorAll('header nav a')];
    let pending = false;
    function update() {
      pending = false;
      const y = scrollY;
      if (progress) progress.style.width = (y / Math.max(1, document.documentElement.scrollHeight - innerHeight) * 100) + '%';
      if (hero && !reduced) hero.style.setProperty('--hero-y', Math.min(y * .07, 35) + 'px');
      let current = '';
      sections.forEach(section => { if (section.getBoundingClientRect().top < innerHeight * .37) current = section.id; });
      links.forEach(link => {
        const active = Boolean(current) && link.hash === '#' + current;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    addEventListener('scroll', () => {
      if (!pending) { pending = true; requestAnimationFrame(update); }
    }, { passive: true });
    addEventListener('resize', update, { passive: true });
    document.querySelectorAll('details').forEach(item => item.addEventListener('toggle', update));
    update();
  }

  function initPreviews() {
    document.querySelectorAll('video[data-preview]').forEach(video => {
      if (reduced || navigator.connection?.saveData) {
        video.removeAttribute('autoplay');
        video.pause();
        return;
      }
      if (!('IntersectionObserver' in window)) return;
      new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      }), { threshold: .35 }).observe(video);
    });
  }
  initReveals();
  initFilters();
  initGallery();
  initScrollEffects();
  initPreviews();
})();
