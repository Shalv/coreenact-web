// Temp geometry harness: replays AnimatedSphere's badge math for N=20 to confirm
// the keep-out ring still prevents logo occlusion and to measure badge overlap
// as density rises. Deleted after use.
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const ORBIT = 1.04;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const rot = (t) => ({ drift: t * 0.5, cosY: Math.cos(t * 0.3), sinY: Math.sin(t * 0.3), cosX: Math.cos(t * 0.2), sinX: Math.sin(t * 0.2) });
const spherePoint = (theta, phi, r) => {
  const st = Math.sin(theta);
  const x = st * Math.cos(phi + r.drift), y = st * Math.sin(phi + r.drift), z = Math.cos(theta);
  const nX = x * r.cosY - z * r.sinY, nZ = x * r.sinY + z * r.cosY;
  const nY = y * r.cosX - nZ * r.sinX;
  return { x: nX, y: nY, z: y * r.sinX + nZ * r.cosX };
};

for (const N of [17, 20]) {
  const layout = Array.from({ length: N }, (_, i) => ({
    theta: Math.acos(clamp01(1 - (2 * (i + 0.5)) / N)),
    phi: GOLDEN_ANGLE * i,
  }));
  for (const span of [760, 520, 420]) {
    const badgeSize = Math.round(Math.min(50, Math.max(24, span * 0.066)));
    const coreSize = Math.round(Math.min(172, Math.max(76, span * 0.24)));
    const orbitRadius = span * 0.525 * ORBIT;
    const keepOut = coreSize * 0.5 + badgeSize * 0.75;
    const plateR = coreSize / 2;
    let both = 0, any = 0, logoOverlaps = 0, frames = 301;
    for (let f = 0; f < frames; f++) {
      const r = rot(f / 30);
      const pts = layout.map(({ theta, phi }) => {
        const p = spherePoint(theta, phi, r);
        let dx = p.x * orbitRadius, dy = p.y * orbitRadius;
        const scale = 0.66 + 0.4 * ((p.z + 1) / 2);
        let opacity = clamp01((p.z + 0.22) / 0.72) * 0.98;
        const d = Math.hypot(dx, dy);
        if (d < keepOut) { const k = keepOut / (d || 1); dx *= k; dy *= k; opacity *= 0.55; }
        return { dx, dy, r: (badgeSize * scale) / 2, opacity };
      });
      for (let i = 0; i < N; i++) {
        if (Math.hypot(pts[i].dx, pts[i].dy) < plateR + pts[i].r) logoOverlaps++;
        for (let j = i + 1; j < N; j++) {
          const gap = Math.hypot(pts[i].dx - pts[j].dx, pts[i].dy - pts[j].dy) - pts[i].r - pts[j].r;
          if (gap < 0) { any++; if (pts[i].opacity > 0.45 && pts[j].opacity > 0.45) both++; }
        }
      }
    }
    console.log(
      `N=${String(N).padStart(2)} span=${span} badge=${badgeSize} keepOut=${keepOut} | ` +
      `logoOverlaps=${logoOverlaps} collisions=${any} bothVisible=${both} (${(both / frames).toFixed(2)}/frame)`
    );
  }
}
