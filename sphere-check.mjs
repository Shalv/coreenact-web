// Temporary numeric harness: replicates AnimatedSphere's pure math to verify
// badge visibility, depth scaling and the central-logo keep-out. Deleted after use.
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const N = 12;
const ORBIT = 1.04;

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const rotationAt = (t) => ({
  drift: t * 0.5,
  cosY: Math.cos(t * 0.3),
  sinY: Math.sin(t * 0.3),
  cosX: Math.cos(t * 0.2),
  sinX: Math.sin(t * 0.2),
});
const spherePoint = (theta, phi, rot) => {
  const st = Math.sin(theta);
  const x = st * Math.cos(phi + rot.drift);
  const y = st * Math.sin(phi + rot.drift);
  const z = Math.cos(theta);
  const newX = x * rot.cosY - z * rot.sinY;
  const newZ = x * rot.sinY + z * rot.cosY;
  const newY = y * rot.cosX - newZ * rot.sinX;
  const finalZ = y * rot.sinX + newZ * rot.cosX;
  return { x: newX, y: newY, z: finalZ };
};
const nodes = Array.from({ length: N }, (_, i) => ({
  id: i,
  theta: Math.acos(clamp01(1 - (2 * (i + 0.5)) / N)),
  phi: GOLDEN * i,
}));

// Mirrors resize(): span 760 (lg), 520 (sm), 420 (mobile)
for (const span of [760, 520, 420]) {
  const badge = Math.round(Math.min(50, Math.max(24, span * 0.066)));
  const core = Math.round(Math.min(172, Math.max(76, span * 0.24)));
  const radius = span * 0.525;
  const keepOut = core * 0.5 + badge * 0.75;
  const orbitRadius = radius * ORBIT;

  let samples = 0, visibleSum = 0, maxVisible = 0, minVisible = 99;
  let overlapViolations = 0, badgeOverlapPairs = 0, scaleMin = 9, scaleMax = 0;

  // one full-ish rotation window
  for (let f = 0; f <= 900; f += 3) {
    const t = f * 0.02;
    const rot = rotationAt(t);
    const placed = [];
    let visible = 0;
    for (const n of nodes) {
      const p = spherePoint(n.theta, n.phi, rot);
      let dx = p.x * orbitRadius, dy = p.y * orbitRadius;
      const depth = (p.z + 1) / 2;
      const scale = 0.66 + 0.4 * depth;
      let op = clamp01((p.z + 0.22) / 0.72) * 0.98;
      const d = Math.hypot(dx, dy);
      if (d < keepOut) { const k = keepOut / (d || 1); dx *= k; dy *= k; op *= 0.55; }
      scaleMin = Math.min(scaleMin, scale); scaleMax = Math.max(scaleMax, scale);
      if (op > 0.02) {
        visible++;
        // does the badge disc cover the plate centre region?
        if (Math.hypot(dx, dy) < core / 2 + badge * scale * 0.5 - 1) overlapViolations++;
        placed.push({ dx, dy, r: badge * scale * 0.5 });
      }
    }
    for (let i = 0; i < placed.length; i++)
      for (let j = i + 1; j < placed.length; j++) {
        const a = placed[i], b = placed[j];
        if (Math.hypot(a.dx - b.dx, a.dy - b.dy) < (a.r + b.r) * 0.75) badgeOverlapPairs++;
      }
    visibleSum += visible; maxVisible = Math.max(maxVisible, visible); minVisible = Math.min(minVisible, visible); samples++;
  }
  console.log(
    `span=${span} badge=${badge}px core=${core}px keepOut=${keepOut.toFixed(0)}px orbit=${orbitRadius.toFixed(0)}px | ` +
    `visible/frame avg=${(visibleSum / samples).toFixed(1)} min=${minVisible} max=${maxVisible} | ` +
    `scale ${scaleMin.toFixed(2)}..${scaleMax.toFixed(2)} | logo-overlaps=${overlapViolations} | badge-collisions=${badgeOverlapPairs}`
  );
}
