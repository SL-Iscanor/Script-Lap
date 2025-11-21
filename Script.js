/* Main JS: interactions, animations, particles, cursor, theme, modal, loader */

/* ----------------------
   Utility helpers
   ---------------------- */
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));

/* ----------------------
   Loader
   ---------------------- */
const loader = $('#page-loader');
window.addEventListener('load', () => {
  // give small delay for nicer effect
  setTimeout(()=> {
    loader.style.opacity = 0;
    loader.style.pointerEvents = 'none';
    loader.setAttribute('aria-hidden','true');
    setTimeout(()=> loader.style.display = 'none', 600);
  }, 450);
});

/* ----------------------
   Particles (tsparticles)
   ---------------------- */
window.addEventListener('DOMContentLoaded', () => {
  if (window.tsparticles) {
    tsParticles.load("tsparticles", {
      fpsLimit: 60,
      detectRetina: true,
      interactivity: {
        events: {
          onHover: { enable: true, mode: "grab" },
          onClick: { enable: true, mode: "push" },
          resize: true
        },
        modes: {
          grab: { distance: 140, links: { opacity: 0.6 } },
          push: { quantity: 2 }
        }
      },
      particles: {
        number: { value: 30, density: { enable: true, area: 800 } },
        color: { value: ["#00aaff", "#00d4ff", "#1b6eff"] },
        links: { enable: true, distance: 160, color: "#0ea5ff", opacity: 0.06, width: 1 },
        move: { enable: true, speed: 0.9, direction: "none", outModes: "out" },
        shape: { type: "circle" },
        opacity: { value: 0.7 },
        size: { value: { min: 1, max: 4 } }
      }
    });
  }
});

/* ----------------------
   Cursor
   ---------------------- */
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower') || null; // not used visually but reserved
let mouseX = -100, mouseY = -100;
document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
  if (follower) {
    follower.style.left = mouseX + 'px';
    follower.style.top = mouseY + 'px';
  }
});
// hover states for interactive elements
['a','.btn','button','.project-open','.icon-btn','.discord-btn'].forEach(sel => {
  document.addEventListener('mouseover', e => {
    if (e.target.closest(sel)) {
      cursor.style.transform = 'translate(-50%,-50%) scale(1.8)';
      cursor.style.opacity = '0.95';
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(sel) === null) {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      cursor.style.opacity = '1';
    }
  });
});

/* ----------------------
   BG Toggle (video)
   ---------------------- */
const bgWrap = document.getElementById('video-wrap');
const bgVideo = document.getElementById('bg-video');
const btnBgToggle = document.getElementById('toggle-bg');
let bgEnabled = true;
btnBgToggle.addEventListener('click', () => {
  bgEnabled = !bgEnabled;
  if (!bgEnabled) {
    bgVideo.pause(); bgWrap.classList.remove('bg-enabled'); btnBgToggle.setAttribute('aria-pressed','false');
  } else {
    bgVideo.play(); bgWrap.classList.add('bg-enabled'); btnBgToggle.setAttribute('aria-pressed','true');
  }
});

/* ----------------------
   Theme toggle (dark/light)
   ---------------------- */
const themeBtn = document.getElementById('theme-toggle');
const root = document.documentElement;
const storedTheme = localStorage.getItem('ux_theme') || 'dark';
const applyTheme = theme => {
  if (theme === 'light') {
    root.style.setProperty('--bg','#f7fbff'); root.style.setProperty('--panel','#ffffff'); root.style.setProperty('--muted','#324153');
    document.body.style.color = '#071428';
    themeBtn.textContent = '☀️';
    themeBtn.setAttribute('aria-pressed','true');
  } else {
    root.style.removeProperty('--bg'); root.style.removeProperty('--panel'); root.style.removeProperty('--muted');
    document.body.style.color = '';
    themeBtn.textContent = '🌙';
    themeBtn.setAttribute('aria-pressed','false');
  }
  localStorage.setItem('ux_theme', theme);
};
applyTheme(storedTheme);
themeBtn.addEventListener('click', () => applyTheme(localStorage.getItem('ux_theme') === 'dark' ? 'light' : 'dark'));

/* ----------------------
   Typewriter (simple)
   ---------------------- */
const typeEl = document.getElementById('typewriter-text');
const phrases = [
  "Speed · Scalability · Security.",
  "Pixel-perfect UI with battle-tested architecture.",
  "Animation, performance, and clean code.",
  "Built for impact and long-term growth."
];
let tIdx = 0, charIdx = 0, typing = true;
const typeSpeed = 40, eraseSpeed = 18, delayBetween = 1500;
function typeLoop(){
  const current = phrases[tIdx];
  if (charIdx <= current.length && typing){
    typeEl.textContent = current.slice(0,charIdx++);
    setTimeout(typeLoop, typeSpeed);
  } else {
    typing = false;
    setTimeout(()=> {
      eraseLoop();
    }, delayBetween);
  }
}
function eraseLoop(){
  const current = phrases[tIdx];
  if (charIdx >= 0 && !typing){
    typeEl.textContent = current.slice(0,charIdx--);
    setTimeout(eraseLoop, eraseSpeed);
  } else {
    typing = true;
    tIdx = (tIdx+1) % phrases.length;
    charIdx = 0;
    setTimeout(typeLoop, 400);
  }
}
setTimeout(typeLoop, 800);

/* ----------------------
   Animate skill bars on scroll (IntersectionObserver)
   ---------------------- */
const skillCards = Array.from($$('.skill-card'));
const miniSkillBars = Array.from($$('.mini-skill .bar span'));
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      // for detailed skills
      skillCards.forEach(card=>{
        const fill = card.querySelector('.fill');
        const level = card.dataset.level || 80;
        fill.style.width = level + '%';
      });
      // mini skills
      miniSkillBars.forEach(el=>{
        const w = el.parentElement.previousElementSibling ? el.parentElement.previousElementSibling.getAttribute('data-level') : null;
        // set widths from inline style if present or default animation
        el.style.width = el.style.width || el.getAttribute('data-width') || el.style.width;
        // fallback: animate to style width set in HTML (already set)
        el.style.width = getComputedStyle(el).width;
      });
      observer.disconnect();
    }
  });
},{threshold:0.25});
if(skillCards.length) observer.observe(skillCards[0]);

/* ----------------------
   Animated mini skill fills (on load)
   ---------------------- */
window.addEventListener('load', ()=>{
  document.querySelectorAll('.mini-skill .bar span').forEach(span=>{
    // if inline style width present (set in HTML), animate to that value
    const inlineW = span.getAttribute('style') || '';
    let match = inlineW.match(/width:\s*([0-9]{1,3})%/);
    let target = match ? match[1]+'%' : '80%';
    // animate
    setTimeout(()=> span.style.width = target, 300);
  });
});

/* ----------------------
   Projects modal
   ---------------------- */
const projectOpenBtns = $$('.project-open');
const modal = $('#project-modal');
const modalTitle = modal.querySelector('.modal-title');
const modalDesc = modal.querySelector('.modal-desc');
const modalMedia = modal.querySelector('.modal-media');
const modalClose = modal.querySelector('.modal-close');

$$('.project-card').forEach(card => {
  const btn = card.querySelector('.project-open');
  btn.addEventListener('click', () => {
    const title = card.dataset.title || 'Project';
    const desc = card.dataset.desc || '';
    const img = card.dataset.img || '';
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalMedia.style.backgroundImage = `url('${img}')`;
    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden','false');
    setTimeout(()=> modal.classList.add('open'),20);
  });
});
modalClose.addEventListener('click', ()=> {
  modal.classList.remove('open');
  setTimeout(()=> { modal.style.display = 'none'; modal.setAttribute('aria-hidden','true'); },300);
});
modal.addEventListener('click', e => { if(e.target === modal) modalClose.click(); });

/* ----------------------
   Reveal on scroll w/ GSAP if available else fallback (basic CSS)
   ---------------------- */
function initReveal(){
  if(window.gsap && window.ScrollTrigger){
    gsap.utils.toArray('.section, .project-card, .skill-card, .service').forEach(el=>{
      gsap.fromTo(el, {y:30, autoAlpha:0}, {
        y:0, autoAlpha:1, duration:0.8, ease:'power3.out',
        scrollTrigger: {trigger: el, start:'top 85%'}
      });
    });
  } else {
    // CSS fallback: add class when intersecting
    const els = Array.from(document.querySelectorAll('.section, .project-card, .skill-card, .service'));
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting) entry.target.classList.add('reveal-visible');
      });
    }, {threshold:0.15});
    els.forEach(el=> io.observe(el));
  }
}
document.addEventListener('DOMContentLoaded', initReveal);

/* ----------------------
   Accessibility: keyboard trap for modal (small)
   ---------------------- */
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape' && modal.style.display === 'flex') modalClose.click();
});

/* ----------------------
   Save BG setting between sessions
   ---------------------- */
if(localStorage.getItem('ux_bg') === 'off'){ bgVideo.pause(); bgWrap.classList.remove('bg-enabled'); btnBgToggle.setAttribute('aria-pressed','false'); }

/* toggle persists */
btnBgToggle.addEventListener('click', ()=>{
  localStorage.setItem('ux_bg', bgEnabled ? 'on' : 'off');
});

/* ----------------------
   Smooth links (internal)
   ---------------------- */
$$('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if(href.length > 1){
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});
