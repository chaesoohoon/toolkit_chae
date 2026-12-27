export { contrast, luminance, toHex } from './files.js';

// 사진을 작게 줄이고 비슷한 색끼리 모아 대표색을 고른다(k-평균). 시작점을 정해 두어서 같은 사진은 늘 같은 색이 나온다.
export function readPhotoColors(canvas, count = 6) {
  const small = document.createElement('canvas');
  const s = 90 / Math.max(canvas.width, canvas.height);
  small.width = Math.max(1, Math.round(canvas.width * s)); small.height = Math.max(1, Math.round(canvas.height * s));
  const ctx = small.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(canvas, 0, 0, small.width, small.height);
  const { data } = ctx.getImageData(0, 0, small.width, small.height);
  const points = [];
  for (let i = 0; i < data.length; i += 4) if (data[i + 3] > 200) points.push([data[i], data[i + 1], data[i + 2]]);
  if (!points.length) return [];
  const far = (a, b) => (a[0] - b[0]) ** 2 * 0.6 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2 * 0.5;
  const centers = [points[Math.floor(points.length / 2)]];
  while (centers.length < count) centers.push(points.reduce((best, p) => { const d = Math.min(...centers.map((c) => far(p, c))); return d > best.d ? { d, p } : best; }, { d: -1, p: points[0] }).p);
  let groups = [];
  for (let round = 0; round < 12; round += 1) {
    groups = centers.map(() => ({ sum: [0, 0, 0], n: 0 }));
    points.forEach((p) => { let near = 0; centers.forEach((c, i) => { if (far(p, c) < far(p, centers[near])) near = i; }); groups[near].n += 1; for (let c = 0; c < 3; c += 1) groups[near].sum[c] += p[c]; });
    groups.forEach((g, i) => { if (g.n) centers[i] = g.sum.map((v) => v / g.n); });
  }
  return centers.map((rgb, i) => ({ rgb, share: Math.max(1, Math.round((groups[i].n / points.length) * 100)), n: groups[i].n })).filter((c) => c.n).sort((a, b) => b.n - a.n);
}
