(() => {
  const motionDisabled = new URLSearchParams(location.search).get('motion') === 'off';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => gsap.utils.toArray(selector, scope);
  let lenis;

  document.documentElement.classList.toggle('motion-reduced', reduced || motionDisabled);

  function initBrandMarks() {
    $$('.wordmark').forEach(mark => mark.setAttribute('aria-label', 'Lovro Martinovic, home'));
  }

  function initNavigation() {
    const nav = $('.nav');
    const toggle = $('.menu-toggle');
    const menu = $('nav', nav);
    toggle?.addEventListener('click', () => { const open = menu.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); });
    $$('a', menu).forEach(link => link.addEventListener('click', () => { menu.classList.remove('open'); toggle?.setAttribute('aria-expanded', 'false'); }));
    ScrollTrigger.create({ start: 32, onToggle: self => nav.classList.toggle('scrolled', self.isActive) });
  }

  function initLenis() {
    if (motionDisabled || reduced || !window.Lenis) return;
    lenis = new Lenis({ duration: .95, smoothWheel: true, syncTouch: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  function initHero() {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from('.hero h1 .line', { yPercent: 112, duration: 1.05, stagger: .1 }).from('.hero-meta,.hero-bottom,.availability,.hero-index', { y: 24, opacity: 0, duration: .65, stagger: .06 }, '-=.55').from('.hero-portrait', { yPercent: 14, scale: 1.05, duration: 1 }, '-=.8');
    gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .7 } }).to('.hero h1', { yPercent: -15, scale: .94, transformOrigin: 'left top' }, 0).to('.hero-portrait', { yPercent: -12, scale: 1.07 }, 0).to('.hero-grid', { yPercent: -8 }, 0);
  }

  function initTextReveals() {
    if (reduced || !window.SplitType) return;
    $$('h2,.feature-title').filter(heading => !heading.closest('.project-info')).forEach(heading => {
      const split = new SplitType(heading, { types: 'lines', lineClass: 'split-line' });
      split.lines.forEach(line => { line.innerHTML = `<span class="split-inner">${line.innerHTML}</span>`; });
      gsap.fromTo(heading.querySelectorAll('.split-inner'), { yPercent: 112 }, { yPercent: 0, duration: .9, stagger: .08, ease: 'power4.out', scrollTrigger: { trigger: heading, start: 'top 86%', once: true } });
    });
    $$('.about-sticky p,.feature-intro p').forEach(copy => {
      const split = new SplitType(copy, { types: 'words' });
      gsap.fromTo(split.words, { opacity: .12 }, { opacity: 1, stagger: .08, ease: 'none', scrollTrigger: { trigger: copy, start: 'top 82%', end: 'bottom 45%', scrub: true } });
    });
  }

  function initWork() {
    ScrollTrigger.batch('.project-info', { start: 'top 87%', once: true, onEnter: batch => gsap.from(batch, { y: 24, opacity: 0, duration: .6, stagger: .07, ease: 'power3.out' }) });
  }

  function initImageReveals() {
    const reveals = $$('.project-image,.feature-image');
    if (!reveals.length) return;
    if (reduced || motionDisabled || !('IntersectionObserver' in window)) { reveals.forEach(el => el.classList.add('is-revealed')); return; }
    const ready = new WeakSet(), seen = new WeakSet();
    const show = el => {
      if (!ready.has(el) || !seen.has(el) || el.classList.contains('is-revealed')) return;
      el.classList.add('is-revealed');
      observer.unobserve(el);
    };
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      seen.add(entry.target);
      show(entry.target);
    }), { rootMargin: '0px 0px -12% 0px', threshold: .12 });
    reveals.forEach(el => {
      const img = $('img', el);
      observer.observe(el);
      if (!img) { ready.add(el); show(el); return; }
      img.decoding = 'async';
      img.loading = 'eager';
      const loaded = img.complete && img.naturalWidth > 0 ? Promise.resolve() : new Promise(resolve => img.addEventListener('load', resolve, { once: true }));
      loaded.then(() => img.decode?.().catch(() => {}) || undefined).then(() => { ready.add(el); show(el); });
    });
  }

  function initCoreMotion() {
    const selectors = '.section-top,.feature-intro,.feature-result>*,.about-sticky,.about-copy,.contact>.eyebrow,.contact>p,.capabilities p,.quote-wrap,.contact-link,.contact-bottom,footer>*,.service-list details,.process li,.about-note';
    const items = $$(selectors);
    if (reduced || motionDisabled) { gsap.set(items, { autoAlpha: 1, clearProps: 'transform,filter' }); return; }
    gsap.set(items, { autoAlpha: 0, y: 28, filter: 'none' });
    ScrollTrigger.batch(items, { start: 'top 87%', once: true, onEnter: batch => gsap.to(batch, { autoAlpha: 1, y: 0, filter: 'none', duration: .65, stagger: .06, ease: 'power3.out', overwrite: true }) });
    ScrollTrigger.create({ trigger: '.process', start: 'top 65%', end: 'bottom 50%', onUpdate: self => { const active = Math.min(3, Math.floor(self.progress * 4)); $$('.process li').forEach((item, index) => item.classList.toggle('active', index === active)); } });
    $$('.magnetic').forEach(button => { button.addEventListener('pointermove', event => { if (!matchMedia('(pointer: fine)').matches) return; const rect = button.getBoundingClientRect(); gsap.to(button, { x: (event.clientX - rect.left - rect.width / 2) * .1, y: (event.clientY - rect.top - rect.height / 2) * .1, duration: .25, overwrite: true }); }); button.addEventListener('pointerleave', () => gsap.to(button, { x: 0, y: 0, duration: .5, ease: 'power3.out' })); });
  }

  function initAnchors() {
    $$('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
      const target = $(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      if (lenis) lenis.scrollTo(target, { duration: 1.25, easing: t => 1 - Math.pow(1 - t, 4) });
      else target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', link.getAttribute('href'));
    }));
  }

  function initServices() {
    $$('.service-list details').forEach(detail => {
      const summary = $('summary', detail);
      const copy = $('p', detail);
      const mark = $('b', summary);
      summary.addEventListener('click', () => requestAnimationFrame(() => {
        const open = detail.open;
        gsap.to(mark, { rotate: open ? 45 : 0, duration: .35, ease: 'power3.out' });
        gsap.fromTo(copy, { opacity: open ? 0 : 1, y: open ? -8 : 0 }, { opacity: open ? 1 : 0, y: open ? 0 : -8, duration: .3, ease: 'power2.out' });
      }));
    });
  }

  function initVoices() {
    const voices = [
      ['“Lovro saw the version of our brand we were trying to become before we could articulate it ourselves.”', 'Elena Bianchi', 'Founder, Aurelia Retreats'],
      ['“The website makes our work easier to understand and much harder to forget.”', 'Maja Kovač', 'Creative Director, Northline'],
      ['“Every product now feels intentional, while the buying experience became remarkably simple.”', 'Noah Weiss', 'Founder, Mono Form'],
      ['“Customers understand the value faster. The new identity finally feels as assured as the formulas.”', 'Lina Horvat', 'Marketing Lead, Solis']
    ];
    let index = 0;
    const quote = $('.quote-wrap blockquote'); const name = $('.quote-person>span'); const role = $('.quote-person>small'); const count = $('.voice-count');
    const show = direction => { index = (index + direction + voices.length) % voices.length; gsap.to([quote, name, role], { y: direction * -18, opacity: 0, duration: .22, onComplete: () => { [quote.textContent, name.textContent, role.textContent] = voices[index]; count.textContent = `${String(index + 1).padStart(2, '0')} / 04`; gsap.fromTo([quote, name, role], { y: direction * 18, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .04, ease: 'power3.out' }); } }); };
    $$('.quote-nav button').forEach((button, buttonIndex) => button.addEventListener('click', () => show(buttonIndex ? 1 : -1)));
  }

  async function init() {
    if (!window.gsap || !window.ScrollTrigger) { document.documentElement.classList.remove('js'); $('.preloader')?.remove(); return; }
    gsap.registerPlugin(ScrollTrigger);
    initBrandMarks(); initNavigation();
    initLenis(); initHero(); initTextReveals(); initWork(); initImageReveals(); initCoreMotion(); initAnchors(); initServices(); initVoices();
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: self => gsap.set('.progress', { scaleX: self.progress, transformOrigin: 'left' }) });
    $$('main img').forEach(image => { image.decoding = 'async'; });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }

  init();
})();
