/**
 * The home page landscape, painted on a canvas: a sky, a sun, four ranges of ink mountains with
 * pines and a pagoda, bands of mist between them, a flock of birds and falling plum petals.
 * The mountains are generated once per size (seeded noise, so they are always the same) and
 * cached as images; each frame only places them, so it stays light on phones.
 *
 * The intro (intro.ts) drives `Shot`: an ink drop falls on the paper, its stain spreads and the
 * landscape appears inside it while the camera tilts down onto the mountains.
 */

/** Small seeded random generator (mulberry32). */
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth 1-D value noise in [0, 1]; with `period` it wraps around (for the ink stain's edge). */
function noise(seed: number, period = 1024) {
  const r = rng(seed);
  const v = Array.from({ length: period }, r);
  return (x: number) => {
    const i = Math.floor(x);
    const f = x - i;
    const a = v[((i % period) + period) % period];
    const b = v[(((i + 1) % period) + period) % period];
    return a + (b - a) * f * f * (3 - 2 * f);
  };
}

export interface Palette {
  paper: string; ink: string; sky: [string, string, string]; sun: string; glow: string;
  layers: string[]; edge: string; mist: string; bird: string; petal: string;
}

export function palette(dark: boolean): Palette {
  return dark
    ? {
      paper: '#17130f', ink: '#050403', sky: ['#17130f', '#33201a', '#7a3426'], sun: '#e0574b', glow: 'rgba(224, 87, 75, 0.45)',
      layers: ['#6e3d30', '#4d2c23', '#2e1b15', '#120c09'], edge: 'rgba(0, 0, 0, 0.5)', mist: '#17130f', bird: '#0c0806', petal: '#e58a7e',
    }
    : {
      paper: '#f4ede0', ink: '#1f1b16', sky: ['#f4ede0', '#f3dcc0', '#eba57c'], sun: '#c3392b', glow: 'rgba(214, 92, 58, 0.38)',
      layers: ['#b8907c', '#7e5b4d', '#45322b', '#1d1613'], edge: 'rgba(20, 12, 8, 0.45)', mist: '#f4ede0', bird: '#2a201b', petal: '#d46f63',
    };
}

/** What the intro animates; at rest every value is the finished scene. */
export interface Shot {
  drop: number; // 0 → 1: the ink drop falls
  splash: number; // 0 → 1: the splatter around the impact
  bloom: number; // 0 → 1: the stain spreads until it fills the screen
  camera: number; // 1 → 0: the mountains rise into place (a tilt down)
  zoom: number; // ≥ 1: a slow push in
  sun: number; // 0 → 1: the sun rises
  shake: number; // the seal's thud
  dive: number; // 0 → 1: the scroll flies the camera into the mountains and through the mist
}

export const restShot = (): Shot => ({ drop: 1, splash: 1, bloom: 1, camera: 0, zoom: 1, sun: 1, shake: 0, dive: 0 });

interface Layer { img: HTMLCanvasElement; z: number; rise: number }
interface Mist { y: number; w: number; h: number; x: number; speed: number; alpha: number; after: number }
interface Petal { x: number; y: number; vy: number; sway: number; phase: number; size: number; spin: number; rot: number }

const LAYERS = [
  { base: 0.66, amp: 0.36, freq: 1.5, seed: 11, z: 4.4, rise: 0.12 },
  { base: 0.77, amp: 0.34, freq: 2.0, seed: 29, z: 3.1, rise: 0.22, pagoda: true },
  { base: 0.9, amp: 0.27, freq: 2.6, seed: 47, z: 2.15, rise: 0.34, trees: 0.5 },
  { base: 1.04, amp: 0.2, freq: 3.3, seed: 61, z: 1.45, rise: 0.48, trees: 1 },
];

export class Scene {
  private ctx: CanvasRenderingContext2D;
  private W = 0;
  private H = 0;
  private dpr = 1;
  private layers: Layer[] = [];
  private mists: Mist[] = [];
  private petals: Petal[] = [];
  private mistSprite!: HTMLCanvasElement;
  private grain: CanvasPattern | null = null;
  private edgeA = noise(5, 9);
  private edgeB = noise(9, 41);
  private splats: { a: number; d: number; r: number }[] = [];
  pal: Palette;

  constructor(private canvas: HTMLCanvasElement, dark: boolean) {
    this.ctx = canvas.getContext('2d')!;
    this.pal = palette(dark);
    const r = rng(3);
    this.splats = Array.from({ length: 34 }, () => ({ a: r() * Math.PI * 2, d: 0.035 + Math.pow(r(), 1.6) * 0.3, r: 0.5 + Math.pow(r(), 3) * 7 }));
  }

  setDark(dark: boolean) { this.pal = palette(dark); this.build(); }

  /** Measures the canvas and paints the cached layers again. */
  resize() {
    const box = this.canvas.getBoundingClientRect();
    const W = Math.round(box.width);
    const H = Math.round(box.height);
    if (W === this.W && H === this.H) return;
    this.W = W;
    this.H = H;
    this.dpr = Math.min(devicePixelRatio || 1, W < 700 ? 2 : 1.5);
    this.canvas.width = Math.round(W * this.dpr);
    this.canvas.height = Math.round(H * this.dpr);
    this.build();
  }

  private make(w: number, h: number) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * this.dpr));
    c.height = Math.max(1, Math.round(h * this.dpr));
    const x = c.getContext('2d')!;
    x.scale(this.dpr, this.dpr);
    return [c, x] as const;
  }

  private build() {
    const { W, H, pal } = this;
    if (!W || !H) return;
    // Peaks are spaced for a wide screen; narrow screens see a slice of the same range.
    const unit = Math.max(W, 1000);
    this.layers = LAYERS.map((L, li) => {
      const [img, x] = this.make(W, H * 1.4);
      const n = noise(L.seed);
      const ridge = (px: number) => {
        const u = (px / unit) * L.freq * 1.6;
        let s = 0, a = 1, f = 1, norm = 0;
        for (let o = 0; o < 5; o++) { s += a * n(u * f + o * 31.7); norm += a; a *= 0.48; f *= 2.13; }
        s /= norm;
        return Math.pow(Math.max(0, (s - 0.2) / 0.6), 2.1);
      };
      const top = (L.base - L.amp) * H;
      const g = x.createLinearGradient(0, top, 0, L.base * H + H * 0.04);
      g.addColorStop(0, pal.layers[li]);
      g.addColorStop(0.5, pal.layers[li]);
      g.addColorStop(1, pal.mist);
      const pts: [number, number][] = [];
      for (let px = -4; px <= W + 4; px += 3) pts.push([px, L.base * H - L.amp * H * ridge(px)]);
      x.beginPath();
      x.moveTo(-4, H * 1.4);
      pts.forEach(([px, py]) => x.lineTo(px, py));
      x.lineTo(W + 4, H * 1.4);
      x.closePath();
      x.fillStyle = g;
      x.fill();
      // A darker brush line along the ridge, like the painter's first outline.
      x.beginPath();
      pts.forEach(([px, py], i) => (i ? x.lineTo(px, py) : x.moveTo(px, py)));
      x.strokeStyle = pal.edge;
      x.globalAlpha = 0.35 + li * 0.12;
      x.lineWidth = 1 + li * 0.4;
      x.stroke();
      x.globalAlpha = 1;
      x.fillStyle = g;
      x.strokeStyle = g;
      const r = rng(L.seed * 7);
      if (L.trees) {
        // Pines along the ridge, only where it is high enough to still be dark.
        const scale = H * (0.018 + 0.03 * L.trees);
        for (let px = r() * 30; px < W; px += 10 + r() * 46) {
          const py = L.base * H - L.amp * H * ridge(px);
          if (py > L.base * H - L.amp * H * 0.08) continue;
          if (r() < 0.25) continue;
          this.pine(x, px, py + 2, scale * (0.6 + r() * 0.7), r);
        }
      }
      if (L.pagoda) {
        // The pagoda stands on the highest peak of the left half (or the middle on phones).
        let best = W * 0.1, bestY = Infinity;
        const from = W < 700 ? W * 0.3 : W * 0.06, to = W < 700 ? W * 0.7 : W * 0.42;
        for (let px = from; px < to; px += 2) { const py = L.base * H - L.amp * H * ridge(px); if (py < bestY) { bestY = py; best = px; } }
        this.pagoda(x, best, bestY + 3, H * 0.075);
      }
      return { img, z: L.z, rise: L.rise };
    });

    // Mist: one soft sprite, drawn stretched in bands between the ranges.
    const [m, mx] = this.make(256, 256);
    const mg = mx.createRadialGradient(128, 128, 0, 128, 128, 128);
    mg.addColorStop(0, this.alpha(pal.mist, 0.95));
    mg.addColorStop(0.5, this.alpha(pal.mist, 0.5));
    mg.addColorStop(1, this.alpha(pal.mist, 0));
    mx.fillStyle = mg;
    mx.fillRect(0, 0, 256, 256);
    this.mistSprite = m;
    const r = rng(77);
    this.mists = [0.6, 0.66, 0.72, 0.8, 0.86, 0.93, 0.99].map((y, i) => ({
      y: y * H, w: W * (0.7 + r() * 0.8), h: H * (0.07 + r() * 0.06), x: r() * W,
      speed: (r() < 0.5 ? -1 : 1) * (4 + r() * 9), alpha: 0.45 + r() * 0.35, after: Math.min(3, Math.floor(i / 2)),
    }));

    // Plum petals.
    const pr = rng(101);
    const count = W < 700 ? 9 : 16;
    this.petals = Array.from({ length: count }, () => ({
      x: pr() * W, y: pr() * H, vy: 14 + pr() * 22, sway: 12 + pr() * 30, phase: pr() * 6.28,
      size: 4 + pr() * 5, spin: 0.6 + pr() * 1.6, rot: pr() * 6.28,
    }));

    // Paper grain.
    const [gc, gx] = this.make(160, 160);
    const id = gx.createImageData(gc.width, gc.height);
    const gr = rng(13);
    for (let i = 0; i < id.data.length; i += 4) { const v = gr() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 14; }
    gx.putImageData(id, 0, 0);
    this.grain = this.ctx.createPattern(gc, 'repeat');
  }

  private alpha(hex: string, a: number) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
  }

  /** A pine in a few brush dabs: a leaning trunk and flat tiers of needles. */
  private pine(x: CanvasRenderingContext2D, px: number, py: number, h: number, r: () => number) {
    const lean = (r() - 0.5) * h * 0.25;
    x.lineWidth = Math.max(1, h * 0.06);
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(px, py);
    x.quadraticCurveTo(px + lean * 0.2, py - h * 0.5, px + lean, py - h);
    x.stroke();
    const tiers = 3 + Math.floor(r() * 3);
    for (let t = 0; t < tiers; t++) {
      const k = (t + 1) / (tiers + 0.5);
      const cx = px + lean * k + (r() - 0.5) * h * 0.15;
      const cy = py - h * (0.3 + 0.7 * k);
      const w = h * (0.55 - 0.35 * k) * (0.8 + r() * 0.5);
      x.beginPath();
      x.ellipse(cx, cy, w, h * 0.09, (r() - 0.5) * 0.25, 0, Math.PI * 2);
      x.fill();
    }
  }

  /** A five-tier pagoda silhouette with upturned eaves. */
  private pagoda(x: CanvasRenderingContext2D, px: number, py: number, h: number) {
    const tiers = 5;
    const th = h / (tiers + 0.8);
    let y = py;
    for (let i = 0; i < tiers; i++) {
      const w = h * (0.2 - i * 0.025);
      x.fillRect(px - w * 0.55, y - th * 0.7, w * 1.1, th * 0.7);
      y -= th * 0.7;
      const eave = w * 1.05;
      x.beginPath();
      x.moveTo(px - eave, y - th * 0.18);
      x.quadraticCurveTo(px - eave * 0.6, y + th * 0.02, px - w * 0.3, y - th * 0.12);
      x.lineTo(px - w * 0.25, y - th * 0.3);
      x.lineTo(px + w * 0.25, y - th * 0.3);
      x.lineTo(px + w * 0.3, y - th * 0.12);
      x.quadraticCurveTo(px + eave * 0.6, y + th * 0.02, px + eave, y - th * 0.18);
      x.closePath();
      x.fill();
      y -= th * 0.3;
    }
    x.fillRect(px - h * 0.006, y - th * 0.9, h * 0.012, th * 0.9);
  }

  /** The sun's centre and radius for this screen. */
  sunAt(shot: Shot) {
    const { W, H } = this;
    const portrait = W < H;
    const R = Math.min(W, H) * (portrait ? 0.2 : 0.14);
    const x = W * (portrait ? 0.66 : 0.71);
    const y0 = H * (portrait ? 0.6 : 0.42);
    return { x, y: y0 + (1 - shot.sun) * H * 0.34, R };
  }

  /** Paints one frame; `t` is the time in seconds. */
  draw(shot: Shot, t: number) {
    const { ctx, W, H, pal } = this;
    if (!W) return;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    if (shot.bloom >= 1) { this.landscape(shot, t); return; }

    // Before the stain covers the screen: paper, the drop, the splatter and the stain.
    ctx.fillStyle = pal.paper;
    ctx.fillRect(0, 0, W, H);
    const ix = W * 0.5, iy = H * 0.44;
    const small = Math.min(W, H);
    const dropInk = pal.paper === '#17130f' ? pal.sun : pal.ink;
    if (shot.splash > 0) {
      ctx.fillStyle = dropInk;
      const k = 1 - Math.pow(1 - shot.splash, 3);
      for (const s of this.splats) {
        const d = s.d * small * k;
        ctx.beginPath();
        ctx.arc(ix + Math.cos(s.a) * d, iy + Math.sin(s.a) * d * 0.8, s.r * (0.4 + 0.6 * k), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (shot.bloom > 0) {
      const far = Math.hypot(Math.max(ix, W - ix), Math.max(iy, H - iy));
      const R = Math.pow(shot.bloom, 1.4) * far * 1.35 + small * 0.03;
      this.stain(ix, iy, R * 1.1, t, dropInk, 0.3);
      this.stain(ix, iy, R * 1.04, t, dropInk, 1);
      ctx.save();
      this.stainPath(ix, iy, R, t);
      ctx.clip();
      this.landscape(shot, t);
      ctx.restore();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }
    if (shot.drop < 1) {
      const y = -20 + (iy + 20) * shot.drop * shot.drop;
      const s = small * 0.012;
      ctx.fillStyle = dropInk;
      ctx.beginPath();
      ctx.ellipse(ix, y, s, s * (1 + shot.drop * 1.6), 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private stainPath(x: number, y: number, R: number, t: number) {
    const { ctx } = this;
    ctx.beginPath();
    const N = 140;
    for (let i = 0; i <= N; i++) {
      const a = (i / N) * Math.PI * 2;
      const r = R * (1 + 0.2 * (this.edgeA((i / N) * 9 + t * 0.15) - 0.5) * 2 + 0.07 * (this.edgeB((i / N) * 41 - t * 0.3) - 0.5) * 2);
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
    }
    ctx.closePath();
  }

  /** The stain's dark rim: a solid edge and a fainter halo where the ink bleeds into the paper. */
  private stain(x: number, y: number, R: number, t: number, color: string, alpha: number) {
    const { ctx } = this;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    this.stainPath(x, y, R, t);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  private landscape(shot: Shot, t: number) {
    const { ctx, W, H, pal } = this;
    const dive = shot.dive;
    ctx.save();
    if (shot.shake) ctx.translate((Math.random() - 0.5) * shot.shake * 10, (Math.random() - 0.5) * shot.shake * 10);
    ctx.translate(W / 2, H);
    ctx.scale(shot.zoom, shot.zoom);
    ctx.translate(-W / 2, -H);

    const sky = ctx.createLinearGradient(0, 0, 0, H * 0.75);
    sky.addColorStop(0, pal.sky[0]);
    sky.addColorStop(0.45, pal.sky[1]);
    sky.addColorStop(1, pal.sky[2]);
    ctx.fillStyle = sky;
    ctx.fillRect(-W, -H, W * 3, H * 3);

    // The dive: the camera moves forward; each range grows by its distance (z / (z − camera)),
    // so the near hills rush past while the far ones barely move. It aims at the sun.
    const sun = this.sunAt(shot);
    const vx = sun.x * 0.6 + W * 0.2, vy = H * 0.74;
    const cam = dive * 1.36;
    const grow = (z: number) => z / Math.max(0.04, z - cam);
    const zoomAt = (k: number) => { ctx.translate(vx, vy); ctx.scale(k, k); ctx.translate(-vx, -vy); };

    ctx.save();
    zoomAt(grow(9));
    const sy = sun.y + shot.camera * H * 0.08;
    const glow = ctx.createRadialGradient(sun.x, sy, sun.R * 0.6, sun.x, sy, sun.R * 4.2);
    glow.addColorStop(0, pal.glow);
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(sun.x - sun.R * 4.2, sy - sun.R * 4.2, sun.R * 8.4, sun.R * 8.4);
    const disc = ctx.createRadialGradient(sun.x - sun.R * 0.3, sy - sun.R * 0.3, 0, sun.x, sy, sun.R);
    disc.addColorStop(0, pal.sun);
    disc.addColorStop(1, this.alpha(pal.sun, 0.9));
    ctx.fillStyle = disc;
    ctx.beginPath();
    ctx.arc(sun.x, sy, sun.R, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    this.birds(t, dive);

    this.layers.forEach((L, i) => {
      const k = grow(L.z);
      if (k > 9) return;
      ctx.save();
      zoomAt(k);
      ctx.globalAlpha = k > 3.2 ? Math.max(0, 1 - (k - 3.2) / 3.5) : 1;
      const y = shot.camera * H * L.rise;
      ctx.drawImage(L.img, 0, y, W, H * 1.4);
      for (const m of this.mists) if (m.after === i) this.mist(m, t, y);
      ctx.restore();
    });

    // The bottom fades into the page.
    const fade = ctx.createLinearGradient(0, H * 0.86, 0, H);
    fade.addColorStop(0, this.alpha(pal.paper, 0));
    fade.addColorStop(1, pal.paper);
    ctx.fillStyle = fade;
    ctx.fillRect(0, H * 0.86, W, H * 0.15);

    this.drawPetals(t, shot);

    // Through the clouds: banks of mist rush at the camera (then the canvas fades, intro.ts).
    if (dive > 0.3) {
      const k = (dive - 0.3) / 0.7;
      for (let i = 0; i < 6; i++) {
        const z = 1 + i * 0.5;
        const g = z / Math.max(0.05, z - k * (1 + i * 0.5) * 0.98);
        const a = Math.min(1, k * 1.6) * Math.max(0, 1 - (g - 1) / 7);
        if (a <= 0) continue;
        const w = W * (0.9 + (i % 3) * 0.35) * g;
        const h = H * 0.45 * g;
        const x = vx + Math.cos(i * 2.4) * W * 0.28 * g - w / 2;
        const y = vy + Math.sin(i * 1.7) * H * 0.12 * g - h / 2;
        ctx.globalAlpha = a;
        ctx.drawImage(this.mistSprite, x, y, w, h);
      }
      ctx.globalAlpha = 1;
    }
    ctx.restore();
    if (this.grain) {
      ctx.fillStyle = this.grain;
      ctx.fillRect(0, 0, W, H);
    }
  }

  private mist(m: Mist, t: number, dy: number) {
    const { ctx, W } = this;
    const span = W + m.w;
    const x = ((((m.x + m.speed * t) % span) + span) % span) - m.w;
    ctx.globalAlpha = m.alpha;
    ctx.drawImage(this.mistSprite, x, m.y + dy - m.h / 2, m.w, m.h);
    ctx.globalAlpha = 1;
  }

  /** A loose V of birds that crosses the sky every half minute or so. */
  private birds(t: number, dive: number) {
    const { ctx, W, H, pal } = this;
    const cycle = 34;
    const k = ((t + 4) % cycle) / cycle;
    const cx = -W * 0.15 + k * W * 1.3;
    const cy = H * 0.22 + Math.sin(t * 0.4) * H * 0.02 - dive * H * 0.3;
    const size = Math.max(5, Math.min(W, H) * 0.011);
    const flock = [[0, 0], [-1, 0.6], [-1.9, 1.1], [-1.2, -0.7], [-2.4, -1.2], [-3.1, 1.7], [-3.6, -0.3]];
    ctx.strokeStyle = pal.bird;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    flock.forEach(([fx, fy], i) => {
      const x = cx + fx * size * 4.2 + Math.sin(t * 0.7 + i) * size * 0.6;
      const y = cy + fy * size * 3 + Math.cos(t * 0.9 + i * 2) * size * 0.4;
      const flap = Math.sin(t * 7 + i * 1.7);
      const w = size * (1 - i * 0.04);
      ctx.lineWidth = Math.max(1.2, w * 0.24);
      ctx.beginPath();
      ctx.moveTo(x - w, y - w * 0.15 - flap * w * 0.55);
      ctx.quadraticCurveTo(x - w * 0.45, y - w * 0.35 - flap * w * 0.2, x, y);
      ctx.quadraticCurveTo(x + w * 0.45, y - w * 0.35 - flap * w * 0.2, x + w, y - w * 0.15 - flap * w * 0.55);
      ctx.stroke();
    });
  }

  private drawPetals(t: number, shot: Shot) {
    const { ctx, H, W, pal } = this;
    ctx.fillStyle = pal.petal;
    ctx.globalAlpha = 0.85 * Math.min(1, shot.sun * 1.4);
    for (const p of this.petals) {
      const y = ((p.y + p.vy * t) % (H + 40)) - 20;
      const x = (p.x + Math.sin(t * 0.8 + p.phase) * p.sway + t * 6) % (W + 20);
      const flip = Math.cos(t * p.spin + p.phase);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(p.rot + t * 0.5);
      ctx.scale(1, Math.max(0.15, Math.abs(flip)));
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }
}
