/**
 * Places the handscroll behind the page (Scenery.astro). It stays still: a painting that slid
 * sideways while the page went down made people dizzy. It is recentred when the window changes.
 */
let listening = false;

export function startScenery() {
  const place = () => {
    const painting = document.querySelector<HTMLElement>('.scroll-painting');
    if (!painting) return;
    // A calm stretch of the scroll: mountains on the left, water and mist on the right.
    const travel = Math.max(0, painting.offsetWidth - innerWidth);
    painting.style.transform = `translate3d(${(-0.08 * travel).toFixed(1)}px, 0, 0)`;
  };
  if (!listening) { addEventListener('resize', place); listening = true; }
  place();
}
