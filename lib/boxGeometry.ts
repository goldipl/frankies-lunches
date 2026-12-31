import * as THREE from "three";

/** Outer footprint of the box: a rounded rectangle, in world units. */
export const HALF_W = 2.1;
export const HALF_D = 1.6;
const CORNER = 0.85;

/** Profile point: x = inset from the outer footprint, y = height. */
type Profile = THREE.Vector2[];

function profile(draw: (p: THREE.Path) => void, samples: number): Profile {
  const path = new THREE.Path();
  draw(path);
  return path.getSpacedPoints(samples);
}

/** Outside of the domed lid, from the rim up to the edge of the flat top. */
export const lidProfile = profile((p) => {
  p.moveTo(0.06, -0.05);
  p.quadraticCurveTo(-0.02, -0.05, -0.02, 0.02);
  p.quadraticCurveTo(-0.02, 0.1, 0.07, 0.1);
  p.lineTo(0.12, 0.1);
  p.quadraticCurveTo(0.17, 0.1, 0.19, 0.17);
  p.lineTo(0.33, 0.66);
  p.quadraticCurveTo(0.41, 0.92, 0.68, 0.94);
  p.lineTo(0.84, 0.95);
}, 72);

/** Tray: floor, up the outer wall, over the rim, back down inside. */
export const trayProfile = profile((p) => {
  p.moveTo(0.84, -0.95);
  p.lineTo(0.55, -0.95);
  p.quadraticCurveTo(0.38, -0.95, 0.34, -0.8);
  p.lineTo(0.14, -0.14);
  p.lineTo(0.03, -0.14);
  p.quadraticCurveTo(-0.03, -0.1, 0.03, -0.06);
  p.lineTo(0.16, -0.06);
  p.quadraticCurveTo(0.2, -0.06, 0.21, -0.12);
  p.lineTo(0.4, -0.75);
  p.quadraticCurveTo(0.43, -0.84, 0.55, -0.84);
  p.lineTo(0.84, -0.84);
}, 120);

/** Walks the rounded rectangle's perimeter, returning base points and outward normals. */
function footprint(perSide: number, perCorner: number) {
  const out: { x: number; z: number; nx: number; nz: number }[] = [];
  const sx = HALF_W - CORNER;
  const sz = HALF_D - CORNER;
  const corners = [
    [sx, sz],
    [-sx, sz],
    [-sx, -sz],
    [sx, -sz],
  ];
  corners.forEach(([cx, cz], i) => {
    for (let k = 0; k < perCorner; k++) {
      const a = (i + k / perCorner) * (Math.PI / 2);
      out.push({ x: cx, z: cz, nx: Math.cos(a), nz: Math.sin(a) });
    }
    const [ex, ez] = corners[(i + 1) % 4];
    const a = (i + 1) * (Math.PI / 2);
    for (let k = 0; k < perSide; k++) {
      const t = k / perSide;
      out.push({
        x: cx + (ex - cx) * t,
        z: cz + (ez - cz) * t,
        nx: Math.cos(a),
        nz: Math.sin(a),
      });
    }
  });
  return out;
}

/** Sweeps a profile around the footprint. `flutes` presses vertical ribs into the outer wall. */
export function sweep(points: Profile, { flutes = 0, capStart = false, capEnd = false } = {}) {
  const ring = footprint(64, 48);
  const n = ring.length;
  const positions: number[] = [];
  const indices: number[] = [];

  points.forEach((pt, row) => {
    const onOuterWall = flutes > 0 && row < points.length / 2 && pt.y > -0.9 && pt.y < -0.16;
    const fade = onOuterWall ? Math.sin(((pt.y + 0.9) / 0.74) * Math.PI) ** 0.5 : 0;
    ring.forEach((r, i) => {
      const rib = fade * 0.022 * Math.cos((i / n) * Math.PI * 2 * flutes);
      const d = CORNER - pt.x + rib;
      positions.push(r.x + r.nx * d, pt.y, r.z + r.nz * d);
    });
  });

  for (let row = 0; row < points.length - 1; row++) {
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const a = row * n + i;
      const b = row * n + j;
      indices.push(a, a + n, b, b, a + n, b + n);
    }
  }

  const cap = (row: number, flip: boolean) => {
    const centre = positions.length / 3;
    positions.push(0, points[row].y, 0);
    for (let i = 0; i < n; i++) {
      const a = row * n + i;
      const b = row * n + ((i + 1) % n);
      indices.push(...(flip ? [centre, a, b] : [centre, b, a]));
    }
  };
  if (capStart) cap(0, true);
  if (capEnd) cap(points.length - 1, false);

  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

function offsetProfile(points: Profile, by: number): Profile {
  return points.map((p, i) => {
    const a = points[Math.max(0, i - 1)];
    const b = points[Math.min(points.length - 1, i + 1)];
    const t = new THREE.Vector2().subVectors(b, a).normalize();
    return new THREE.Vector2(p.x - t.y * by, p.y + t.x * by);
  });
}

/** Builds a strip from a polyline, extruded sideways by ±halfWidth. */
function strip(
  line: THREE.Vector2[],
  halfWidth: number,
  place: (along: THREE.Vector2, side: number) => [number, number, number],
) {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const lengths = [0];
  for (let i = 1; i < line.length; i++) {
    lengths.push(lengths[i - 1] + line[i].distanceTo(line[i - 1]));
  }
  const total = lengths[lengths.length - 1];
  line.forEach((p, i) => {
    positions.push(...place(p, halfWidth), ...place(p, -halfWidth));
    uvs.push(lengths[i] / total, 0, lengths[i] / total, 1);
    if (i < line.length - 1) {
      const a = i * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return { geometry: g, length: total };
}

export const SLEEVE_HALF = 0.73;

/** Paper sleeve that follows the lid from its left edge, over the top, to the right edge. */
export function sleeve() {
  const side = offsetProfile(lidProfile, 0.022).filter((_, i) => i > 22);
  const left = side.map((p) => new THREE.Vector2(-(HALF_W - p.x), p.y));
  const right = side.map((p) => new THREE.Vector2(HALF_W - p.x, p.y)).reverse();
  return strip([...left, ...right], SLEEVE_HALF, (p, z) => [p.x, p.y, z]);
}
