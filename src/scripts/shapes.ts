// Shape engine: draws each section's shapes every frame while the section is on screen,
// and clips a recolored copy of every [data-ink] text to the shape it overlaps.

type Shape = {
  sides: number; fill: string; ink: string; x: number; y: number; size: number;
  round?: number; spin?: number; drift?: number; scroll?: number; phase?: number;
};

const N = 72; // points per outline
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TAU = Math.PI * 2;

type Ink = { el: HTMLElement; tints: HTMLElement[]; dx: number; dy: number };
type Scene = {
  section: HTMLElement; svg: SVGSVGElement; paths: SVGPathElement[]; shapes: Shape[];
  inks: Ink[]; w: number; h: number; visible: boolean; enter: number; px: number; py: number;
};

function outline(s: Shape, t: number, sc: Scene, scrollOff: number, grow: number) {
  const ph = s.phase ?? 0, spin = s.spin ?? 1, drift = s.drift ?? 1;
  const R = (Math.min(sc.w, 1400) * s.size * grow) / 2;
  const cx = s.x * sc.w + Math.sin(t * 0.00031 + ph) * sc.w * 0.035 * drift + sc.px * (s.size * 40);
  const cy = s.y * sc.h + Math.cos(t * 0.00027 + ph * 1.3) * sc.h * 0.05 * drift + scrollOff * (s.scroll ?? 0.15) + sc.py * (s.size * 40);
  const rot = ph + t * 0.00009 * spin + scrollOff * 0.0015 * spin;
  const round = Math.min(1, Math.max(0, (s.round ?? 0.3) + 0.1 * Math.sin(t * 0.00045 + ph)));
  const sx = 1 + 0.045 * Math.sin(t * 0.0006 + ph * 2);
  const sy = 1 / sx;
  const pts: [number, number][] = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU;
    let r = 1;
    if (s.sides >= 3) {
      const seg = TAU / s.sides;
      const local = (((a - rot) % seg) + seg) % seg - seg / 2;
      const poly = Math.cos(Math.PI / s.sides) / Math.cos(local);
      r = poly * (1 - round) + round * (0.82 + 0.18 * Math.cos(Math.PI / s.sides));
    }
    const wobble = 1 + 0.012 * Math.sin(a * 3 + t * 0.0008 + ph);
    pts.push([cx + Math.cos(a) * R * r * sx * wobble, cy + Math.sin(a) * R * r * sy * wobble]);
  }
  return pts;
}

function setup(section: HTMLElement): Scene | null {
  const svg = section.querySelector<SVGSVGElement>(':scope > svg.shapes');
  if (!svg) return null;
  const shapes: Shape[] = JSON.parse(svg.dataset.shapes!);
  const paths = [...svg.querySelectorAll('path')];
  const inks: Ink[] = [...section.querySelectorAll<HTMLElement>('[data-ink]')].map((el) => {
    el.classList.add('ink');
    const html = el.innerHTML;
    const tints = shapes.map((s) => {
      const span = document.createElement('span');
      span.className = 'ink-tint';
      span.setAttribute('aria-hidden', 'true');
      span.style.color = s.ink;
      span.innerHTML = html;
      el.appendChild(span);
      return span;
    });
    return { el, tints, dx: 0, dy: 0 };
  });
  return { section, svg, paths, shapes, inks, w: 0, h: 0, visible: true, enter: -1, px: 0, py: 0 };
}

function measure(sc: Scene) {
  const r = sc.section.getBoundingClientRect();
  sc.w = r.width; sc.h = r.height;
  sc.svg.setAttribute('viewBox', `0 0 ${sc.w} ${sc.h}`);
  sc.inks.forEach((ink) => {
    const e = ink.el.getBoundingClientRect();
    ink.dx = e.left - r.left; ink.dy = e.top - r.top;
  });
}

function draw(sc: Scene, t: number) {
  const r = sc.section.getBoundingClientRect();
  const scrollOff = reduce ? 0 : (r.top + r.height / 2 - innerHeight / 2) * -0.35;
  if (sc.enter < 0) sc.enter = t;
  const p = reduce ? 1 : Math.min(1, (t - sc.enter) / 1100);
  const grow = 0.55 + 0.45 * (1 - Math.pow(1 - p, 3));
  sc.shapes.forEach((s, i) => {
    const pts = outline(s, reduce ? 0 : t, sc, scrollOff, grow);
    sc.paths[i].setAttribute('d', 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z');
    sc.inks.forEach((ink) => {
      ink.tints[i].style.clipPath = `polygon(${pts.map(([x, y]) => `${(x - ink.dx).toFixed(1)}px ${(y - ink.dy).toFixed(1)}px`).join(',')})`;
    });
  });
}

const scenes = [...document.querySelectorAll<HTMLElement>('[data-scene]')].map(setup).filter(Boolean) as Scene[];
const remeasure = () => scenes.forEach(measure);
remeasure();
addEventListener('resize', remeasure);
document.fonts?.ready.then(remeasure);

if (reduce) {
  scenes.forEach((sc) => draw(sc, 0));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const sc = scenes.find((s) => s.section === e.target)!;
      sc.visible = e.isIntersecting;
      if (!e.isIntersecting) sc.enter = -1;
    });
  }, { rootMargin: '120px 0px' });
  scenes.forEach((sc) => io.observe(sc.section));

  scenes.filter((sc) => sc.svg.hasAttribute('data-pointer')).forEach((sc) => {
    if (!matchMedia('(pointer: fine)').matches) return;
    sc.section.addEventListener('pointermove', (e) => {
      sc.px = e.clientX / innerWidth - 0.5;
      sc.py = e.clientY / innerHeight - 0.5;
    });
  });

  const loop = (t: number) => {
    scenes.forEach((sc) => sc.visible && draw(sc, t));
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
