/**
 * Scroll-driven motion for the page:
 * - a globe of skill tiles that floats over the hero photo (#orbA), travels to
 *   the About photo (#orbB) and bursts into the skills grid (#grid);
 * - the progress bar, the active nav link and the counting figures.
 * Returns a function that stops everything.
 */

type Spot = { x: number; y: number; r: number };
type Tile = { el: HTMLElement; x: number; y: number; z: number; px: number; py: number; k: number };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const byId = (id: string) => document.getElementById(id) as HTMLElement;

function spotOf(el: Element): Spot {
  const r = el.getBoundingClientRect();
  return { x: r.left + scrollX + r.width / 2, y: r.top + scrollY + r.height / 2, r: r.width / 2 };
}

export function startPageEffects(): () => void {
  const abort = new AbortController();
  const { signal } = abort;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stops = [startGlobe(signal, still), startNav(), still ? () => {} : startCounters(signal)];
  return () => {
    abort.abort();
    stops.forEach((stop) => stop());
  };
}

function startGlobe(signal: AbortSignal, still: boolean) {
  const layer = byId("layer");
  const heroSpot = byId("orbA");
  const aboutSpot = byId("orbB");
  const ring = byId("ring");
  const tip = byId("tip");
  const bar = byId("bar");
  const slots = Array.from(byId("grid").children) as HTMLElement[];
  const n = slots.length;

  // Spread the tiles evenly over a sphere.
  const tiles: Tile[] = Array.from(layer.querySelectorAll<HTMLElement>(".ic"), (el, i) => {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996;
    return { el, x: Math.cos(a) * r, y, z: Math.sin(a) * r, px: 0, py: 0, k: 1 };
  });

  let vh = 0;
  let from: Spot;
  let to: Spot;
  let targets: Spot[] = [];
  const measure = () => {
    vh = innerHeight;
    from = spotOf(heroSpot);
    to = spotOf(aboutSpot);
    targets = slots.map((li) => spotOf(li.firstElementChild!));
  };
  measure();
  const resize = new ResizeObserver(measure);
  resize.observe(document.body);
  addEventListener("resize", measure, { signal });
  document.body.classList.add("fly");

  let turn = 0;
  let tilt = -0.25;
  let speed = 0.004;
  let hold: { x: number; y: number } | null = null;
  let over: Tile | null = null;
  let scroll = scrollY;
  let raf = 0;

  const frame = () => {
    scroll = still ? scrollY : mix(scroll, scrollY, 0.16);
    if (Math.abs(scroll - scrollY) < 0.3) scroll = scrollY;
    if (!hold && !still) {
      if (!over) turn += speed;
      speed = mix(speed, 0.004, 0.03);
    }

    // t: hero to About. q: About to the skills grid.
    const travelEnd = Math.max(200, to.y - vh * 0.5);
    const t = smooth(clamp((scroll - 30) / (travelEnd - 30)));
    const landEnd = targets[0].y - vh * 0.5;
    const landStart = Math.max(travelEnd + 40, landEnd - vh * 0.55);
    const q = clamp((scroll - landStart) / Math.max(120, landEnd - landStart));

    const cx = mix(from.x, to.x, t);
    const cy = mix(from.y, to.y, t);
    const radius = mix(from.r * 0.95, to.r * 0.86, t);
    // On phones the globe passes over text, so it fades on the way.
    const fade = innerWidth < 820 ? 1 - 0.8 * Math.sin(Math.PI * t) : 1;
    const base = clamp(radius / 180, 0.42, 1.25);
    const cosY = Math.cos(turn);
    const sinY = Math.sin(turn);
    const cosX = Math.cos(tilt);
    const sinX = Math.sin(tilt);
    const width = document.body.clientWidth;

    tiles.forEach((o, i) => {
      const x = o.x * cosY + o.z * sinY;
      const depth = o.z * cosY - o.x * sinY;
      const y = o.y * cosX - depth * sinX;
      const z = depth * cosX + o.y * sinX;
      const p = smooth(clamp(q * 1.6 - (i / n) * 0.6));
      const landed = p >= 1;
      slots[i].toggleAttribute("data-lit", landed);
      o.el.style.visibility = landed ? "hidden" : "visible";
      if (landed) return;
      const burst = Math.sin(Math.PI * p) * radius * 0.7;
      o.k = mix(base * (0.72 + z * 0.32), 1, p);
      o.px = clamp(mix(cx + x * radius, targets[i].x, p) + x * burst, 24, width - 24);
      o.py = mix(cy + y * radius, targets[i].y, p) + y * burst * 0.5;
      o.el.style.transform = `translate(${o.px}px,${o.py}px) scale(${over === o ? o.k * 1.2 : o.k})`;
      o.el.style.opacity = String(mix((0.5 + z * 0.5) * 0.8 + 0.2, 1, p) * fade);
      o.el.style.zIndex = String(100 + Math.round(z * 50));
    });

    const w = clamp(q / 0.5);
    ring.style.transform = `translate(${cx}px,${cy}px) scale(${0.3 + w * 1.5})`;
    ring.style.opacity = String(w > 0 && w < 1 ? Math.sin(Math.PI * w) * 0.8 : 0);
    tip.style.opacity = over ? "1" : "0";
    if (over) tip.style.transform = `translate(${over.px}px,${over.py - 34 * over.k - 32}px) translateX(-50%)`;
    bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - vh)})`;
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  for (const o of tiles) {
    o.el.addEventListener(
      "pointerenter",
      () => {
        if (hold) return;
        over = o;
        tip.textContent = o.el.dataset.name ?? "";
      },
      { signal },
    );
    o.el.addEventListener("pointerleave", () => over === o && (over = null), { signal });
  }
  for (const el of [layer, heroSpot, aboutSpot]) {
    el.addEventListener(
      "pointerdown",
      (e) => {
        hold = { x: e.clientX, y: e.clientY };
        if (e.pointerType === "mouse") e.preventDefault();
      },
      { signal },
    );
  }
  addEventListener(
    "pointermove",
    (e) => {
      if (!hold) return;
      over = null;
      speed = (e.clientX - hold.x) * 0.006;
      turn += speed;
      tilt = clamp(tilt + (e.clientY - hold.y) * 0.004, -1, 1);
      hold = { x: e.clientX, y: e.clientY };
    },
    { signal },
  );
  for (const name of ["pointerup", "pointercancel"]) {
    addEventListener(
      name,
      () => {
        hold = null;
        speed = clamp(speed, -0.06, 0.06);
      },
      { signal },
    );
  }

  return () => {
    cancelAnimationFrame(raf);
    resize.disconnect();
    document.body.classList.remove("fly");
  };
}

function startNav() {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("header nav a"));
  const seen = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        links.find((l) => l.hash === `#${e.target.id}`)?.classList.toggle("on", e.isIntersecting);
    },
    { rootMargin: "-45% 0px -54% 0px" },
  );
  document.querySelectorAll("main section").forEach((s) => seen.observe(s));
  return () => seen.disconnect();
}

function startCounters(signal: AbortSignal) {
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      seen.unobserve(el);
      const end = Number(el.dataset.n);
      const start = performance.now();
      const step = (now: number) => {
        const u = signal.aborted ? 1 : clamp((now - start) / 1100);
        el.textContent = Math.round(end * (1 - (1 - u) ** 3)).toLocaleString("en");
        if (u < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  });
  document.querySelectorAll("[data-n]").forEach((el) => seen.observe(el));
  return () => seen.disconnect();
}
