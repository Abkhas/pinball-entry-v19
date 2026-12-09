// Particles: gold sparks, starlight motes and steam puffs. Cosmetic only —
// they never affect physics or scoring.
export function burst(parts, x, y, n, color) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 120 + Math.random() * 320;
    parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 80, life: 0.5 + Math.random() * 0.5, max: 1, color: color || '#ffd97a', size: 2 + Math.random() * 3 });
  }
}

export function starMote(parts, x, y) {
  parts.push({ x, y, vx: (Math.random() - 0.5) * 40, vy: -30 - Math.random() * 40, life: 1.2, max: 1.2, color: '#fff6c9', size: 2 });
}

export function stepParticles(parts, dt) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.life -= dt;
    if (p.life <= 0) {
      parts.splice(i, 1);
      continue;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 120 * dt;
  }
  if (parts.length > 300) parts.splice(0, parts.length - 300);
}
