/**
 * Runs the home page opening (Cinema.astro): the landscape loop, the film intro on the first
 * visit of a session (skippable with the button, a scroll, a tap or a key) and the hero's
 * entrance. Later visits get a short camera settle; reduced motion gets a still picture.
 */
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { Scene, restShot, type Shot } from './scene';

gsap.registerPlugin(SplitText);

const SEEN = 'superhsk-intro';
let cleanup: (() => void) | null = null;

function seen() {
  try { return !!sessionStorage.getItem(SEEN); } catch { return true; }
}
function markSeen() {
  try { sessionStorage.setItem(SEEN, '1'); } catch { /* private mode */ }
}

/** The hero comes in over the landscape. */
function reveal(root: HTMLElement, delay = 0) {
  document.documentElement.classList.remove('cine-playing');
  root.classList.add('ready');
  const h1 = root.querySelector<HTMLElement>('.hero h1');
  if (h1) {
    const split = SplitText.create(h1, { type: 'lines', mask: 'lines' });
    gsap.from(split.lines, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.09, delay });
  }
  gsap.from(root.querySelectorAll('.hero .lead, .hero .playbadge, .hero .chips'), { autoAlpha: 0, y: 18, duration: 0.9, ease: 'power3.out', delay: delay + 0.3, stagger: 0.08 });
  gsap.from(root.querySelectorAll('.hero-phone .phone'), { y: 70, autoAlpha: 0, duration: 1.3, ease: 'expo.out', stagger: 0.12, delay: delay + 0.2 });
  gsap.from('.bar', { autoAlpha: 0, y: -12, duration: 0.8, ease: 'power3.out', delay: delay + 0.4 });
}

function start() {
  cleanup?.();
  cleanup = null;
  const root = document.querySelector<HTMLElement>('.cinema');
  if (!root) return;
  const canvas = root.querySelector<HTMLCanvasElement>('.cine-canvas')!;
  const overlay = root.querySelector<HTMLElement>('.cine-intro')!;
  const skip = root.querySelector<HTMLButtonElement>('.cine-skip')!;
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new Scene(canvas, dark.matches);
  const play = !still && !seen();
  const shot: Shot = play
    ? { drop: 0, splash: 0, bloom: 0, camera: 1, zoom: 1.22, sun: 0, shake: 0, dive: 0 }
    : still ? restShot() : { ...restShot(), camera: 0.3, zoom: 1.06, sun: 0.8 };

  scene.resize();
  const t0 = performance.now();
  let raf = 0;
  let visible = true;
  const text = root.querySelector<HTMLElement>('.hero-text');
  const phones = root.querySelector<HTMLElement>('.hero-phone');
  const hint = root.querySelector<HTMLElement>('.cine-hint');
  const frame = (now: number) => {
    raf = 0;
    if (!still) {
      // The section is taller than the screen and its stage is sticky: the extra scroll is the dive.
      const box = root.getBoundingClientRect();
      const d = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - innerHeight)));
      shot.dive = d;
      // Flying in: the hero parts like a curtain, text out to the top left and the phones out to
      // the right, growing as they pass the camera. They stay solid until they are nearly gone.
      const fade = (from: number) => String(Math.max(0, 1 - Math.max(0, d - from) / 0.18));
      if (text) {
        text.style.transform = d ? `translate3d(${(-d * 60).toFixed(2)}vw, ${(-d * 90).toFixed(2)}vh, 0) scale(${(1 + d * 1.4).toFixed(4)})` : '';
        text.style.opacity = fade(0.3);
      }
      if (phones) {
        phones.style.transform = d ? `translate3d(${(d * 70).toFixed(2)}vw, ${(-d * 30).toFixed(2)}vh, 0) scale(${(1 + d * 1.5).toFixed(4)}) rotate(${(d * 8).toFixed(2)}deg)` : '';
        phones.style.opacity = fade(0.34);
      }
      if (hint) hint.style.opacity = String(Math.max(0, 1 - d * 10));
      // At the end of the dive the landscape melts into the page's own background.
      canvas.style.opacity = String(1 - Math.min(1, Math.pow(Math.max(0, (d - 0.5) / 0.42), 1.3)));
    }
    scene.draw(shot, (now - t0) / 1000);
    if (visible && !still) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  kick();

  const ro = new ResizeObserver(() => { scene.resize(); kick(); });
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); });
  io.observe(root);
  const onScheme = () => { scene.setDark(dark.matches); kick(); };
  dark.addEventListener('change', onScheme);

  let tl: gsap.core.Timeline | null = null;
  let done = false;
  const finish = (fast: boolean) => {
    if (done) return;
    done = true;
    markSeen();
    skip.hidden = true;
    removeEventListener('wheel', onSkip);
    removeEventListener('touchstart', onSkip);
    removeEventListener('keydown', onSkip);
    if (fast) {
      tl?.kill();
      gsap.to(shot, { ...restShot(), duration: 0.7, ease: 'power2.out' });
      gsap.to(overlay, { autoAlpha: 0, duration: 0.35 });
      reveal(root, 0.1);
    }
  };
  const onSkip = () => finish(true);

  if (play) {
    document.documentElement.classList.add('cine-playing');
    overlay.style.visibility = 'visible';
    const inks = [...overlay.querySelectorAll<SVGPathElement>('.cine-ink')];
    inks.forEach((p) => { const len = p.getTotalLength() + 1; gsap.set(p, { strokeDasharray: len, strokeDashoffset: len }); });
    const name = overlay.querySelector('.cine-name')!;
    tl = gsap.timeline()
      .to(shot, { drop: 1, duration: 0.6, ease: 'power2.in' }, 0.35)
      .to(shot, { splash: 1, duration: 0.5, ease: 'power3.out' }, 0.95)
      .to(shot, { bloom: 1, duration: 1.7, ease: 'power2.inOut' }, 0.95)
      .to(shot, { camera: 0, duration: 3.6, ease: 'power3.inOut' }, 1.1)
      .to(shot, { zoom: 1, duration: 5.4, ease: 'power2.out' }, 1.1)
      .to(shot, { sun: 1, duration: 3.4, ease: 'power2.out' }, 1.3)
      .fromTo(skip, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 0.6);
    let at = 2.75;
    inks.forEach((p) => { tl!.to(p, { strokeDashoffset: 0, duration: 0.26, ease: 'power1.inOut' }, at); at += 0.3; });
    tl.fromTo('.cine-seal', { autoAlpha: 0, scale: 2.6, rotate: -18 }, { autoAlpha: 1, scale: 1, rotate: -5, duration: 0.32, ease: 'power4.in' }, at + 0.15)
      .fromTo(shot, { shake: 1 }, { shake: 0, duration: 0.45, ease: 'power2.out' }, at + 0.47)
      .fromTo('.cine-seal', { boxShadow: '0 0 0 0 rgba(168, 48, 43, 0.5)' }, { boxShadow: '0 0 0 26px rgba(168, 48, 43, 0)', duration: 0.6 }, at + 0.47)
      .fromTo(name, { clipPath: 'inset(0 100% 0 0)', autoAlpha: 1 }, { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'power3.inOut' }, at + 0.55)
      .to(overlay, { autoAlpha: 0, y: -40, filter: 'blur(10px)', duration: 0.9, ease: 'power2.in' }, at + 1.9)
      .call(() => { finish(false); reveal(root); }, [], at + 2.3);
    skip.hidden = false;
    skip.onclick = onSkip;
    // Let the first frames play before a stray scroll can skip them.
    setTimeout(() => {
      if (done) return;
      addEventListener('wheel', onSkip, { passive: true });
      addEventListener('touchstart', onSkip, { passive: true });
      addEventListener('keydown', onSkip);
    }, 500);
  } else {
    overlay.style.visibility = 'hidden';
    if (still) document.documentElement.classList.remove('cine-playing');
    else { gsap.to(shot, { ...restShot(), duration: 2.4, ease: 'power3.out' }); reveal(root); }
  }

  cleanup = () => {
    tl?.kill();
    gsap.killTweensOf(shot);
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    dark.removeEventListener('change', onScheme);
    removeEventListener('wheel', onSkip);
    removeEventListener('touchstart', onSkip);
    removeEventListener('keydown', onSkip);
    document.documentElement.classList.remove('cine-playing');
  };
}

document.addEventListener('astro:page-load', start);
document.addEventListener('astro:before-swap', () => { cleanup?.(); cleanup = null; });
