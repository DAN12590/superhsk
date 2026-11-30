/**
 * Unrolls the handscroll behind the page (Scenery.astro): as you scroll from the top to the
 * bottom of a page, the painting slides from its first mountains to its last ones, and the sky
 * warms a little towards the end, like a day passing.
 */
const clamp = (v: number) => Math.min(1, Math.max(0, v));

let listening = false;
let frame = 0;

export function startScenery() {
  const root = document.querySelector<HTMLElement>('.scenery');
  if (!root) return;
  const painting = root.querySelector<HTMLElement>('.scroll-painting')!;
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  const draw = () => {
    frame = 0;
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const p = still.matches ? 0.08 : clamp(scrollY / max);
    // The painting is as tall as the screen and many screens wide; slide it across.
    const travel = Math.max(0, painting.offsetWidth - innerWidth);
    painting.style.transform = `translate3d(${(-p * travel).toFixed(1)}px, 0, 0)`;
    root.style.setProperty('--day', p.toFixed(3));
  };

  const queue = () => { if (!frame) frame = requestAnimationFrame(draw); };
  if (!listening) {
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    listening = true;
  }
  draw();
  // Pinned sections add their length once ScrollTrigger has measured them.
  setTimeout(queue, 400);
}
