// Homepage hero: a golf hole drawn from points, like a course scan.
// The course is drawn once. The shot plays once, finishes pin high (level with
// the flag) and then nothing keeps running.

type Ellipse = [x: number, z: number, rx: number, rz: number];

const COLORS = { rough: '#5f8d75', fairway: '#c3d6c6', green: '#e6c47c', sand: '#fffaf0', tree: '#78a88b' };
const CAMERA_HEIGHT = 15;
const PIN = { x: 8, z: 92 };
const GREEN: Ellipse = [6, 92, 19, 13];
// Each bunker stands for a leak; the first three carry the labels.
const BUNKERS: Ellipse[] = [
  [-22, 82, 7, 5],
  [33, 84, 7, 5.5],
  [15, 60, 7.5, 4.2],
  [-33, 62, 6, 3.6],
  [22, 108, 9, 3],
];
const SHOT = { from: { x: 15, z: 28 }, to: { x: 1, z: PIN.z }, apex: 15.5 };
const FLIGHT_MS = 2600;

const inside = ([cx, cz, rx, rz]: Ellipse, x: number, z: number) => ((x - cx) / rx) ** 2 + ((z - cz) / rz) ** 2;
const fairwayCenter = (z: number) => -9 + 13 * Math.sin((z - 30) / 30);
const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
// Repeatable pseudo-random numbers, so the course is the same on every visit.
const random = (seed: number) => {
  const s = Math.sin(seed * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

function heightAt(x: number, z: number) {
  const off = Math.abs(x - fairwayCenter(z));
  let h = 1.5 * Math.sin(x * 0.11 + z * 0.05) + 1.2 * Math.sin(z * 0.13 - x * 0.06);
  h = h * (0.25 + smooth(9, 30, off)) + smooth(20, 70, off) * 3.5;
  const g = inside(GREEN, x, z);
  const raise = 1 - smooth(0.8, 2.4, g);
  h = h * (1 - raise) + raise * (2.4 + 0.5 * Math.sin(x * 0.22) + (z - GREEN[1]) * 0.07);
  for (const b of BUNKERS) {
    const d = inside(b, x, z);
    if (d < 1.9) h += d < 1 ? -1.7 * (1 - d) : 0.9 * (1 - Math.abs(d - 1.4) / 0.5);
  }
  return h;
}

function zoneAt(x: number, z: number): keyof typeof COLORS {
  if (BUNKERS.some((b) => inside(b, x, z) < 1)) return 'sand';
  if (inside(GREEN, x, z) < 1) return 'green';
  if (z < 78 && Math.abs(x - fairwayCenter(z)) < 11 + 2 * Math.sin(z * 0.12)) return 'fairway';
  return 'rough';
}

export function drawHole(host: HTMLElement) {
  const canvas = host.querySelector('canvas')!;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const labels = Array.from(host.querySelectorAll<HTMLElement>('[data-bunker]'));
  const course = document.createElement('canvas');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0, height = 0, dpr = 1, progress = still ? 1 : 0;

  const project = (x: number, y: number, z: number) => {
    const focal = Math.max(width, 760) * 0.8;
    const depth = z + 12;
    const center = width > 900 ? width * 0.6 : width * 0.47;
    return { x: center + (focal * (x - 4)) / depth, y: height * 0.2 + (focal * (CAMERA_HEIGHT - y)) / depth, scale: focal / depth };
  };

  const drawTree = (c: CanvasRenderingContext2D, x: number, z: number, size: number, seed: number) => {
    const p = project(x, heightAt(x, z), z);
    const r = size * p.scale;
    if (p.x < -r * 2 || p.x > width + r * 2) return;
    const crown = p.y - r * 1.5;
    c.globalAlpha = 1;
    c.fillStyle = '#14281f';
    c.beginPath();
    c.ellipse(p.x, crown, r * 0.82, r * 1.12, 0, 0, Math.PI * 2);
    c.fill();
    c.fillRect(p.x - r * 0.07, crown, r * 0.14, r * 1.5);
    c.fillStyle = COLORS.tree;
    const dots = Math.min(320, Math.round(r * r * 0.45) + 20);
    for (let i = 0; i < dots; i++) {
      const a = random(seed + i) * Math.PI * 2;
      const d = Math.sqrt(random(seed + i + 0.37));
      const dx = Math.cos(a) * d, dy = Math.sin(a) * d;
      // Light comes from the upper left.
      c.globalAlpha = Math.min(1, Math.max(0.12, 0.5 - dx * 0.38 - dy * 0.34));
      const s = 1.1 + Math.min(1.1, r * 0.018);
      c.fillRect(p.x + dx * r * 0.82, crown + dy * r * 1.12, s, s);
    }
  };

  const drawCourse = () => {
    course.width = canvas.width;
    course.height = canvas.height;
    const c = course.getContext('2d')!;
    c.scale(dpr, dpr);
    const focal = Math.max(width, 760) * 0.8;
    const center = width > 900 ? width * 0.6 : width * 0.47;
    const horizon = height * 0.2;

    const trees: [number, number, number][] = [];
    for (let i = 0; i < 64; i++) trees.push([-190 + i * 6.2 + random(i) * 4, 150 + random(i + 80) * 30, 5 + random(i + 9) * 4.5]);
    for (let i = 0; i < 16; i++) trees.push([-46 - random(i + 300) * 40, 84 + i * 4, 3.6 + random(i + 40) * 2.4]);
    for (let i = 0; i < 14; i++) trees.push([54 + random(i + 500) * 36, 80 + i * 5, 3.8 + random(i + 60) * 2.6]);
    trees.sort((a, b) => b[1] - a[1]);
    let next = 0;

    // Rows run from the horizon toward the viewer so near things cover far ones.
    for (let row = 9, n = 0; horizon + row < height + 60; n++) {
      const depth = (focal * CAMERA_HEIGHT) / row;
      const z = depth - 12;
      while (next < trees.length && trees[next][1] > z) drawTree(c, ...trees[next], next++ * 53);
      const near = Math.min(1, row / (height * 0.8));
      const gap = 3.4 + near * 3.2;
      for (let sx = (n % 2) * gap * 0.5; sx < width; sx += gap) {
        const x = ((sx - center) * depth) / focal + 4;
        const h = heightAt(x, z);
        const zone = zoneAt(x, z);
        const slope = h - heightAt(x - 0.8, z);
        const light = Math.min(1, Math.max(0, 0.6 + slope * 1.5));
        const mown = zone === 'fairway' && Math.floor((x + z * 0.35) / 4.5) % 2 ? 0.68 : 1;
        const base = zone === 'rough' ? 0.75 : 1;
        c.globalAlpha = Math.min(1, (0.3 + 0.7 * light) * mown * base * smooth(0, 60, row + 14));
        c.fillStyle = COLORS[zone];
        const size = (zone === 'rough' ? 1.1 : zone === 'fairway' ? 1.5 : 1.9) + near * 1.1;
        c.fillRect(sx, horizon + (focal * (CAMERA_HEIGHT - h)) / depth, size, size);
      }
      row += 2.4 + near * 3.6;
    }

    // Flagstick
    const base = project(PIN.x, heightAt(PIN.x, PIN.z), PIN.z);
    const top = base.y - 10.5 * base.scale;
    c.globalAlpha = 1;
    c.strokeStyle = '#f4f1e8';
    c.lineWidth = 2;
    c.beginPath(); c.moveTo(base.x, base.y); c.lineTo(base.x, top); c.stroke();
    c.fillStyle = '#c9a86a';
    c.beginPath();
    c.moveTo(base.x + 1, top);
    c.quadraticCurveTo(base.x + 2.4 * base.scale, top + 0.2 * base.scale, base.x + 4.8 * base.scale, top + 1.3 * base.scale);
    c.quadraticCurveTo(base.x + 2.4 * base.scale, top + 2 * base.scale, base.x + 1, top + 2.9 * base.scale);
    c.fill();
    c.fillStyle = '#0d1a14';
    c.beginPath(); c.ellipse(base.x, base.y, 0.9 * base.scale, 0.3 * base.scale, 0, 0, Math.PI * 2); c.fill();
  };

  const shotPoint = (t: number) => {
    const { from, to, apex } = SHOT;
    const x = from.x + (to.x - from.x) * t, z = from.z + (to.z - from.z) * t;
    const ground = heightAt(from.x, from.z) * (1 - t) + heightAt(to.x, to.z) * t;
    return project(x, ground + 0.4 + apex * 4 * t * (1 - t) * (0.75 + 0.5 * t), z);
  };

  const paint = () => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(course, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (progress <= 0) return;
    const steps = 70;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#ecd3a0';
    for (let i = 0; i < steps * progress; i++) {
      const a = shotPoint(i / steps), b = shotPoint(Math.min(progress, (i + 1) / steps));
      ctx.globalAlpha = 0.15 + 0.85 * (i / steps);
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    const ball = shotPoint(progress);
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(ball.x, ball.y, 4.5, 0, Math.PI * 2); ctx.fill();
  };

  const layout = () => {
    const box = host.getBoundingClientRect();
    if (!box.width || (box.width === width && box.height === height)) return;
    width = box.width;
    height = box.height;
    dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    drawCourse();
    paint();
    // Labels sit under their bunker, kept inside the screen edges on phones.
    labels.forEach((el) => {
      el.hidden = false;
      const [x, z] = BUNKERS[Number(el.dataset.bunker)];
      const p = project(x, heightAt(x, z), z);
      const half = el.offsetWidth / 2 + 12;
      const left = Math.min(width - half, Math.max(half, p.x));
      el.style.left = `${left}px`;
      el.style.setProperty('--tip', `${Math.max(16 - half + 12, Math.min(half - 28, p.x - left))}px`);
      el.style.top = `${p.y}px`;
    });
  };

  layout();
  new ResizeObserver(layout).observe(host);
  if (still) return;
  let start = 0;
  const tick = (now: number) => {
    start ||= now;
    const t = Math.min(1, (now - start) / FLIGHT_MS);
    progress = 1 - (1 - t) ** 1.7;
    paint();
    if (t < 1) requestAnimationFrame(tick);
  };
  setTimeout(() => requestAnimationFrame(tick), 500);
}
