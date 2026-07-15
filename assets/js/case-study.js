document.querySelectorAll('.wordmark').forEach(mark => mark.setAttribute('aria-label', 'Lovro Martinovic, home'));

const resultsStyle = document.createElement('style');
resultsStyle.textContent = '.results{background:#0d0d0b!important;color:#d8d1c3!important}.results>*{color:#d8d1c3!important}.results strong{color:#fff!important}.results small,.results>p{color:#b8ad9b!important}.results a,.results button{color:#fff!important;border-color:#77736b!important}.results blockquote{color:#f0ebe1!important}';
document.head.append(resultsStyle);

const projects = {
  aurelia: {
    name: 'Aurelia',
    type: 'Luxury hospitality',
    year: '2024',
    tag: 'A booking experience that begins before arrival.',
    hero: 'assets/images/aurelia-retreats.webp',
    second: 'assets/images/aurelia-detail-1.webp',
    screens: ['assets/images/aurelia-detail-1.webp', 'assets/images/aurelia-detail-2.webp', 'assets/images/aurelia-detail-3.webp'],
    accent: '#5f624a',
    challenge: 'Aurelia retreats were exceptional in person, but the website did not convey their value or guide high-intent guests toward a direct enquiry. Lovro was asked to make the digital experience feel as considered as the stay itself.',
    approach: 'The new brand website uses editorial pacing, tactile photography, a clear room-discovery flow and restrained motion to turn curiosity into a confident booking decision.',
    results: ['+42%', 'Qualified direct enquiries'],
    quote: 'Lovro gave us a website that feels like our best host: calm, precise and genuinely persuasive.',
    person: 'Elena Bianchi - Founder, Aurelia Retreats'
  },
  northline: {
    name: 'Northline',
    type: 'Architecture studio',
    year: '2024',
    tag: 'A digital portfolio with architectural precision.',
    hero: 'assets/images/northline-architecture.webp',
    second: 'assets/images/northline-detail-1.webp',
    screens: ['assets/images/northline-detail-1.webp', 'assets/images/northline-detail-2.webp', 'assets/images/northline-detail-3.webp'],
    accent: '#6e5847',
    challenge: 'Northline needed a portfolio website that could present complex architectural work with clarity, distinguish the practice from larger firms and make it easier for potential clients to understand its approach.',
    approach: 'Lovro created a reduced UI system with modular project stories, responsive image-led layouts and purposeful transitions that give each building its own rhythm without losing the studio wider point of view.',
    results: ['3.4x', 'More qualified project enquiries'],
    quote: 'The website makes our work easier to understand and harder to forget.',
    person: 'Maja Kovac - Creative Director, Northline'
  },
  mono: {
    name: 'Mono Form',
    type: 'Furniture brand',
    year: '2023',
    tag: 'Product storytelling built for considered commerce.',
    hero: 'assets/images/mono-form.webp',
    second: 'assets/images/mono-form-detail-1.webp',
    screens: ['assets/images/mono-form-detail-1.webp', 'assets/images/mono-form-detail-2.webp', 'assets/images/mono-form-detail-3.webp'],
    accent: '#625747',
    challenge: 'Mono Form products had a strong visual point of view, yet its online shop treated them like inventory. The brief was to create an ecommerce experience that could communicate material, proportion and value before the visitor reached checkout.',
    approach: 'The website combines art direction, conversion-focused product pages and a responsive design system. Slow image transitions support the story; the purchase path remains direct and frictionless.',
    results: ['+27%', 'Increase in average order value'],
    quote: 'The site makes every product feel intentional, then makes buying remarkably simple.',
    person: 'Noah Weiss - Founder, Mono Form'
  },
  solis: {
    name: 'Solis',
    type: 'Premium skincare',
    year: '2023',
    tag: 'Clarity, confidence and a more credible skincare brand.',
    hero: 'assets/images/solis-skincare.webp',
    second: 'assets/images/solis-detail-1.webp',
    screens: ['assets/images/solis-detail-1.webp', 'assets/images/solis-detail-2.webp', 'assets/images/solis-detail-3.webp'],
    accent: '#544f42',
    challenge: 'Solis needed a launch website that could make a new skincare brand feel credible from the first visit by explaining ingredients, product value and routine without the usual ecommerce clutter.',
    approach: 'Lovro combined digital art direction with a simple UX architecture: clear routines, ingredient-led product discovery, responsive layouts and subtle interaction design that keeps the brand refined rather than clinical.',
    results: ['+38%', 'Increase in repeat purchase rate'],
    quote: 'The website finally gives customers the confidence to choose us on their first visit.',
    person: 'Lina Horvat - Marketing Lead, Solis'
  }
};

const caseMotionOff = new URLSearchParams(location.search).get('motion') === 'off';
if (!caseMotionOff) {
  const gsapScript = document.createElement('script');
  gsapScript.src = 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js';
  gsapScript.onload = () => {
    const scrollScript = document.createElement('script');
    scrollScript.src = 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js';
    scrollScript.onload = () => {
      const motionScript = document.createElement('script');
      motionScript.src = 'assets/js/case-motion.js';
      document.head.append(motionScript);
    };
    document.head.append(scrollScript);
  };
  document.head.append(gsapScript);
}

const key = document.body.dataset.project;
const p = projects[key];
const next = { aurelia: 'northline', northline: 'mono', mono: 'solis', solis: 'aurelia' }[key];
const n = projects[next];
const fill = (name, value) => document.querySelectorAll(`[data-fill="${name}"]`).forEach(node => { node.textContent = value; });

document.title = "Lovro's Portfolio";
document.documentElement.style.setProperty('--project-accent', p.accent);
fill('name', p.name);
fill('type', p.type);
fill('year', p.year);
fill('tag', p.tag);
fill('challenge', p.challenge);
fill('approach', p.approach);
document.querySelector('[data-fill="hero"]').src = p.hero;
document.querySelector('[data-fill="hero"]').alt = `${p.name} project hero`;
document.querySelector('[data-fill="second"]').src = p.second;
fill('quote', p.quote);
fill('person', p.person);
fill('metric', p.results[0]);
fill('metric-label', p.results[1]);
fill('next', n.name);
document.querySelector('[data-fill="next-link"]').href = next === 'mono' ? 'mono-form.html' : `${next}.html`;
document.querySelector('.case-system').insertAdjacentHTML('afterend', `<section class="case-detail"><span>Design process</span><div><h2>A clear sequence of decisions, built from the inside out.</h2><p>Strategy set the frame. A flexible content structure gave the story pace. The visual system was then pressure-tested across the moments that matter most.</p></div></section><section class="key-screens"><span>Key screens</span><div>${p.screens.slice(1).map((screen, index) => `<figure class="image-reveal"><img src="${screen}" width="1400" height="1800" alt="${p.name} detail ${index + 1}"></figure>`).join('')}</div></section><section class="case-detail interactions"><span>Interactions</span><div><h2>Movement that adds meaning, never noise.</h2><p>Transitions reveal hierarchy, introduce depth and make the experience feel responsive to attention. Nothing moves without a reason.</p></div></section>`);
