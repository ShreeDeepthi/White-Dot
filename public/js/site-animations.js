/* Always available, regardless of whether GSAP loaded */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const gsapAvailable = typeof gsap !== 'undefined';

/* ============ Header glass theme — switches to dark-tinted glass over light sections ============ */
/* Plain JS, no GSAP dependency. Keeps the frosted-glass effect (and white nav text) visible
   whether the header is sitting over a dark section (hero, footprints, projects...) or a
   light one (founder, about, styles, contact...). */
(function(){
  const header = document.querySelector('header');
  const lightSectionIds = new Set(['founder','about','philosophy','services','styles','process','contact']);
  const sections = Array.from(document.querySelectorAll('section[id]'));
  if(!header || !sections.length) return;

  function updateHeaderTheme(){
    const probe = header.offsetHeight * 0.6;
    let current = null;
    for(const sec of sections){
      const r = sec.getBoundingClientRect();
      if(r.top <= probe && r.bottom > probe){ current = sec; break; }
    }
    const onLight = current ? lightSectionIds.has(current.id) : false;
    header.classList.toggle('on-light', onLight);
  }
  updateHeaderTheme();
  window.addEventListener('scroll', updateHeaderTheme, {passive:true});
  window.addEventListener('resize', updateHeaderTheme);
})();

/* ============ Mobile nav drawer — works with or without GSAP ============ */
(function(){
  const toggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobile-nav');
  function closeMenu(){
    toggle.classList.remove('open');
    drawer.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    document.body.style.overflow='';
  }
  toggle.addEventListener('click', ()=>{
    const isOpen = drawer.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click', closeMenu));
  window.addEventListener('resize', ()=>{ if(window.innerWidth>860) closeMenu(); });
})();

/* ============ Preloader dismissal — plain JS, no GSAP/CDN dependency ============ */
/* The preloader's own fade-out is pure CSS (see #preloader animation rules above);
   this just adds .hide afterwards so it stops intercepting clicks. Timed to match
   the CSS animation-delay (1.6s) + animation-duration (.7s). */
(function(){
  const pl = document.getElementById('preloader');
  const delayMs = prefersReducedMotion ? 0 : 2400;
  setTimeout(()=>{ pl.classList.add('hide'); }, delayMs);
})();

/* ============ Hero room-index counter (01/07 → 07/07) — plain JS, no GSAP dependency ============ */
/* The hero's visual reveal itself is pure CSS (see keyframes above) and always plays.
   This just syncs the decorative counter/label text to the same schedule. */
(function(){
   const mapEmbed = document.querySelector('#contact .map-embed');
   if(mapEmbed){
     mapEmbed.addEventListener('click', ()=> mapEmbed.classList.add('active'));
     // Deactivate map on outside click or scroll
     document.addEventListener('click', (e)=> {
       if(!mapEmbed.contains(e.target) && mapEmbed.classList.contains('active')){
         mapEmbed.classList.remove('active');
       }
     });
     document.addEventListener('wheel', ()=> mapEmbed.classList.remove('active'));
     document.addEventListener('touchmove', ()=> mapEmbed.classList.remove('active'));
   }
 })();

(function(){
  const countEl = document.getElementById('heroIndex').querySelector('.h-count');
  const labelEl = document.getElementById('heroLabel');
  countEl.textContent = '01 / 01';
  labelEl.textContent = 'White Dot';

  if(prefersReducedMotion){
    const heroVideo = document.getElementById('heroVideo');
    if(heroVideo){ heroVideo.pause(); heroVideo.removeAttribute('autoplay'); }
  }
})();

if(gsapAvailable){
gsap.registerPlugin(ScrollTrigger);

/* Lenis smooth scroll — skipped entirely under reduced motion */
if(!prefersReducedMotion){
  try{
    const lenis = new Lenis({ duration: 1.15, easing: t => 1 - Math.pow(1-t,3) });
    function raf(time){ lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time)=>{ lenis.raf(time*1000); });
    gsap.ticker.lagSmoothing(0);
  }catch(e){}
}

/* ============ Generic scroll reveals — fast, sliding, modern ============ */
if(!prefersReducedMotion){
  gsap.utils.toArray('.fp-logo').forEach((el,i)=>{
    gsap.from(el,{ y:20,opacity:0,duration:.5,delay:(i%4)*0.04,ease:'power3.out', scrollTrigger:{trigger:'#footprints',start:'top 85%'} });
  });

  gsap.from('#founder .f-photo-wrap',{ x:-50,opacity:0,duration:.7,ease:'power3.out', scrollTrigger:{trigger:'#founder',start:'top 80%'} });
  gsap.from('#founder .f-copy',{ x:50,opacity:0,duration:.7,ease:'power3.out', scrollTrigger:{trigger:'#founder',start:'top 80%'} });

  gsap.from('#about .a-label',{ x:-40,opacity:0,duration:.65,ease:'power3.out', scrollTrigger:{trigger:'#about',start:'top 80%'} });
  gsap.from('#about .a-copy',{ y:40,opacity:0,duration:.65,ease:'power3.out', scrollTrigger:{trigger:'#about',start:'top 80%'} });

  gsap.from('#philosophy .head',{y:30,opacity:0,duration:.6,ease:'power3.out',scrollTrigger:{trigger:'#philosophy',start:'top 82%'}});
  gsap.utils.toArray('.mat').forEach((card,i)=>{
    gsap.from(card,{ y:36,opacity:0,scale:.96,duration:.55,ease:'power3.out',delay:(i%3)*0.06,
      scrollTrigger:{trigger:card,start:'top 92%'} });
  });

  gsap.from('#services .sv-copy',{x:-40,opacity:0,duration:.65,ease:'power3.out',scrollTrigger:{trigger:'#services',start:'top 78%'}});
  gsap.from('#services .sv-plan',{x:40,opacity:0,scale:.94,duration:.65,ease:'power3.out',scrollTrigger:{trigger:'#services',start:'top 75%'}});

  gsap.from('#china .china-grid > div:first-child',{x:-40,opacity:0,duration:.65,ease:'power3.out',scrollTrigger:{trigger:'#china',start:'top 78%'}});
  gsap.from('#china .china-visual',{x:40,opacity:0,duration:.65,ease:'power3.out',scrollTrigger:{trigger:'#china',start:'top 78%'}});

  gsap.utils.toArray('.style-block').forEach((b,i)=>{
    gsap.from(b.querySelector('.style-block-head'),{y:24,opacity:0,duration:.55,ease:'power3.out',scrollTrigger:{trigger:b,start:'top 85%'}});
    gsap.from(b.querySelectorAll('.style-card'),{y:30,opacity:0,duration:.6,ease:'power3.out',stagger:.08,scrollTrigger:{trigger:b,start:'top 85%'}});
  });

  gsap.utils.toArray('.arch-proj').forEach((p)=>{
    const reversed = p.classList.contains('rev');
    gsap.from(p.querySelector('.arch-media'),{
      x: reversed ? 50 : -50, opacity:0,duration:.7,ease:'power3.out',
      scrollTrigger:{trigger:p,start:'top 78%'}
    });
    gsap.from(p.querySelector('.arch-info').children,{
      x: reversed ? -50 : 50, opacity:0,duration:.7,ease:'power3.out',stagger:.06,
      scrollTrigger:{trigger:p,start:'top 78%'}
    });
  });

  gsap.from('#process .head',{y:30,opacity:0,duration:.6,ease:'power3.out',scrollTrigger:{trigger:'#process',start:'top 82%'}});
  gsap.utils.toArray('.step').forEach((s,i)=>{
    gsap.from(s,{opacity:0,x:-30,duration:.55,ease:'power3.out',delay:(i%3)*0.04,scrollTrigger:{trigger:s,start:'top 94%'}});
  });

  gsap.utils.toArray('.why-item').forEach((w,i)=>{
    gsap.from(w,{opacity:0,x:40,duration:.55,ease:'power3.out',delay:i*.04,scrollTrigger:{trigger:w,start:'top 92%'}});
  });
  gsap.from('#why h2',{opacity:0,x:-40,duration:.65,ease:'power3.out',scrollTrigger:{trigger:'#why',start:'top 80%'}});

  gsap.from('#contact h2, #contact .c-details, #contact .map-embed',{
    opacity:0,y:24,duration:.6,ease:'power3.out',stagger:.06,scrollTrigger:{trigger:'#contact',start:'top 80%'}
  });
  gsap.from('#contact form .field, #contact .submit',{
    opacity:0,x:30,duration:.55,ease:'power3.out',stagger:.06,scrollTrigger:{trigger:'#contact',start:'top 80%'}
  });
}

} /* end: gsapAvailable guard (animation-only setup) */

/* ============ Studio stats — count-up animation, works with or without GSAP ============ */
(function(){
  const statNumbers = document.querySelectorAll('#about .stat h3[data-count-to]');
  if(!statNumbers.length || prefersReducedMotion) return;

  function animateCount(el){
    const target = parseInt(el.dataset.countTo, 10) || 0;
    const suffix = el.dataset.countSuffix || '';
    el.textContent = '0' + suffix;

    if(gsapAvailable){
      const counter = { val: 0 };
      gsap.to(counter, {
        val: target, duration: 1.7, ease: 'power2.out',
        onUpdate: () => { el.textContent = Math.round(counter.val) + suffix; },
        onComplete: () => { el.textContent = target + suffix; }
      });
    } else {
      const duration = 1300;
      let start = null;
      function step(ts){
        if(start === null) start = ts;
        const progress = Math.min((ts - start) / duration, 1);
        el.textContent = Math.round(progress * target) + suffix;
        if(progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
  }

  if(gsapAvailable && typeof ScrollTrigger !== 'undefined'){
    statNumbers.forEach(el=>{
      ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => animateCount(el) });
    });
  } else if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){ animateCount(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    statNumbers.forEach(el => io.observe(el));
  } else {
    statNumbers.forEach(el => animateCount(el));
  }
})();

/* ============ Services — interactive floor plan (5 zones / 12 real services) — always works ============ */
(function(){
  const services = [
    { title:'Design &amp; Space Planning', desc:'Full spatial reorganisation and interior design led personally by our founder — planning how a home is laid out, styled, and lived in.', list:'Architecture &amp; Interior Designing · Space Planning · Interior Styling' },
    { title:'Lighting, Landscape &amp; Finishes', desc:'Layered lighting design, landscape consultation, and the finishes and furnishings that give a space its final character.', list:'Lighting Design · Landscape Consultation · Finishes &amp; Furnishings' },
    { title:'The Italy &amp; China Roadmap', desc:'Our signature cross-border capability — sourcing, fabrication, and installation coordinated with partners in Italy and China for high-end luxury commissions.', list:'Italy &amp; China Roadmap' },
    { title:'Execution &amp; Delivery', desc:'Turnkey delivery of every project, from procurement through to final installation — handled end-to-end under one studio.', list:'Purchase, Delivery &amp; Installation · Project Coordination &amp; Management · Turnkey Execution' },
    { title:'Furniture &amp; Design Documentation', desc:'Final furniture arrangement paired with the detailed 3D and 2D documentation that keeps every commission precise.', list:'Furniture Arrangement · 3D &amp; 2D Designing' }
  ];
  const zones = document.querySelectorAll('.plan-zone');
  const titleEl = document.getElementById('svTitle');
  const descEl = document.getElementById('svDesc');
  const listEl = document.getElementById('svServices');
  const idxEl = document.getElementById('svIdx');

  function setService(i){
    zones.forEach(z=>z.classList.toggle('active', Number(z.dataset.service)===i));
    const apply = ()=>{
      titleEl.innerHTML = services[i].title;
      descEl.textContent = services[i].desc;
      listEl.innerHTML = services[i].list;
      idxEl.textContent = String(i+1).padStart(2,'0') + ' / 05';
    };
    if(prefersReducedMotion || !gsapAvailable){ apply(); return; }
    gsap.to([titleEl,descEl,listEl,idxEl],{opacity:0,duration:.2,onComplete:()=>{
      apply();
      gsap.to([titleEl,descEl,listEl,idxEl],{opacity:1,duration:.35});
    }});
  }
  zones.forEach(z=>{
    z.addEventListener('mouseenter', ()=>setService(Number(z.dataset.service)));
    z.addEventListener('click', ()=>setService(Number(z.dataset.service)));
    z.addEventListener('keydown', (e)=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); setService(Number(z.dataset.service)); } });
  });
  zones[0].classList.add('active');
})();

/* ============ Contact form — functional submission ============ */
(function(){
  const form = document.getElementById('enquiryForm');
  const statusEl = document.getElementById('formStatus');
  const btn = form.querySelector('.submit');
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    if(form.action.includes('YOUR_FORM_ID')){
      statusEl.dataset.state = 'err';
      statusEl.textContent = 'Form endpoint not yet configured — add a real Formspree ID before launch.';
      return;
    }
    btn.disabled = true;
    statusEl.dataset.state = '';
    statusEl.textContent = 'Sending…';
    try{
      const res = await fetch(form.action, {
        method:'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if(res.ok){
        statusEl.dataset.state = 'ok';
        statusEl.textContent = "Thank you — we'll be in touch shortly.";
        form.reset();
      }else{
        throw new Error('Submission failed');
      }
    }catch(err){
      statusEl.dataset.state = 'err';
      statusEl.textContent = 'Something went wrong — please email hello@whitedotdesigns.com directly.';
    }finally{
      btn.disabled = false;
    }
  });
})();
