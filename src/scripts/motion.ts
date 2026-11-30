import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { startScenery } from './scenery';

gsap.registerPlugin(ScrollTrigger, SplitText);

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Smooth scroll for the whole site, driven by GSAP's ticker so ScrollTrigger stays in sync.
let lenis: Lenis | null = null;
function smoothScroll() {
  if (lenis || reduced()) return;
  lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

let ctx: gsap.Context | null = null;

/** Headings rise out of a mask, line by line. */
function headings() {
  const hero = document.querySelector<HTMLElement>('.intro h1'); // the home hero comes in with the intro (cinema/intro.ts)
  if (hero) {
    const split = SplitText.create(hero, { type: 'lines', mask: 'lines' });
    gsap.from(split.lines, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.09, delay: 0.1 });
    gsap.from('.intro .lead', { autoAlpha: 0, y: 16, duration: 0.9, ease: 'power3.out', delay: 0.45, stagger: 0.08 });
  }
  document.querySelectorAll<HTMLElement>('.head h2, .build-copy h2, .lv-head h2').forEach((h) => {
    const split = SplitText.create(h, { type: 'lines', mask: 'lines' });
    gsap.from(split.lines, {
      yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.08,
      scrollTrigger: { trigger: h, start: 'top 85%' },
    });
  });
}

/** 木 → 林 → 森 written by the scroll. */
function build() {
  const section = document.querySelector<HTMLElement>('.build');
  if (!section) return;
  const inks = [...section.querySelectorAll<SVGPathElement>('.ink')];
  inks.forEach((p) => {
    const len = p.getTotalLength() + 1;
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
  });
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: section, pin: '.build-pin', start: 'top top', end: () => `+=${innerHeight * 2.6}`,
      scrub: 0.8, anticipatePin: 1,
    },
  });
  section.querySelectorAll<HTMLElement>('.build-char').forEach((fig) => {
    fig.querySelectorAll<SVGPathElement>('.ink').forEach((p) => tl.to(p, { strokeDashoffset: 0, duration: 1 }));
    tl.from(fig.querySelector('figcaption'), { autoAlpha: 0, y: 10, duration: 1.2 }, '<');
    const plus = fig.querySelector('.plus');
    if (plus) tl.from(plus, { autoAlpha: 0, x: -12, duration: 1 });
  });
  tl.to('.build-hint', { autoAlpha: 0, duration: 1 }, 0);
}

/** The app tour: the phone stays while the steps and screens change with the scroll. */
function tour() {
  const section = document.querySelector<HTMLElement>('.tour');
  if (!section) return;
  const steps = [...section.querySelectorAll<HTMLElement>('.tour-steps li')];
  const shots = [...section.querySelectorAll<HTMLElement>('.tour-phone .shot')];
  const dots = [...section.querySelectorAll<HTMLElement>('.tour-dots span')];
  const glyphs = [...section.querySelectorAll<HTMLElement>('.tour-glyphs span')];
  const phone = section.querySelector<HTMLElement>('.tour-phone')!;
  let current = 0;
  const show = (i: number) => {
    if (i === current) return;
    const down = i > current;
    steps.forEach((s, k) => s.classList.toggle('on', k === i));
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
    // Stop anything still moving, so two steps can never show at once.
    gsap.killTweensOf(steps);
    steps.forEach((s, k) => { if (k !== i) gsap.set(s, { autoAlpha: 0, y: 0 }); });
    gsap.fromTo(steps[i], { autoAlpha: 0, y: down ? 24 : -24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' });
    gsap.killTweensOf(shots);
    shots.forEach((s, k) => { if (k !== i && k !== current) gsap.set(s, { opacity: 0, zIndex: 0, clipPath: 'none' }); });
    gsap.set(shots[current], { zIndex: 1 });
    gsap.fromTo(shots[i], { opacity: 1, zIndex: 2, clipPath: down ? 'inset(100% 0% 0% 0% round 0)' : 'inset(0% 0% 100% 0% round 0)' },
      { clipPath: 'inset(0% 0% 0% 0% round 0)', duration: 0.7, ease: 'expo.out', overwrite: true });
    // The phone turns a little toward the new screen and the brush character behind it changes.
    gsap.fromTo(phone, { rotateY: down ? -10 : 10, rotateZ: down ? 1.5 : -1.5 }, { rotateY: 0, rotateZ: 0, transformPerspective: 1000, duration: 0.9, ease: 'back.out(2)', overwrite: 'auto' });
    gsap.killTweensOf(glyphs);
    glyphs.forEach((g, k) => { if (k !== i) gsap.to(g, { autoAlpha: 0, scale: 1.08, duration: 0.4 }); });
    gsap.fromTo(glyphs[i], { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'power3.out' });
    current = i;
  };
  ScrollTrigger.create({
    trigger: section, pin: '.tour-pin', start: 'top top', end: () => `+=${innerHeight * (steps.length - 0.4) * 0.75}`,
    anticipatePin: 1,
    onUpdate: (st) => show(Math.min(steps.length - 1, Math.floor(st.progress * steps.length))),
  });
}

/**
 * Each section arrives like a slide: it comes up out of the depth, a little smaller, and is
 * fully solid by the time it reaches the lower part of the screen. Pinned sections move their
 * inner parts, since a transformed parent would break the pin.
 */
function slides() {
  if (!document.querySelector('.cinema')) return; // only the home page; the other pages stay as they were
  gsap.utils.toArray<HTMLElement>('.block > *, .tour-text, .tour-phone, .build-copy, .build-row').forEach((el) => {
    const phone = el.matches('.tour-phone');
    gsap.fromTo(el,
      { autoAlpha: 0, y: phone ? 110 : 70, scale: phone ? 0.9 : 0.95, rotateX: 4, transformPerspective: 1200, transformOrigin: '50% 100%' },
      { autoAlpha: 1, y: 0, scale: 1, rotateX: 0, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 100%', end: 'top 78%', scrub: 0.5 } });
  });
  // The ribbon of words opens from the middle, like a scroll being unrolled.
  const ribbon = document.querySelector('.ribbon');
  if (ribbon) {
    gsap.fromTo(ribbon, { clipPath: 'inset(0% 50% 0% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.out', scrollTrigger: { trigger: ribbon, start: 'top 95%', end: 'top 65%', scrub: 0.5 } });
  }
  // The last call grows into place and its phone rises out of it.
  const final = document.querySelector('.final');
  if (final) {
    gsap.fromTo(final, { scale: 0.9, y: 60, borderRadius: 80 }, { scale: 1, y: 0, borderRadius: 28, ease: 'power2.out', scrollTrigger: { trigger: final, start: 'top 100%', end: 'top 55%', scrub: 0.6 } });
    gsap.fromTo('.final-phone', { y: 180, rotate: 8 }, { y: 0, rotate: -3, ease: 'none', scrollTrigger: { trigger: final, start: 'top 90%', end: 'bottom 60%', scrub: 0.8 } });
  }
}

/** Numbers count up when they come into view. */
function stats() {
  document.querySelectorAll<HTMLElement>('.stat .num').forEach((el) => {
    const to = Number(el.dataset.to);
    const o = { v: 0 };
    el.textContent = '0';
    gsap.to(o, {
      v: to, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%' },
      onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString(document.documentElement.lang); },
    });
  });
}

/** The level stairs rise one after another. */
function stairs() {
  const el = document.querySelector('.stairs');
  if (!el) return;
  gsap.from('.stair', { scaleY: 0, duration: 1.1, ease: 'power3.out', stagger: 0.15, scrollTrigger: { trigger: el, start: 'top 85%' } });
  gsap.utils.toArray<HTMLElement>('.lv-big').forEach((b) => gsap.fromTo(b, { yPercent: 30 }, { yPercent: -30, ease: 'none', scrollTrigger: { trigger: b.parentElement!, scrub: true } }));
}

/** The ribbon of words runs on its own and speeds up with the scroll. */
function ribbon() {
  const track = document.querySelector<HTMLElement>('.ribbon-track');
  if (!track) return;
  const loop = gsap.to(track, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
  ScrollTrigger.create({
    trigger: track, start: 'top bottom', end: 'bottom top',
    onUpdate: (st) => {
      const v = Math.min(6, 1 + Math.abs(st.getVelocity()) / 400);
      loop.timeScale(st.direction < 0 ? -v : v);
      gsap.to(loop, { timeScale: st.direction < 0 ? -1 : 1, duration: 1.2, ease: 'power2.out', overwrite: true, delay: 0.1 });
    },
  });
}

/** Lists come in one row after another as they enter. */
function lists() {
  const targets = '.drills li, .steps li, .words li, .qa details, .keys .key, .free .stat, .try .row .cell';
  gsap.set(targets, { autoAlpha: 0, y: 28 });
  ScrollTrigger.batch(targets, {
    start: 'top 92%',
    onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.06, overwrite: true }),
    once: true,
  });
}

// Back to top, with a ring that shows how far down the page you are.
let topListening = false;
function toTop() {
  const update = () => {
    const btn = document.querySelector<HTMLButtonElement>('.totop');
    if (!btn) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    btn.querySelector<SVGCircleElement>('.ring')!.style.strokeDashoffset = String(1 - (max > 0 ? scrollY / max : 0));
    btn.classList.toggle('show', scrollY > innerHeight * 0.8);
  };
  const btn = document.querySelector<HTMLButtonElement>('.totop');
  if (btn) btn.onclick = () => (lenis ? lenis.scrollTo(0, { duration: 1.4 }) : scrollTo({ top: 0, behavior: 'smooth' }));
  if (!topListening) { addEventListener('scroll', update, { passive: true }); topListening = true; }
  update();
}

document.addEventListener('astro:page-load', () => {
  toTop();
  startScenery();
  ctx?.revert();
  ScrollTrigger.getAll().forEach((t) => t.kill());
  if (reduced()) return;
  smoothScroll();
  lenis?.scrollTo(0, { immediate: true });
  ctx = gsap.context(() => { headings(); ribbon(); slides(); tour(); stats(); build(); lists(); stairs(); });
  document.fonts.ready.then(() => ScrollTrigger.refresh());
});
