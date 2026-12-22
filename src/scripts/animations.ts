import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

ScrollTrigger.create({ start: 40, onUpdate: s => $('#nav')?.classList.toggle('stuck', s.scroll() > 40) });

// ---- navbar : l'onglet de la section (ou de la page) où l'on se trouve reste surligné
const links = $$<HTMLAnchorElement>('.links a');
const pageLink = links.find(a => a.hasAttribute('aria-current'));
const spy: [string, string][] = [['#apercu', '/realisations'], ['#experience', '/#experience'], ['#competences', '/#competences'], ['#contact', '/#contact']];
const markCurrent = () => {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  let href = pageLink?.getAttribute('href') ?? '';
  for (const [id, target] of spy) {
    const el = $(id);
    if (el && (el.getBoundingClientRect().top <= innerHeight * 0.4 || (atEnd && id === '#contact'))) href = target;
  }
  links.forEach(a => {
    if (a.getAttribute('href') === href) a.setAttribute('aria-current', a === pageLink ? 'page' : 'location');
    else a.removeAttribute('aria-current');
  });
};
addEventListener('scroll', markCurrent, { passive: true });
markCurrent();

// ---- hero (accueil) : titre mot par mot, carte inclinée en 3D, pastilles, halos, marquee, étapes
const title = $('#title');
if (title) {
  const nodes = [...title.childNodes];
  title.textContent = '';
  nodes.forEach(n => {
    const words = n.nodeType === 3 ? (n.textContent || '').split(/(\s+)/) : [n];
    words.forEach(w => {
      if (typeof w === 'string') {
        if (!w.trim()) { title.append(w); return; }
        const o = document.createElement('span'); o.className = 'w'; o.innerHTML = `<span>${w}</span>`; title.append(o);
      } else {
        const o = document.createElement('span'); o.className = 'w'; const inner = document.createElement('span'); inner.append(w); o.append(inner); title.append(o);
      }
    });
  });
  const spans = $$('#title .w > span');
  if (!calm) {
    gsap.from(spans, { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.07, delay: 0.15 });
    gsap.from(['.hero .eyebrow', '.hero .lead', '.hero .cta', '.hero .proof'], { y: 24, opacity: 0, duration: 0.8, stagger: 0.12, delay: 0.7, ease: 'power3.out' });
    gsap.from('.stage', { y: 80, opacity: 0, duration: 1.1, delay: 0.9, ease: 'power3.out' });
    gsap.fromTo('#tilt', { rotateX: 34, scale: 0.92 }, { rotateX: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.stage', start: 'top 90%', end: 'top 25%', scrub: 0.6 } });
    $$('.chip').forEach((c, i) => gsap.to(c, { y: i % 2 ? 14 : -14, x: i % 2 ? -6 : 6, duration: 2.4 + i * 0.4, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
    gsap.to('.g1', { x: 90, y: 40, duration: 7, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.g2', { x: -90, y: -30, duration: 8, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    const track = $('#track');
    if (track) gsap.to(track, { x: () => -track.scrollWidth / 2, duration: 32, ease: 'none', repeat: -1 });
  }
  const status = $('#status')!;
  const steps = $$<HTMLButtonElement>('.step');
  let cur = 0, timer: number | undefined;
  const setStep = (i: number) => {
    cur = i;
    steps.forEach((s, k) => s.classList.toggle('on', k === i));
    status.textContent = steps[i].textContent;
    status.classList.toggle('done', i === 3);
    if (!calm) gsap.fromTo(status, { scale: 0.8 }, { scale: 1, duration: 0.5, ease: 'back.out(2)' });
  };
  const auto = () => { clearInterval(timer); if (!calm) timer = window.setInterval(() => setStep((cur + 1) % 4), 2600); };
  steps.forEach((s, i) => s.addEventListener('click', () => { setStep(i); auto(); }));
  auto();
}

// ---- pages : projets, expérience, compétences
if (!calm) {
  gsap.from('.phead .wrap > *', { y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' });
  $$('.proj').forEach(p => {
    const st = { trigger: p, start: 'top 78%', once: true };
    gsap.from($$('.ptext > *', p), { y: 30, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', scrollTrigger: st });
    const lap = $('.laptop', p);
    if (lap) gsap.from(lap, { y: 70, rotateX: 18, opacity: 0, duration: 1, ease: 'power3.out', transformPerspective: 1200, scrollTrigger: st });
    const card = $('.proj-card', p);
    if (card) gsap.from(card, { y: 60, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: st });
    $$('.phone', p).forEach((ph, i) => {
      gsap.from(ph, { y: 90, opacity: 0, duration: 0.9, delay: 0.15 + i * 0.12, ease: 'power3.out', scrollTrigger: st });
      gsap.to(ph, { y: i % 2 ? -26 : 22, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
    });
  });
  if ($('#tl')) {
    gsap.from('.line', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: '#tl', start: 'top 70%', end: 'bottom 60%', scrub: true } });
    $$('.job').forEach(j => gsap.from(j, { x: 40, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: j, start: 'top 85%', once: true } }));
  }
  $$('.sk').forEach(el => gsap.from(el, { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
}
