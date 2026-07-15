(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const revealImages=()=>{
    const reveals=gsap.utils.toArray('.case-image,.key-screens .image-reveal');
    if(!reveals.length)return;
    if(!('IntersectionObserver' in window)){reveals.forEach(el=>el.classList.add('is-revealed'));return}
    const ready=new WeakSet(),seen=new WeakSet();
    const show=el=>{if(!ready.has(el)||!seen.has(el)||el.classList.contains('is-revealed'))return;el.classList.add('is-revealed');observer.unobserve(el)};
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;seen.add(entry.target);show(entry.target)}),{rootMargin:'0px 0px -12% 0px',threshold:.12});
    reveals.forEach(el=>{const img=el.querySelector('img');observer.observe(el);if(!img){ready.add(el);show(el);return}img.decoding='async';img.loading='eager';const loaded=img.complete&&img.naturalWidth>0?Promise.resolve():new Promise(resolve=>img.addEventListener('load',resolve,{once:true}));loaded.then(()=>img.decode?.().catch(()=>{})||undefined).then(()=>{ready.add(el);show(el)})});
  };
  gsap.from('.case-hero h1',{yPercent:105,skewY:4,duration:1.15,ease:'power4.out'});
  gsap.from('.case-hero p,.case-hero>div',{y:24,opacity:0,stagger:.08,duration:.7,delay:.3});
  gsap.to('.case-hero img',{yPercent:-7,scale:1.08,ease:'none',scrollTrigger:{trigger:'.case-hero',start:'top top',end:'bottom top',scrub:.7}});
  gsap.utils.toArray('.case-text h2,.case-detail h2').forEach(el=>gsap.from(el,{y:70,opacity:0,duration:.9,ease:'power4.out',scrollTrigger:{trigger:el,start:'top 86%',once:true}}));
  ScrollTrigger.batch('.system-card',{start:'top 85%',once:true,onEnter:batch=>gsap.from(batch,{y:45,opacity:0,stagger:.1,duration:.65})});
  gsap.from('.results strong',{scale:.55,opacity:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:'.results',start:'top 72%',once:true}});
  ScrollTrigger.batch('.case-intro>span,.case-intro>p,.case-intro dl,.case-text>span,.case-detail>span,.key-screens>span,.results>span,.results>p,.results blockquote,.results small,.next-project,.case-nav,footer>*',{start:'top 88%',once:true,onEnter:batch=>gsap.from(batch,{y:28,opacity:0,stagger:.07,duration:.7,ease:'power3.out'})});
  revealImages();
})();
