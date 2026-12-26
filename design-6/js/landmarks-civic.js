import * as THREE from 'three';

/* ============================================================================
   landmarks-civic.js
   Photo-faithful, museum-grade, 100% GROUNDED Zone 2 (structural stage at z=-96)
   and Zone 4 (finished landmark at z=-182) builders for:
     - 'hospital'  : Egyptian Union Hospital (EFCBC) — honest clinical massing
     - 'benisuef'  : Beni Suef University
     - 'stoda'     : STODA — El-Kazar (Sheraton Cairo)
     - 'theview'   : The View Hurghada (Red Sea cliffside resort)

   Zero floating geometry. Every base embeds -0.06..-0.08 into ground/datum,
   every upper element overlaps its supporting slab by 0.02..0.08.
   All shape/curve/extrude/lathe inputs are finite-validated.
   ============================================================================ */

const TAU = Math.PI * 2;

/* ---------- Safety & Geometry Helpers ---------- */

function isFiniteNum(v) {
  return typeof v === 'number' && Number.isFinite(v);
}

function safeNum(v, fallback = 0) {
  return isFiniteNum(v) ? v : fallback;
}

function safeMat(primary, fallback) {
  return primary || fallback || new THREE.MeshStandardMaterial({ color: 0x808892, roughness: 0.72, metalness: 0.1 });
}

function makeMatBundle(ctx) {
  const m = ctx?.mats || {};
  const lm = ctx?.lineMats || {};
  const podiumMat = safeMat(m.podiumMat);
  const trimMat = safeMat(m.trimMat, podiumMat);
  const stoneMat = safeMat(m.stoneMat, podiumMat);
  const concreteMat = safeMat(m.concreteMat, stoneMat);
  const whiteCladMat = safeMat(m.whiteCladMat, concreteMat);
  const charcoalMat = safeMat(m.charcoalMat, podiumMat);
  const steelMat = safeMat(m.steelMat, trimMat);
  const bronzeMat = safeMat(m.bronzeMat, charcoalMat);
  const darkGraniteMat = safeMat(m.darkGraniteMat, charcoalMat);
  const warmGlowMat = safeMat(m.warmGlowMat, m.worklightMat);
  const sandMat = safeMat(m.sandMat, stoneMat);
  const terracottaMat = safeMat(m.terracottaMat, sandMat);
  const rustMat = safeMat(m.rustMat, terracottaMat);
  const timberMat = safeMat(m.timberMat, rustMat);
  const solarMat = safeMat(m.solarMat, charcoalMat);
  const glassMat = safeMat(m.glassMat, steelMat);
  const villaGlassMat = safeMat(m.villaGlassMat, glassMat);
  const waterMat = safeMat(m.waterMat, glassMat);
  const parkMat = safeMat(m.parkMat, stoneMat);
  const foliageMat = safeMat(m.foliageMat, parkMat);
  const worklightMat = safeMat(m.worklightMat, warmGlowMat);
  const bollardLampMat = safeMat(m.bollardLampMat, worklightMat);
  const beaconMat = m.beaconMat || null;
  const accentMat = safeMat(lm.accentMat, trimMat);
  const edgeMat = lm.edgeMat || new THREE.LineBasicMaterial({ color: 0x99aacc, transparent: true, opacity: 0.72 });
  const softEdgeMat = lm.softEdgeMat || edgeMat;

  return {
    podiumMat, trimMat, stoneMat, concreteMat, whiteCladMat, charcoalMat,
    steelMat, bronzeMat, darkGraniteMat, warmGlowMat, sandMat, terracottaMat,
    rustMat, timberMat, solarMat, glassMat, villaGlassMat, waterMat, parkMat,
    foliageMat, worklightMat, bollardLampMat, beaconMat, accentMat, edgeMat, softEdgeMat,
  };
}

function regShadow(obj, registerShadow, cast = true, receive = true) {
  if (!obj) return obj;
  if (obj.isMesh) {
    obj.castShadow = cast;
    obj.receiveShadow = receive;
    if (typeof registerShadow === 'function') {
      registerShadow(obj);
    }
  }
  return obj;
}

function addMesh(parent, geo, mat, x = 0, y = 0, z = 0, registerShadow = null, cast = true, receive = true) {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(safeNum(x), safeNum(y), safeNum(z));
  if (cast || receive) regShadow(mesh, registerShadow, cast, receive);
  parent.add(mesh);
  return mesh;
}

function addBox(parent, w, h, d, mat, x, y, z, registerShadow = null, cast = true, receive = true) {
  return addMesh(
    parent,
    new THREE.BoxGeometry(Math.max(0.01, safeNum(w, 0.1)), Math.max(0.01, safeNum(h, 0.1)), Math.max(0.01, safeNum(d, 0.1))),
    mat, x, y, z, registerShadow, cast, receive
  );
}

/** Places a box whose bottom embeds at baseY - overlap and top reaches baseY + h. */
function addGroundedBox(parent, w, h, d, mat, x, baseY, z, overlap = 0.04, registerShadow = null, cast = true, receive = true) {
  const totalH = Math.max(0.02, safeNum(h, 0.1) + safeNum(overlap, 0));
  const cy = safeNum(baseY) - safeNum(overlap, 0) + totalH / 2;
  return addBox(parent, w, totalH, d, mat, x, cy, z, registerShadow, cast, receive);
}

function addEdgesAndDispose(parent, tempGeo, lineMat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const edgesGeo = new THREE.EdgesGeometry(tempGeo);
  tempGeo.dispose();
  const lines = new THREE.LineSegments(edgesGeo, lineMat);
  lines.position.set(safeNum(x), safeNum(y), safeNum(z));
  if (rx || ry || rz) lines.rotation.set(rx, ry, rz);
  parent.add(lines);
  return lines;
}

function cloneTexWithRepeat(tex, rx = 1, ry = 1, clamp = false) {
  if (!tex || !tex.isTexture) return null;
  const c = tex.clone();
  c.colorSpace = tex.colorSpace;
  c.anisotropy = tex.anisotropy || 4;
  if (clamp) {
    c.wrapS = THREE.ClampToEdgeWrapping;
    c.wrapT = THREE.ClampToEdgeWrapping;
    c.repeat.set(1, 1);
  } else {
    c.wrapS = THREE.RepeatWrapping;
    c.wrapT = THREE.RepeatWrapping;
    c.repeat.set(Math.max(0.05, safeNum(rx, 1)), Math.max(0.05, safeNum(ry, 1)));
  }
  c.needsUpdate = true;
  return c;
}

function makeWireStdMat(opts) {
  const mat = new THREE.MeshStandardMaterial(opts);
  mat.userData = { ...(mat.userData || {}), wireSwitchable: true };
  return mat;
}

function makeLimestoneMat(archMaps, rx = 1, ry = 1, tint = 0xffffff, rough = 0.72, bumpScale = 0.045) {
  const map = cloneTexWithRepeat(archMaps?.limestonePanelMap, rx, ry);
  const bump = map ? cloneTexWithRepeat(archMaps?.limestonePanelBump, rx, ry) : null;
  return makeWireStdMat({
    color: map ? tint : 0xdcd6cb,
    map: map || null,
    bumpMap: bump || null,
    bumpScale: bump ? bumpScale : 0,
    roughness: rough,
    metalness: 0.05,
  });
}

function makeRubbleMat(archMaps, rx = 1, ry = 1, bumpScale = 0.085) {
  const map = cloneTexWithRepeat(archMaps?.rubbleStoneMap, rx, ry);
  const bump = map ? cloneTexWithRepeat(archMaps?.rubbleStoneBump, rx, ry) : null;
  return makeWireStdMat({
    color: map ? 0xffffff : 0xb89e7d,
    map: map || null,
    bumpMap: bump || null,
    bumpScale: bump ? bumpScale : 0,
    roughness: 0.90,
    metalness: 0.03,
  });
}

function createSolidArcGeoLocal(innerR, outerR, height, arcStart, arcLen, segs = 28) {
  const rIn = Math.max(0.05, safeNum(innerR, 1));
  const rOut = Math.max(rIn + 0.05, safeNum(outerR, rIn + 1));
  const h = Math.max(0.02, safeNum(height, 0.2));
  const start = safeNum(arcStart, 0);
  const len = Math.max(0.05, Math.min(TAU - 0.001, safeNum(arcLen, Math.PI)));
  const n = Math.max(6, Math.floor(safeNum(segs, 24)));

  const shape = new THREE.Shape();
  for (let i = 0; i <= n; i++) {
    const a = start + (i / n) * len;
    const sx = Math.sin(a) * rOut;
    const sy = -Math.cos(a) * rOut;
    if (i === 0) shape.moveTo(sx, sy);
    else shape.lineTo(sx, sy);
  }
  for (let i = n; i >= 0; i--) {
    const a = start + (i / n) * len;
    shape.lineTo(Math.sin(a) * rIn, -Math.cos(a) * rIn);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false, curveSegments: 1 });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function useSolidArc(helpers, innerR, outerR, height, arcStart, arcLen, segs = 28) {
  if (typeof helpers?.createSolidArcGeo === 'function') {
    const g = helpers.createSolidArcGeo(
      Math.max(0.05, safeNum(innerR, 1)),
      Math.max(safeNum(innerR, 1) + 0.05, safeNum(outerR, 2)),
      Math.max(0.02, safeNum(height, 0.2)),
      safeNum(arcStart, 0),
      safeNum(arcLen, Math.PI),
      Math.max(6, Math.floor(safeNum(segs, 24)))
    );
    if (g && g.isBufferGeometry) return g;
  }
  return createSolidArcGeoLocal(innerR, outerR, height, arcStart, arcLen, segs);
}

/** Strict finite closed-shape builder from [{x, y}] or [[x, y]] points. */
function buildValidatedShape(rawPts) {
  const pts = [];
  if (Array.isArray(rawPts)) {
    for (let i = 0; i < rawPts.length; i++) {
      const p = rawPts[i];
      if (!p) continue;
      const px = Array.isArray(p) ? p[0] : p.x;
      const py = Array.isArray(p) ? p[1] : p.y;
      if (isFiniteNum(px) && isFiniteNum(py)) {
        const prev = pts[pts.length - 1];
        if (!prev || Math.hypot(px - prev.x, py - prev.y) > 1e-4) {
          pts.push(new THREE.Vector2(px, py));
        }
      }
    }
  }
  if (pts.length < 3) {
    // Safe oval fallback so ExtrudeGeometry never throws
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU;
      pts.push(new THREE.Vector2(Math.cos(a) * 2.5, Math.sin(a) * 1.8));
    }
  }
  const shape = new THREE.Shape();
  shape.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    shape.lineTo(pts[i].x, pts[i].y);
  }
  shape.closePath();
  return shape;
}

/** Smooth closed organic loop via CatmullRomCurve3, guaranteed finite Vector2[]. */
function sampleClosedOrganicLoop(controlPairs, samples = 48, scale = 1.0) {
  const ctrl = [];
  if (Array.isArray(controlPairs)) {
    for (let i = 0; i < controlPairs.length; i++) {
      const pair = controlPairs[i];
      if (!pair || !isFiniteNum(pair[0]) || !isFiniteNum(pair[1])) continue;
      ctrl.push(new THREE.Vector3(pair[0] * scale, pair[1] * scale, 0));
    }
  }
  if (ctrl.length < 4) {
    const out = [];
    for (let i = 0; i < samples; i++) {
      const a = (i / samples) * TAU;
      out.push(new THREE.Vector2(Math.cos(a) * 3.0 * scale, Math.sin(a) * 2.2 * scale));
    }
    return out;
  }
  const curve = new THREE.CatmullRomCurve3(ctrl, true, 'centripetal', 0.5);
  const raw = curve.getPoints(Math.max(16, samples));
  const out = [];
  for (let i = 0; i < raw.length - 1; i++) {
    const v = raw[i];
    if (v && isFiniteNum(v.x) && isFiniteNum(v.y)) {
      const prev = out[out.length - 1];
      if (!prev || Math.hypot(v.x - prev.x, v.y - prev.y) > 1e-4) {
        out.push(new THREE.Vector2(v.x, v.y));
      }
    }
  }
  return out;
}

/** Creates a true solid vertical trapezoid buttress fin extruded along X (thickness). */
function createButtressFinGeo(depthBottom, depthTop, height, thickness) {
  const db = Math.max(0.15, safeNum(depthBottom, 1.0));
  const dt = Math.max(0.08, safeNum(depthTop, 0.25));
  const h = Math.max(0.5, safeNum(height, 10.0));
  const t = Math.max(0.06, safeNum(thickness, 0.35));

  // Shape lies in (x = +Z projection forward from wall, y = height up)
  const shape = buildValidatedShape([
    [0, 0],
    [db, 0],
    [dt, h],
    [0, h],
  ]);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: t, bevelEnabled: false, curveSegments: 1 });
  // Center extrusion along Z, then rotate +Y -> Z forward (-pi/2 around Y maps shape X -> -Z, +pi/2 maps shape X -> +Z)
  geo.translate(0, 0, -t / 2);
  geo.rotateY(-Math.PI / 2);
  return geo;
}

/** Wall slab (width along X, height along Y, depth along Z) with true semicircular arched cutout. */
function createArchedWallGeo(width, height, depth, archW, archH, springY, segs = 14) {
  const w = Math.max(0.8, safeNum(width, 2.8));
  const h = Math.max(1.2, safeNum(height, 2.8));
  const d = Math.max(0.12, safeNum(depth, 0.45));
  const hw = w / 2;
  const aw = Math.min(w - 0.38, Math.max(0.4, safeNum(archW, 1.6)));
  const r = aw / 2;
  const spY = Math.max(0.02, Math.min(h - r - 0.22, safeNum(springY, 1.2)));
  const ah = Math.min(r, Math.max(0.2, safeNum(archH, r)));
  const n = Math.max(8, Math.floor(safeNum(segs, 14)));

  const shape = buildValidatedShape([
    [-hw, 0],
    [hw, 0],
    [hw, h],
    [-hw, h],
  ]);

  const hole = new THREE.Path();
  hole.moveTo(-r, 0.01);
  hole.lineTo(-r, spY);
  for (let i = 1; i < n; i++) {
    const a = Math.PI - (i / n) * Math.PI;
    hole.lineTo(Math.cos(a) * r, spY + Math.sin(a) * ah);
  }
  hole.lineTo(r, spY);
  hole.lineTo(r, 0.01);
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false, curveSegments: 1 });
  geo.translate(0, 0, -d / 2);
  return geo;
}

/** Creates a 3D strut aligned cleanly between two 3D points (guaranteed finite). */
function createStrutMesh(p1, p2, radius, mat, segs = 6) {
  const a = new THREE.Vector3(safeNum(p1[0]), safeNum(p1[1]), safeNum(p1[2]));
  const b = new THREE.Vector3(safeNum(p2[0]), safeNum(p2[1]), safeNum(p2[2]));
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  if (!isFiniteNum(len) || len < 1e-4) return null;
  const geo = new THREE.CylinderGeometry(radius, radius, len, segs);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.addVectors(a, b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

/** True 3D 4-leg tapered steel lattice mast seated on a concrete rooftop plinth. */
function addLatticeMast(parent, {
  x, z, baseY, height = 11.4, baseSpan = 1.6, topSpan = 0.38, levels = 8,
  steelMat, concreteMat, beaconMat, registerShadow,
}) {
  const g = new THREE.Group();
  g.position.set(safeNum(x), safeNum(baseY), safeNum(z));

  // Concrete plinth embedded -0.25 into roof slab
  const plinthH = 0.56;
  addGroundedBox(g, baseSpan + 0.72, plinthH, baseSpan + 0.72, concreteMat, 0, 0, 0, 0.25, registerShadow);
  // Steel base plates at each leg foot
  const legCorners = (span) => {
    const hs = span / 2;
    return [[-hs, -hs], [hs, -hs], [hs, hs], [-hs, hs]];
  };

  const botC = legCorners(baseSpan);
  const topC = legCorners(topSpan);
  const startY = plinthH - 0.04;
  const endY = startY + height;

  for (let i = 0; i < 4; i++) {
    addBox(g, 0.28, 0.08, 0.28, steelMat, botC[i][0], plinthH + 0.02, botC[i][1], registerShadow);
    const leg = createStrutMesh([botC[i][0], startY, botC[i][1]], [topC[i][0], endY, topC[i][1]], 0.052, steelMat, 6);
    if (leg) {
      regShadow(leg, registerShadow, true, false);
      g.add(leg);
    }
  }

  for (let lv = 0; lv <= levels; lv++) {
    const t0 = lv / levels;
    const y0 = startY + t0 * height;
    const s0 = baseSpan + (topSpan - baseSpan) * t0;
    const c0 = legCorners(s0);

    if (lv > 0) {
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        const girt = createStrutMesh([c0[i][0], y0, c0[i][1]], [c0[j][0], y0, c0[j][1]], 0.028, steelMat, 5);
        if (girt) g.add(girt);
      }
    }

    if (lv < levels) {
      const t1 = (lv + 1) / levels;
      const y1 = startY + t1 * height;
      const s1 = baseSpan + (topSpan - baseSpan) * t1;
      const c1 = legCorners(s1);
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        const d1 = createStrutMesh([c0[i][0], y0, c0[i][1]], [c1[j][0], y1, c1[j][1]], 0.022, steelMat, 4);
        const d2 = createStrutMesh([c0[j][0], y0, c0[j][1]], [c1[i][0], y1, c1[i][1]], 0.022, steelMat, 4);
        if (d1) g.add(d1);
        if (d2) g.add(d2);
      }
    }
  }

  // Top collar platform + lightning finial + subtle aviation beacon
  addBox(g, topSpan + 0.34, 0.12, topSpan + 0.34, steelMat, 0, endY + 0.04, 0, registerShadow);
  addMesh(g, new THREE.CylinderGeometry(0.02, 0.04, 1.35, 6), steelMat, 0, endY + 0.72, 0, registerShadow, false, false);
  const bMat = beaconMat || new THREE.MeshBasicMaterial({ color: 0xff524a, fog: false });
  addMesh(g, new THREE.SphereGeometry(0.11, 8, 8), bMat, 0, endY + 1.42, 0, null, false, false);

  parent.add(g);
  return g;
}

/** Instanced crisp vertical-picket or horizontal-bar guardrail between (x1,z1) and (x2,z2). */
function addGuardrail(parent, x1, z1, x2, z2, yBase, height, mat, mode = 'vertical', registerShadow = null) {
  const dx = safeNum(x2) - safeNum(x1);
  const dz = safeNum(z2) - safeNum(z1);
  const len = Math.hypot(dx, dz);
  if (len < 0.25) return null;
  const g = new THREE.Group();
  g.position.set((x1 + x2) / 2, safeNum(yBase), (z1 + z2) / 2);
  g.rotation.y = Math.atan2(-dz, dx);

  const railH = Math.max(0.45, safeNum(height, 0.9));
  // Bottom shoe anchored -0.04 into slab
  addBox(g, len, 0.05, 0.05, mat, 0, 0.005, 0, registerShadow, false, true);
  // Top handrail
  addBox(g, len + 0.02, 0.055, 0.065, mat, 0, railH, 0, registerShadow, true, false);

  const postCount = Math.max(2, Math.floor(len / 1.4) + 1);
  for (let i = 0; i < postCount; i++) {
    const px = -len / 2 + (i / (postCount - 1)) * len;
    addBox(g, 0.045, railH + 0.04, 0.045, mat, px, railH / 2 - 0.01, 0, registerShadow, false, false);
  }

  if (mode === 'horizontal') {
    [0.24, 0.44, 0.64, 0.80].forEach((frac) => {
      if (frac * railH < railH - 0.08) {
        addBox(g, len, 0.028, 0.028, mat, 0, railH * frac, 0, null, false, false);
      }
    });
  } else {
    const pickets = Math.max(3, Math.floor(len / 0.28));
    const pGeo = new THREE.BoxGeometry(0.022, railH - 0.02, 0.022);
    const inst = new THREE.InstancedMesh(pGeo, mat, pickets);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < pickets; i++) {
      const px = -len / 2 + 0.14 + (i / Math.max(1, pickets - 1)) * (len - 0.28);
      dummy.position.set(px, railH / 2, 0);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }
    inst.instanceMatrix.needsUpdate = true;
    g.add(inst);
  }

  parent.add(g);
  return g;
}

function addBench(parent, x, z, rotY, yBase, stoneMat, timberMat, registerShadow) {
  const g = new THREE.Group();
  g.position.set(safeNum(x), safeNum(yBase), safeNum(z));
  g.rotation.y = safeNum(rotY);
  // Twin stone legs embedded -0.04
  [-0.68, 0.68].forEach((lx) => {
    addGroundedBox(g, 0.18, 0.40, 0.46, stoneMat, lx, 0, 0, 0.04, registerShadow);
  });
  // Slatted timber seat
  [-0.16, 0, 0.16].forEach((sz) => {
    addBox(g, 1.72, 0.055, 0.11, timberMat, 0, 0.425, sz, registerShadow);
  });
  parent.add(g);
  return g;
}

function addBollard(parent, x, z, yBase, darkMat, lampMat, registerShadow) {
  const g = new THREE.Group();
  g.position.set(safeNum(x), safeNum(yBase), safeNum(z));
  addMesh(g, new THREE.CylinderGeometry(0.085, 0.105, 0.56, 10), darkMat, 0, 0.25, 0, registerShadow, true, true);
  addMesh(g, new THREE.CylinderGeometry(0.072, 0.072, 0.10, 10), lampMat, 0, 0.56, 0, null, false, false);
  addMesh(g, new THREE.CylinderGeometry(0.095, 0.095, 0.06, 10), darkMat, 0, 0.64, 0, registerShadow, true, false);
  parent.add(g);
  return g;
}

function addLampPost(parent, x, z, yBase, height, darkMat, lampMat, registerShadow) {
  const g = new THREE.Group();
  g.position.set(safeNum(x), safeNum(yBase), safeNum(z));
  addMesh(g, new THREE.CylinderGeometry(0.11, 0.15, 0.28, 10), darkMat, 0, 0.10, 0, registerShadow);
  addMesh(g, new THREE.CylinderGeometry(0.036, 0.055, height, 8), darkMat, 0, height / 2 + 0.16, 0, registerShadow, true, false);
  addMesh(g, new THREE.CylinderGeometry(0.24, 0.09, 0.12, 12), darkMat, 0, height + 0.22, 0, registerShadow, true, false);
  addMesh(g, new THREE.CylinderGeometry(0.14, 0.14, 0.05, 10), lampMat, 0, height + 0.14, 0, null, false, false);
  parent.add(g);
  return g;
}

function addItalianCypress(parent, x, z, scale = 1, yBase = 0, trunkMat, cypressMat, registerShadow) {
  const s = Math.max(0.4, safeNum(scale, 1));
  const g = new THREE.Group();
  g.position.set(safeNum(x), safeNum(yBase), safeNum(z));
  // Trunk embedded -0.05
  addMesh(g, new THREE.CylinderGeometry(0.055 * s, 0.085 * s, 0.68 * s, 6), trunkMat, 0, 0.29 * s, 0, registerShadow);
  // Layered tapered flame silhouette
  const tiers = [
    { rBot: 0.34, rTop: 0.30, h: 1.10, y: 0.96 },
    { rBot: 0.32, rTop: 0.24, h: 1.15, y: 1.72 },
    { rBot: 0.25, rTop: 0.16, h: 1.05, y: 2.50 },
    { rBot: 0.16, rTop: 0.03, h: 0.95, y: 3.22 },
  ];
  tiers.forEach((t) => {
    addMesh(g, new THREE.CylinderGeometry(t.rTop * s, t.rBot * s, t.h * s, 8), cypressMat, 0, t.y * s, 0, registerShadow, true, true);
  });
  parent.add(g);
  return g;
}

function addBushCluster(parent, x, z, scale, yBase, bushMat, registerShadow) {
  const s = Math.max(0.3, safeNum(scale, 1));
  const g = new THREE.Group();
  g.position.set(safeNum(x), safeNum(yBase), safeNum(z));
  [[0, 0.22, 0, 0.42], [0.28, 0.16, 0.12, 0.30], [-0.26, 0.17, -0.10, 0.32]].forEach(([bx, by, bz, r]) => {
    const m = addMesh(g, new THREE.DodecahedronGeometry(r * s, 0), bushMat, bx * s, by * s - 0.03, bz * s, registerShadow, true, true);
    m.scale.y = 0.72;
  });
  parent.add(g);
  return g;
}

function addResortUmbrella(parent, x, z, yBase, canopyMat, poleMat, baseMat, open = true, scale = 1, registerShadow = null) {
  const s = Math.max(0.5, safeNum(scale, 1));
  const g = new THREE.Group();
  g.position.set(safeNum(x), safeNum(yBase), safeNum(z));
  // Weighted sandstone/concrete base embedded -0.02
  addGroundedBox(g, 0.48 * s, 0.09 * s, 0.48 * s, baseMat, 0, 0, 0, 0.02, registerShadow);
  // Pole rising solidly from base
  addMesh(g, new THREE.CylinderGeometry(0.032 * s, 0.038 * s, 2.08 * s, 7), poleMat, 0, 1.04 * s, 0, registerShadow);
  if (open) {
    // Faceted octagonal resort canopy
    addMesh(g, new THREE.ConeGeometry(1.18 * s, 0.44 * s, 8), canopyMat, 0, 2.04 * s, 0, registerShadow, true, true);
    // Cap finial
    addMesh(g, new THREE.SphereGeometry(0.055 * s, 6, 6), poleMat, 0, 2.28 * s, 0, null, false, false);
  } else {
    // Closed upright furled umbrella matching Hurghada photo
    addMesh(g, new THREE.CylinderGeometry(0.08 * s, 0.20 * s, 1.28 * s, 8), canopyMat, 0, 1.48 * s, 0, registerShadow, true, true);
  }
  parent.add(g);
  return g;
}

function addPoolLounger(parent, x, z, rotY, yBase, frameMat, padMat, registerShadow) {
  const g = new THREE.Group();
  g.position.set(safeNum(x), safeNum(yBase), safeNum(z));
  g.rotation.y = safeNum(rotY);
  // Grounded legs embedded -0.01
  [[-0.28, -0.68], [0.28, -0.68], [-0.28, 0.68], [0.28, 0.68]].forEach(([lx, lz]) => {
    addGroundedBox(g, 0.06, 0.24, 0.08, frameMat, lx, 0, lz, 0.015, registerShadow);
  });
  // White frame deck
  addBox(g, 0.66, 0.07, 1.72, frameMat, 0, 0.26, 0, registerShadow);
  // Royal-blue mattress pad
  addBox(g, 0.58, 0.055, 1.12, padMat, 0, 0.315, 0.26, registerShadow);
  // Inclined backrest + pad
  const back = new THREE.Group();
  back.position.set(0, 0.29, -0.28);
  back.rotation.x = 0.56;
  addBox(back, 0.64, 0.065, 0.62, frameMat, 0, 0.01, -0.28, registerShadow);
  addBox(back, 0.56, 0.05, 0.56, padMat, 0, 0.06, -0.28, registerShadow);
  g.add(back);
  parent.add(g);
  return g;
}

function safeAddPalm(helpers, parent, x, z, scale, yBase) {
  if (typeof helpers?.addPalmTree === 'function') {
    helpers.addPalmTree(parent, safeNum(x), safeNum(z), safeNum(scale, 0.9), safeNum(yBase, 0.24));
  }
}

function safeAddTree(helpers, parent, x, z, scale, yBase) {
  if (typeof helpers?.addTree === 'function') {
    helpers.addTree(parent, safeNum(x), safeNum(z), safeNum(scale, 0.9), safeNum(yBase, 0.24));
  }
}

function safeAddFrame(helpers, parent, opts) {
  if (typeof helpers?.addStructuralFrame === 'function') {
    helpers.addStructuralFrame(parent, opts);
  }
}

function safeAddArc(helpers, parent, opts) {
  if (typeof helpers?.addCurvedStructuralArc === 'function') {
    helpers.addCurvedStructuralArc(parent, opts);
  }
}

function buildHelipadTopMat(helpers) {
  if (typeof helpers?.createHelipadTexture === 'function') {
    const tex = helpers.createHelipadTexture();
    if (tex) {
      return new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: tex,
        roughness: 0.72,
        metalness: 0.10,
      });
    }
  }
  return makeWireStdMat({ color: 0x2c3440, roughness: 0.76, metalness: 0.08 });
}

/** Instanced horizontal-louver bank mounted onto a facade face. */
function addLouverBank(parent, { x, y, z, width, height, depth = 0.24, count = 6, orientation = 'Z', mat, registerShadow }) {
  const n = Math.max(2, Math.floor(count));
  const geo = orientation === 'X'
    ? new THREE.BoxGeometry(depth, 0.06, width)
    : new THREE.BoxGeometry(width, 0.06, depth);
  const inst = new THREE.InstancedMesh(geo, mat, n);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < n; i++) {
    const py = y - height / 2 + (i / (n - 1)) * height;
    dummy.position.set(x, py, z);
    dummy.updateMatrix();
    inst.setMatrixAt(i, dummy.matrix);
  }
  inst.instanceMatrix.needsUpdate = true;
  inst.castShadow = true;
  inst.receiveShadow = true;
  if (typeof registerShadow === 'function') registerShadow(inst);
  parent.add(inst);
  return inst;
}

/* ============================================================================
   1. EGYPTIAN UNION HOSPITAL (EFCBC)
   ============================================================================ */

function buildHospitalZone2(wing, ctx) {
  const M = makeMatBundle(ctx);
  const H = ctx?.helpers || {};
  const rs = H.registerShadow;

  // Grounded concrete foundation mat embedded at y = -0.08..0.28
  addGroundedBox(wing, 26.8, 0.28, 15.2, M.podiumMat, 0.1, 0, -96.8, 0.08, rs);
  // Central reflecting canal excavation trench curbs
  addGroundedBox(wing, 0.34, 0.22, 10.6, M.concreteMat, -2.0, 0.26, -96.0, 0.04, rs);
  addGroundedBox(wing, 0.34, 0.22, 10.6, M.concreteMat, 2.0, 0.26, -96.0, 0.04, rs);

  // West clinical frame with forward cantilever + East inpatient frame
  safeAddFrame(H, wing, {
    x: -7.6, z: -98, w: 6.2, d: 6.6, colsX: 3, colsZ: 3, floors: 4, floorH: 2.7,
    coreExtra: 2.0, cantileverZ: 3.0, accentMat: M.accentMat, edgeMat: M.edgeMat,
  });
  safeAddFrame(H, wing, {
    x: 7.8, z: -96, w: 6.0, d: 7.4, colsX: 3, colsZ: 3, floors: 4, floorH: 2.7,
    coreExtra: 1.8, accentMat: M.accentMat, edgeMat: M.edgeMat,
  });

  // Grounded transfer columns + deep concrete transfer girder beneath West cantilever
  [-9.8, -7.6, -5.4].forEach((cx) => {
    addMesh(wing, new THREE.CylinderGeometry(0.24, 0.26, 5.88, 10), M.concreteMat, cx, 3.12, -93.3, rs);
  });
  addBox(wing, 6.2, 0.65, 0.65, M.concreteMat, -7.6, 5.82, -93.3, rs);

  // Porte-cochere formwork piers grounded into foundation mat
  [-2.8, 2.8].forEach((px) => {
    addGroundedBox(wing, 0.65, 4.15, 0.65, M.concreteMat, px, 0.26, -90.4, 0.06, rs);
  });
  addEdgesAndDispose(wing, new THREE.BoxGeometry(6.8, 0.42, 3.6), M.softEdgeMat, 0, 4.46, -91.4);

  // Steel-truss skybridge falsework rigidly spanning West core (-4.6) to East core (4.9)
  const sbLen = 10.6;
  const sbY = 11.4;
  addBox(wing, sbLen, 0.24, 2.8, M.steelMat, 0.15, sbY - 1.0, -96.8, rs);
  addBox(wing, sbLen, 0.24, 2.8, M.steelMat, 0.15, sbY + 1.0, -96.8, rs);
  for (let i = 0; i < 6; i++) {
    const x0 = -sbLen / 2 + 0.15 + i * (sbLen / 6);
    const x1 = x0 + sbLen / 6;
    [-1.25, 1.25].forEach((dz) => {
      const s1 = createStrutMesh([x0, sbY - 0.96, -96.8 + dz], [x1, sbY + 0.96, -96.8 + dz], 0.06, M.steelMat, 6);
      const s2 = createStrutMesh([x0, sbY + 0.96, -96.8 + dz], [x1, sbY - 0.96, -96.8 + dz], 0.06, M.steelMat, 6);
      if (s1) wing.add(s1);
      if (s2) wing.add(s2);
    });
  }
  addEdgesAndDispose(wing, new THREE.BoxGeometry(sbLen + 0.1, 2.24, 2.95), M.edgeMat, 0.15, sbY, -96.8);

  // Helipad structural starter ring on West upper slab
  addEdgesAndDispose(wing, new THREE.CylinderGeometry(2.3, 2.3, 0.45, 20), M.softEdgeMat, -8.4, 11.75, -94.2);
}

function buildHospitalZone4(wing, ctx) {
  const M = makeMatBundle(ctx);
  const H = ctx?.helpers || {};
  const rs = H.registerShadow;
  const AM = ctx?.archMaps || {};

  const travertineMat = makeLimestoneMat(AM, 4.0, 2.6, 0xf2eee8, 0.72, 0.04);
  const cladLightMat = makeLimestoneMat(AM, 2.8, 2.0, 0xf4f6f9, 0.56, 0.025);
  const clinicGlassMat = makeWireStdMat({
    color: 0xa9cbe2,
    emissive: new THREE.Color(0x1f364d),
    emissiveIntensity: 0.22,
    roughness: 0.14,
    metalness: 0.76,
  });
  const canalWaterMat = makeWireStdMat({
    color: 0x1a7899,
    emissive: new THREE.Color(0x0c3c52),
    emissiveIntensity: 0.34,
    roughness: 0.09,
    metalness: 0.74,
  });
  const helipadTopMat = buildHelipadTopMat(H);

  // Stepped travertine plinth (embedded y = -0.08..0.28)
  addGroundedBox(wing, 35.6, 0.14, 25.0, M.darkGraniteMat, 0, 0, -181.2, 0.08, rs);
  addGroundedBox(wing, 34.4, 0.18, 23.8, travertineMat, 0, 0.10, -181.2, 0.04, rs);
  // Front entry broad steps descending smoothly to y = 0
  addGroundedBox(wing, 12.6, 0.12, 1.5, travertineMat, 0, 0, -168.9, 0.06, rs);
  addGroundedBox(wing, 11.4, 0.09, 0.9, M.stoneMat, 0, 0.10, -169.3, 0.03, rs);

  // Recessed LED-trimmed reflecting canal along central axis
  const cZ = -180.0;
  const cLen = 17.8;
  addGroundedBox(wing, 4.4, 0.14, cLen + 0.6, travertineMat, 0, 0.26, cZ, 0.04, rs);
  addBox(wing, 0.34, 0.22, cLen + 0.6, travertineMat, -2.06, 0.35, cZ, rs);
  addBox(wing, 0.34, 0.22, cLen + 0.6, travertineMat, 2.06, 0.35, cZ, rs);
  addBox(wing, 4.46, 0.22, 0.36, travertineMat, 0, 0.35, cZ + cLen / 2 + 0.12, rs);
  addBox(wing, 4.46, 0.22, 0.36, travertineMat, 0, 0.35, cZ - cLen / 2 - 0.12, rs);
  addBox(wing, 3.76, 0.12, cLen, canalWaterMat, 0, 0.34, cZ, null, false, true);
  // Hairline recessed LED accent strips tucked under canal coping edges
  addBox(wing, 0.045, 0.04, cLen - 0.4, M.accentMat, -1.87, 0.42, cZ, null, false, false);
  addBox(wing, 0.045, 0.04, cLen - 0.4, M.accentMat, 1.87, 0.42, cZ, null, false, false);
  // Stone stepping bridges cleanly seated across canal coping
  [-173.4, -178.2, -182.8].forEach((bz) => {
    addBox(wing, 4.35, 0.12, 1.25, travertineMat, 0, 0.46, bz, rs);
  });

  // Double-height glazed central atrium connecting West & East cores behind canal
  addGroundedBox(wing, 13.8, 7.15, 5.6, cladLightMat, 0, 0.24, -185.0, 0.06, rs);
  addBox(wing, 12.6, 6.45, 0.22, clinicGlassMat, 0, 3.68, -182.12, null, false, true);
  for (let mx = -5.6; mx <= 5.6; mx += 1.86) {
    addBox(wing, 0.14, 6.55, 0.30, M.steelMat, mx, 3.68, -182.08, rs);
  }
  addBox(wing, 12.8, 0.22, 0.32, M.bronzeMat, 0, 3.65, -182.08, rs);
  // Subtle warm atrium interior ceiling fascia soffit
  addBox(wing, 11.4, 0.10, 1.8, M.warmGlowMat, 0, 6.62, -182.9, null, false, false);
  // Atrium terrace cornice + dark guardrail
  addBox(wing, 14.0, 0.32, 6.0, M.trimMat, 0, 7.50, -184.9, rs);
  addGuardrail(wing, -6.4, -182.05, 6.4, -182.05, 7.66, 0.88, M.charcoalMat, 'horizontal', rs);

  // Structurally supported Porte-Cochere Drop-Off Canopy on twin anchored concrete piers
  addGroundedBox(wing, 9.6, 0.56, 5.2, cladLightMat, 0, 4.55, -174.6, 0, rs);
  addBox(wing, 9.72, 0.10, 5.32, M.bronzeMat, 0, 5.14, -174.6, rs);
  addBox(wing, 8.0, 0.08, 3.6, M.warmGlowMat, 0, 4.53, -174.6, null, false, false);
  [-4.0, 4.0].forEach((px) => {
    // Grounded concrete pedestal + main pier column
    addGroundedBox(wing, 0.96, 0.62, 0.96, M.darkGraniteMat, px, 0.24, -172.6, 0.05, rs);
    addGroundedBox(wing, 0.62, 4.35, 0.68, cladLightMat, px, 0.56, -172.6, 0.08, rs);
    // Lateral steel tie beam framing canopy firmly back into atrium
    addBox(wing, 0.34, 0.36, 5.6, M.steelMat, px, 4.82, -179.4, rs);
  });
  // Rear canopy support piers seated near canal flank
  [-4.0, 4.0].forEach((px) => {
    addGroundedBox(wing, 0.56, 4.38, 0.56, M.concreteMat, px, 0.24, -176.8, 0.05, rs);
  });

  // ---- WEST CLINICAL WARD WING ----
  // Grounded glazed podium base (y = 0.24..5.68)
  addGroundedBox(wing, 9.4, 5.44, 15.8, cladLightMat, -11.4, 0.24, -181.6, 0.06, rs);
  addBox(wing, 9.58, 4.32, 13.8, clinicGlassMat, -11.4, 2.86, -181.6, null, false, true);
  // Crisp structural base mullions & vertical fins
  for (let mz = -188.0; mz <= -175.2; mz += 2.13) {
    addBox(wing, 9.68, 4.46, 0.16, M.steelMat, -11.4, 2.88, mz, rs);
  }
  addBox(wing, 9.74, 0.36, 15.9, M.charcoalMat, -11.4, 5.56, -181.6, rs);

  // Cantilevered Clinical Ward Block (projects forward to z = -171.6, supported by transfer columns)
  addGroundedBox(wing, 10.6, 6.72, 18.6, cladLightMat, -11.2, 5.68, -180.8, 0.06, rs);
  // Forward recessed glazing ribbon + dark mullions
  addBox(wing, 10.72, 5.10, 14.8, clinicGlassMat, -11.2, 9.10, -180.4, null, false, true);
  // Real steel/concrete transfer columns supporting cantilevered forward edge cleanly
  [-15.3, -12.6, -9.8, -7.1].forEach((cx) => {
    addMesh(wing, new THREE.CylinderGeometry(0.28, 0.32, 0.26, 12), M.darkGraniteMat, cx, 0.34, -172.3, rs);
    addMesh(wing, new THREE.CylinderGeometry(0.24, 0.26, 5.56, 12), M.steelMat, cx, 3.06, -172.3, rs);
  });
  // Perimeter horizontal sun-louvers + vertical outrigger fins
  addLouverBank(wing, { x: -11.2, y: 9.10, z: -171.36, width: 10.2, height: 4.8, depth: 0.32, count: 8, orientation: 'Z', mat: M.trimMat, registerShadow: rs });
  addLouverBank(wing, { x: -16.64, y: 9.10, z: -180.4, width: 14.4, height: 4.8, depth: 0.30, count: 8, orientation: 'X', mat: M.trimMat, registerShadow: rs });
  addLouverBank(wing, { x: -5.78, y: 9.10, z: -180.4, width: 14.4, height: 4.8, depth: 0.30, count: 8, orientation: 'X', mat: M.trimMat, registerShadow: rs });
  // Vertical outrigger louver supports on front & outer side
  [-15.8, -13.5, -11.2, -8.9, -6.6].forEach((fx) => {
    addBox(wing, 0.14, 5.36, 0.36, M.steelMat, fx, 9.10, -171.45, rs);
  });
  // Roof parapet coping wrapping West wing
  addBox(wing, 10.82, 0.36, 18.82, M.trimMat, -11.2, 12.56, -180.8, rs);
  addBox(wing, 10.92, 0.10, 18.92, M.accentMat, -11.2, 12.78, -180.8, null, false, false);

  // Rooftop mechanical penthouse louvered screen (West rear)
  addGroundedBox(wing, 5.4, 2.25, 4.4, M.charcoalMat, -12.8, 12.40, -186.4, 0.08, rs);
  addLouverBank(wing, { x: -12.8, y: 13.55, z: -184.08, width: 5.5, height: 1.75, depth: 0.18, count: 6, orientation: 'Z', mat: M.steelMat, registerShadow: rs });
  addLouverBank(wing, { x: -15.62, y: 13.55, z: -186.4, width: 4.5, height: 1.75, depth: 0.18, count: 6, orientation: 'X', mat: M.steelMat, registerShadow: rs });
  addBox(wing, 5.72, 0.18, 4.72, M.trimMat, -12.8, 14.70, -186.4, rs);

  // Rooftop helipad seated on structural steel transfer struts (West forward-left)
  const hX = -12.8;
  const hZ = -175.8;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    addMesh(wing, new THREE.CylinderGeometry(0.11, 0.13, 0.56, 8), M.steelMat, hX + Math.cos(a) * 2.45, 12.64, hZ + Math.sin(a) * 2.45, rs);
  }
  const heliPad = new THREE.Mesh(
    new THREE.CylinderGeometry(3.05, 3.22, 0.34, 32),
    [M.trimMat, helipadTopMat, M.charcoalMat]
  );
  heliPad.position.set(hX, 13.02, hZ);
  regShadow(heliPad, rs, true, true);
  wing.add(heliPad);
  // 12 perimeter safety marker lights seated squarely on pad rim
  const helipadBeaconMat = M.beaconMat || M.accentMat;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    const lx = hX + Math.cos(a) * 2.94;
    const lz = hZ + Math.sin(a) * 2.94;
    addMesh(wing, new THREE.CylinderGeometry(0.08, 0.09, 0.10, 8), M.charcoalMat, lx, 13.22, lz, null, false, false);
    addMesh(wing, new THREE.SphereGeometry(0.055, 6, 6), helipadBeaconMat, lx, 13.29, lz, null, false, false);
  }

  // West transfer core anchoring skybridge rigidly into roof structure
  addGroundedBox(wing, 4.1, 3.85, 5.6, cladLightMat, -8.2, 12.38, -184.0, 0.10, rs);
  addBox(wing, 4.30, 0.24, 5.80, M.trimMat, -8.2, 16.30, -184.0, rs);

  // ---- EAST INPATIENT & DIAGNOSTIC TOWER ----
  addGroundedBox(wing, 9.8, 15.65, 17.8, cladLightMat, 11.6, 0.24, -182.0, 0.06, rs);
  // Recessed glazed floor ribbons separated by crisp projecting spandrel bands
  for (let fl = 0; fl < 5; fl++) {
    const fy = 1.65 + fl * 2.85;
    addBox(wing, 9.96, 1.85, 15.4, clinicGlassMat, 11.6, fy, -182.0, null, false, true);
    addBox(wing, 10.28, 0.42, 18.08, cladLightMat, 11.6, fy + 1.18, -182.0, rs);
  }
  // Vertical precast sun-blade pilasters along East & West faces
  for (let pz = -189.2; pz <= -174.8; pz += 2.88) {
    addBox(wing, 0.34, 15.2, 0.28, M.trimMat, 6.56, 7.92, pz, rs);
    addBox(wing, 0.34, 15.2, 0.28, M.trimMat, 16.64, 7.92, pz, rs);
  }
  // Front vertical glazed stair core slot
  addBox(wing, 2.8, 14.8, 0.42, clinicGlassMat, 11.6, 7.80, -173.02, null, false, true);
  addBox(wing, 0.20, 15.1, 0.56, M.bronzeMat, 10.16, 7.85, -172.98, rs);
  addBox(wing, 0.20, 15.1, 0.56, M.bronzeMat, 13.04, 7.85, -172.98, rs);
  // Roof cornice + subtle accent datum + rooftop mechanical penthouse
  addBox(wing, 10.42, 0.36, 18.38, M.trimMat, 11.6, 16.02, -182.0, rs);
  addBox(wing, 10.52, 0.11, 18.48, M.accentMat, 11.6, 16.24, -182.0, null, false, false);
  addGroundedBox(wing, 5.8, 2.0, 6.2, M.charcoalMat, 12.2, 15.86, -184.5, 0.08, rs);
  addLouverBank(wing, { x: 12.2, y: 16.90, z: -181.28, width: 5.9, height: 1.55, depth: 0.18, count: 5, orientation: 'Z', mat: M.steelMat, registerShadow: rs });
  addBox(wing, 6.1, 0.18, 6.5, M.trimMat, 12.2, 17.92, -184.5, rs);

  // ---- STEEL-TRUSS GLAZED PEDESTRIAN SKYBRIDGE (rigidly embedded into both wings!) ----
  const sbSpan = 15.8; // x = -7.6..+8.2 -> overlaps West transfer core & East tower cleanly
  const sbX = 0.3;
  const sbY = 14.1;
  const sbZ = -184.0;
  const sbD = 4.2;
  // Floor deck & roof deck
  addBox(wing, sbSpan, 0.34, sbD + 0.25, M.steelMat, sbX, sbY - 1.32, sbZ, rs);
  addBox(wing, sbSpan, 0.30, sbD + 0.25, M.steelMat, sbX, sbY + 1.32, sbZ, rs);
  addBox(wing, sbSpan + 0.1, 0.10, sbD + 0.35, M.accentMat, sbX, sbY + 1.52, sbZ, null, false, false);
  // Recessed glazed corridor
  addBox(wing, sbSpan - 0.8, 2.34, sbD - 0.36, clinicGlassMat, sbX, sbY, sbZ, null, false, true);
  addBox(wing, sbSpan - 1.2, 0.08, 1.4, M.warmGlowMat, sbX, sbY + 1.12, sbZ, null, false, false);
  // Exposed steel Warren diagonal trusses on both +Z and -Z elevations
  const bays = 6;
  const bayW = (sbSpan - 1.2) / bays;
  [-sbD / 2 + 0.04, sbD / 2 - 0.04].forEach((dz) => {
    for (let i = 0; i <= bays; i++) {
      const bx = sbX - (sbSpan - 1.2) / 2 + i * bayW;
      addBox(wing, 0.16, 2.48, 0.16, M.steelMat, bx, sbY, sbZ + dz, rs);
      if (i < bays) {
        const bx2 = bx + bayW;
        const pA = i % 2 === 0 ? [bx, sbY - 1.16, sbZ + dz] : [bx, sbY + 1.16, sbZ + dz];
        const pB = i % 2 === 0 ? [bx2, sbY + 1.16, sbZ + dz] : [bx2, sbY - 1.16, sbZ + dz];
        const diag = createStrutMesh(pA, pB, 0.072, M.steelMat, 6);
        if (diag) {
          regShadow(diag, rs, true, false);
          wing.add(diag);
        }
      }
    }
  });

  // Grounded landscape beds, benches, bollards & flanking trees (clear of front sightline)
  [-4.4, 4.4].forEach((lx) => {
    addGroundedBox(wing, 3.6, 0.18, 9.6, travertineMat, lx, 0.26, -177.2, 0.04, rs);
    addGroundedBox(wing, 3.1, 0.12, 9.1, M.parkMat, lx, 0.36, -177.2, 0.03, rs);
    addBushCluster(wing, lx, -174.4, 0.85, 0.44, M.foliageMat, rs);
    addBushCluster(wing, lx, -180.0, 0.78, 0.44, M.foliageMat, rs);
  });
  addBench(wing, -2.95, -176.0, Math.PI / 2, 0.28, M.darkGraniteMat, M.timberMat, rs);
  addBench(wing, 2.95, -176.0, -Math.PI / 2, 0.28, M.darkGraniteMat, M.timberMat, rs);
  [-2.5, 2.5].forEach((bx) => {
    addBollard(wing, bx, -171.2, 0.28, M.charcoalMat, M.bollardLampMat, rs);
    addBollard(wing, bx, -179.4, 0.28, M.charcoalMat, M.bollardLampMat, rs);
  });
  safeAddTree(H, wing, -14.2, -170.6, 0.92, 0.28);
  safeAddTree(H, wing, 14.0, -170.6, 0.95, 0.28);
  safeAddTree(H, wing, -5.0, -181.2, 0.75, 0.44);
  safeAddTree(H, wing, 5.0, -181.2, 0.75, 0.44);
}

/* ============================================================================
   2. BENI SUEF UNIVERSITY
   Photo-faithful monumental warm-cream limestone horizontal facade with
   tapered sloped concrete buttress fins, 4 stacked central loggia balconies
   framed by twin monumental angled pylons, setback attic story, 4-leg tapered
   steel lattice rooftop mast, and curved-path botanical courtyard park.
   ============================================================================ */

function buildBeniSuefZone2(wing, ctx) {
  const M = makeMatBundle(ctx);
  const H = ctx?.helpers || {};
  const rs = H.registerShadow;

  // Grounded campus foundation mat
  addGroundedBox(wing, 31.6, 0.28, 12.6, M.podiumMat, 0, 0, -98.5, 0.08, rs);

  // West & East academic wing structural frames + central pavilion core
  safeAddFrame(H, wing, {
    x: -8.6, z: -98.6, w: 10.6, d: 6.2, colsX: 6, colsZ: 2, floors: 5, floorH: 2.3,
    coreExtra: 0, buttressFins: false, accentMat: M.accentMat, edgeMat: M.edgeMat,
  });
  safeAddFrame(H, wing, {
    x: 8.6, z: -98.6, w: 10.6, d: 6.2, colsX: 6, colsZ: 2, floors: 5, floorH: 2.3,
    coreExtra: 0, buttressFins: false, accentMat: M.accentMat, edgeMat: M.edgeMat,
  });
  safeAddFrame(H, wing, {
    x: 0, z: -98.2, w: 6.4, d: 6.6, colsX: 3, colsZ: 2, floors: 5, floorH: 2.3,
    coreExtra: 2.0, accentMat: M.accentMat, edgeMat: M.edgeMat,
  });

  // Signature tapered concrete buttress fin formworks along front +Z facade
  const finGeo = createButtressFinGeo(1.05, 0.24, 11.4, 0.34);
  for (let fx = -13.4; fx <= -3.8; fx += 2.4) {
    addMesh(wing, finGeo, M.concreteMat, fx, 0.28, -95.6, rs);
  }
  for (let fx = 3.8; fx <= 13.4; fx += 2.4) {
    addMesh(wing, finGeo, M.concreteMat, fx, 0.28, -95.6, rs);
  }
  // Monumental angled entrance pylon shear walls
  const pylonGeo = createButtressFinGeo(1.85, 0.42, 11.8, 0.72);
  addMesh(wing, pylonGeo, M.concreteMat, -3.4, 0.28, -95.0, rs);
  addMesh(wing, pylonGeo, M.concreteMat, 3.4, 0.28, -95.0, rs);

  // Rooftop telecom mast starter plinth + anchor cage
  addGroundedBox(wing, 2.2, 0.45, 2.2, M.concreteMat, 2.2, 11.85, -98.5, 0.1, rs);
  addEdgesAndDispose(wing, new THREE.CylinderGeometry(0.28, 0.72, 4.2, 4, 3), M.edgeMat, 2.2, 14.3, -98.5);
}

function buildBeniSuefZone4(wing, ctx) {
  const M = makeMatBundle(ctx);
  const H = ctx?.helpers || {};
  const rs = H.registerShadow;
  const AM = ctx?.archMaps || {};

  const creamStone = makeLimestoneMat(AM, 4.2, 2.2, 0xf5efe6, 0.74, 0.045);
  const creamWing = makeLimestoneMat(AM, 3.2, 2.0, 0xf0e9df, 0.76, 0.045);
  const warmFinMat = makeWireStdMat({ color: 0xebe4d8, roughness: 0.74, metalness: 0.04 });
  const winGlassMat = makeWireStdMat({
    color: 0x2c3c48,
    emissive: new THREE.Color(0x16222c),
    emissiveIntensity: 0.18,
    roughness: 0.18,
    metalness: 0.65,
  });
  const winFrameMat = makeWireStdMat({ color: 0x7b6d5a, roughness: 0.52, metalness: 0.35 });
  const botanicalGrass = makeWireStdMat({ color: 0x3b7644, roughness: 0.90, metalness: 0.02 });
  const shrubMat = makeWireStdMat({ color: 0x2f6338, roughness: 0.88, metalness: 0.02 });
  const pathStone = makeLimestoneMat(AM, 3.5, 1.4, 0xe8dfd0, 0.82, 0.025);

  // ---- GROUNDED BOTANICAL COURTYARD PARK ----
  addGroundedBox(wing, 38.4, 0.22, 27.6, M.stoneMat, 0, 0, -181.2, 0.08, rs);
  addGroundedBox(wing, 37.2, 0.10, 26.4, botanicalGrass, 0, 0.20, -181.2, 0.03, rs);
  // Campus stone promenade right along the front of the monumental facade
  addGroundedBox(wing, 36.2, 0.12, 4.6, pathStone, 0, 0.24, -179.0, 0.04, rs);
  addBox(wing, 36.2, 0.08, 0.22, M.concreteMat, 0, 0.34, -176.7, rs);

  // Curved sweeping stone footpaths across the botanical park (zero Z-fighting!)
  const pathMainShape = buildValidatedShape([
    [-2.4, -167.8], [2.4, -167.8],
    [1.9, -171.6], [2.8, -175.0],
    [3.8, -177.2], [-3.8, -177.2],
    [-2.6, -174.6], [-1.9, -171.6],
  ]);
  const pathMainGeo = new THREE.ExtrudeGeometry(pathMainShape, { depth: 0.09, bevelEnabled: false });
  pathMainGeo.rotateX(Math.PI / 2);
  addMesh(wing, pathMainGeo, pathStone, 0, 0.34, 0, rs, false, true);

  // Secondary curved east & west garden paths
  const pathLoopL = new THREE.ExtrudeGeometry(buildValidatedShape([
    [-12.2, -177.0], [-10.6, -177.0], [-6.8, -172.0], [-1.8, -169.8],
    [-2.2, -168.4], [-8.0, -171.0],
  ]), { depth: 0.08, bevelEnabled: false });
  pathLoopL.rotateX(Math.PI / 2);
  addMesh(wing, pathLoopL, pathStone, 0, 0.33, 0, rs, false, true);

  const pathLoopR = new THREE.ExtrudeGeometry(buildValidatedShape([
    [10.6, -177.0], [12.2, -177.0], [8.2, -171.0], [2.2, -168.4],
    [1.8, -169.8], [6.8, -172.0],
  ]), { depth: 0.08, bevelEnabled: false });
  pathLoopR.rotateX(Math.PI / 2);
  addMesh(wing, pathLoopR, pathStone, 0, 0.33, 0, rs, false, true);

  // Curbed botanical lawn islands
  [[-6.8, -174.4, 2.5, 1.8], [-12.6, -171.6, 2.6, 2.0], [11.6, -172.4, 2.4, 1.8]].forEach(([ix, iz, rx, rz]) => {
    const curb = addMesh(wing, new THREE.CylinderGeometry(rx + 0.14, rx + 0.22, 0.18, 22), M.concreteMat, ix, 0.32, iz, rs);
    curb.scale.z = rz / rx;
    const turf = addMesh(wing, new THREE.CylinderGeometry(rx, rx, 0.14, 22), botanicalGrass, ix, 0.36, iz, rs, false, true);
    turf.scale.z = rz / rx;
  });

  // ---- MAIN 5-STORY MONUMENTAL LIMESTONE CAMPUS BUILDING ----
  const fZ = -181.4; // Front facade datum
  const bodyD = 6.6;
  const bodyCZ = fZ - bodyD / 2; // -184.7

  // Continuous plinth skirt with dark granite kick-base
  addGroundedBox(wing, 34.4, 0.65, bodyD + 0.45, M.darkGraniteMat, 0, 0.22, bodyCZ, 0.08, rs);
  addGroundedBox(wing, 34.2, 0.52, bodyD + 0.38, M.stoneMat, 0, 0.72, bodyCZ, 0.05, rs);

  // West Wing (-15.0..-4.8) & East Wing (+4.8..+15.0)
  [-9.9, 9.9].forEach((wx) => {
    addGroundedBox(wing, 10.4, 11.4, bodyD, creamWing, wx, 0.90, bodyCZ, 0.12, rs);
    // Projecting 5th-floor belt cornice band capping buttress fins
    addBox(wing, 10.7, 1.28, bodyD + 0.72, creamStone, wx, 11.72, bodyCZ + 0.22, rs);
    addBox(wing, 10.85, 0.28, bodyD + 0.92, warmFinMat, wx, 12.42, bodyCZ + 0.28, rs);
  });

  // Left corner stair tower (matches photo's left proud end block with horizontal ribbon windows)
  addGroundedBox(wing, 2.8, 13.4, 7.6, creamStone, -16.1, 0.22, -184.2, 0.08, rs);
  addBox(wing, 3.04, 0.32, 7.84, warmFinMat, -16.1, 13.72, -184.2, rs);
  for (let fl = 0; fl < 6; fl++) {
    const wy = 2.0 + fl * 1.98;
    addBox(wing, 1.9, 0.88, 0.18, winGlassMat, -16.1, wy, -180.36, null, false, true);
    addBox(wing, 0.09, 0.94, 0.22, winFrameMat, -16.1, wy, -180.34, null, false, false);
    addBox(wing, 1.98, 0.10, 0.24, winFrameMat, -16.1, wy - 0.48, -180.34, null, false, false);
  }

  // Right end return block
  addGroundedBox(wing, 2.6, 12.3, 7.4, creamStone, 16.0, 0.22, -184.3, 0.08, rs);
  addBox(wing, 2.82, 0.32, 7.64, warmFinMat, 16.0, 12.60, -184.3, rs);

  // Recessed square grid windows with cross mullions (Instanced for crisp speed!)
  const bayCols = [];
  for (let i = 0; i < 6; i++) {
    bayCols.push(-14.2 + i * 1.72);
    bayCols.push(5.6 + i * 1.72);
  }
  const winFloors = [2.1, 4.15, 6.2, 8.25, 10.2];
  const winCount = bayCols.length * winFloors.length;
  const gGeo = new THREE.BoxGeometry(0.96, 1.05, 0.14);
  const fHGeo = new THREE.BoxGeometry(1.06, 0.075, 0.18);
  const fVGeo = new THREE.BoxGeometry(0.075, 1.12, 0.18);
  const gInst = new THREE.InstancedMesh(gGeo, winGlassMat, winCount);
  const hInst = new THREE.InstancedMesh(fHGeo, winFrameMat, winCount * 3);
  const vInst = new THREE.InstancedMesh(fVGeo, winFrameMat, winCount * 3);
  const dummy = new THREE.Object3D();
  let gi = 0; let hi = 0; let vi = 0;
  bayCols.forEach((bx) => {
    winFloors.forEach((wy) => {
      dummy.position.set(bx, wy, fZ + 0.03);
      dummy.updateMatrix();
      gInst.setMatrixAt(gi++, dummy.matrix);
      [-0.52, 0, 0.52].forEach((oy) => {
        dummy.position.set(bx, wy + oy, fZ + 0.06);
        dummy.updateMatrix();
        hInst.setMatrixAt(hi++, dummy.matrix);
      });
      [-0.49, 0, 0.49].forEach((ox) => {
        dummy.position.set(bx + ox, wy, fZ + 0.06);
        dummy.updateMatrix();
        vInst.setMatrixAt(vi++, dummy.matrix);
      });
    });
  });
  gInst.instanceMatrix.needsUpdate = true;
  hInst.instanceMatrix.needsUpdate = true;
  vInst.instanceMatrix.needsUpdate = true;
  wing.add(gInst, hInst, vInst);

  // Signature tapered full-height sloped concrete buttress fins framing every window bay!
  const finGeo = createButtressFinGeo(1.18, 0.24, 10.25, 0.36);
  const finPositions = [];
  for (let i = 0; i <= 6; i++) {
    finPositions.push(-15.06 + i * 1.72);
    finPositions.push(4.74 + i * 1.72);
  }
  finPositions.forEach((fx) => {
    // Embedded -0.14 back into main wall and down onto plinth
    addMesh(wing, finGeo, warmFinMat, fx, 0.85, fZ - 0.14, rs);
  });

  // ---- GRAND CENTRAL ENTRANCE PAVILION ----
  // Slightly recessed inner backing mass behind loggia balconies
  addGroundedBox(wing, 9.6, 12.2, 6.9, creamStone, 0, 0.22, -184.85, 0.08, rs);
  // Twin monumental angled concrete pylons flanking central pavilion!
  const pylonGeo = createButtressFinGeo(2.35, 0.48, 12.45, 0.92);
  addMesh(wing, pylonGeo, warmFinMat, -4.65, 0.22, -181.25, rs);
  addMesh(wing, pylonGeo, warmFinMat, 4.65, 0.22, -181.25, rs);

  // Ground shaded triple-bay entrance portico & doors
  addBox(wing, 7.6, 2.55, 0.24, winGlassMat, 0, 1.55, -181.32, null, false, true);
  addBox(wing, 8.6, 0.34, 2.3, warmFinMat, 0, 2.86, -180.30, rs);
  [-3.2, -1.08, 1.08, 3.2].forEach((px) => {
    addGroundedBox(wing, 0.42, 2.68, 0.42, warmFinMat, px, 0.26, -179.42, 0.06, rs);
  });
  addBox(wing, 8.72, 0.10, 2.38, M.bronzeMat, 0, 3.06, -180.28, rs);

  // 4 stacked cantilevered loggia balconies framed cleanly between the monumental pylons
  [3.05, 5.15, 7.25, 9.35].forEach((by) => {
    // Deep recessed glazing behind loggia
    addBox(wing, 8.1, 1.72, 0.16, winGlassMat, 0, by + 1.02, -181.34, null, false, true);
    // Projecting loggia floor slab
    addBox(wing, 8.4, 0.28, 1.65, warmFinMat, 0, by + 0.04, -180.58, rs);
    // Solid low stone parapet balustrade with central reveal
    addBox(wing, 8.4, 0.72, 0.18, creamStone, 0, by + 0.54, -179.82, rs);
    addBox(wing, 8.48, 0.08, 0.24, M.trimMat, 0, by + 0.92, -179.82, rs);
    // Slender recessed gallery divider columns spanning cleanly slab-to-slab
    [-2.75, 0, 2.75].forEach((cx) => {
      addBox(wing, 0.28, 2.08, 0.28, warmFinMat, cx, by + 1.08, -179.96, rs);
    });
  });
  // Central fascia header & roof cornice
  addBox(wing, 10.25, 1.48, 1.85, creamStone, 0, 11.86, -180.95, rs);
  addBox(wing, 10.45, 0.34, 2.15, warmFinMat, 0, 12.74, -180.85, rs);
  addBox(wing, 10.55, 0.08, 2.22, M.accentMat, 0, 12.94, -180.82, null, false, false);

  // ---- SET-BACK ATTIC / PENTHOUSE STORY ----
  addGroundedBox(wing, 26.8, 2.22, 5.2, creamStone, 0, 12.22, -185.0, 0.10, rs);
  addBox(wing, 27.3, 0.34, 5.65, warmFinMat, 0, 14.52, -184.95, rs);
  for (let ax = -11.4; ax <= 11.4; ax += 2.28) {
    addBox(wing, 0.92, 0.88, 0.16, winGlassMat, ax, 13.42, -182.36, null, false, true);
    addBox(wing, 0.98, 0.08, 0.20, winFrameMat, ax, 13.00, -182.34, null, false, false);
  }

  // ---- TALL 4-LEG TAPERED STEEL LATTICE MAST (anchored on concrete rooftop plinth!) ----
  addLatticeMast(wing, {
    x: 2.2, z: -185.4, baseY: 14.66, height: 11.4, baseSpan: 1.56, topSpan: 0.36, levels: 8,
    steelMat: M.steelMat, concreteMat: M.concreteMat, beaconMat: M.beaconMat, registerShadow: rs,
  });

  // Grounded campus benches, lamp standards, shrubs, palms & flanking shade trees
  addBench(wing, -4.6, -177.2, 0, 0.34, M.concreteMat, M.timberMat, rs);
  addBench(wing, 4.6, -177.2, 0, 0.34, M.concreteMat, M.timberMat, rs);
  [-8.6, 0, 8.6].forEach((lx) => {
    if (lx !== 0) addLampPost(wing, lx, -176.8, 0.34, 2.6, M.charcoalMat, M.bollardLampMat, rs);
  });
  [-2.6, 2.6].forEach((bx) => {
    addBollard(wing, bx, -173.4, 0.32, M.charcoalMat, M.bollardLampMat, rs);
  });
  // Small courtyard palms & lush botanical shrubs (keeping central x=-2..7, z=-174..-168 open!)
  safeAddPalm(H, wing, -6.2, -174.6, 0.78, 0.40);
  safeAddPalm(H, wing, 10.6, -172.6, 0.76, 0.40);
  safeAddTree(H, wing, -12.8, -171.6, 1.05, 0.40);
  safeAddTree(H, wing, -8.8, -173.2, 0.85, 0.30);
  safeAddTree(H, wing, -14.8, -175.0, 0.92, 0.30);
  safeAddTree(H, wing, 12.6, -173.8, 0.95, 0.30);
  safeAddTree(H, wing, 15.0, -175.6, 0.88, 0.30);
  [[-6.8, -173.5], [-11.4, -172.4], [11.8, -171.4], [-13.6, -176.2], [13.8, -176.2]].forEach(([sx, sz]) => {
    addBushCluster(wing, sx, sz, 0.95, 0.32, shrubMat, rs);
  });
}

/* ============================================================================
   3. STODA — EL-KAZAR (SHERATON CAIRO)
   Photo-faithful semicircular compass-star marble plaza, seamless 2-story
   horseshoe arcade with flanking stepped retail wings, corner glazed rotunda
   with ribbed dark dome & monumental limestone portal arches, and crisp
   pale-grey / dark-charcoal 5-story residential apartment blocks behind.
   ============================================================================ */

function buildStodaZone2(wing, ctx) {
  const M = makeMatBundle(ctx);
  const H = ctx?.helpers || {};
  const rs = H.registerShadow;

  // Grounded semicircular foundation pad embedded solidly into ground (-0.06..0.24)
  addMesh(wing, useSolidArc(H, 6.2, 10.8, 0.30, Math.PI * 0.28, Math.PI * 1.44, 28), M.podiumMat, 0, -0.06, -97.5, rs);

  // Seamless continuous semicircular 2-story horseshoe arc opening forward (+Z)
  safeAddArc(H, wing, {
    x: 0, z: -97.5, radius: 9.6, arcStart: Math.PI * 0.30, arcLen: Math.PI * 1.40,
    floors: 2, floorH: 2.7, radialCols: 11, accentMat: M.accentMat, edgeMat: M.edgeMat,
  });

  // Corner glazed rotunda structural frame seated cleanly on right shoulder
  const rX = 7.4; const rZ = -92.4;
  addMesh(wing, new THREE.CylinderGeometry(2.65, 2.75, 0.34, 18), M.podiumMat, rX, 0.12, rZ, rs);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    addMesh(wing, new THREE.CylinderGeometry(0.16, 0.18, 5.2, 8), M.concreteMat, rX + Math.cos(a) * 2.35, 2.8, rZ + Math.sin(a) * 2.35, rs);
  }
  addEdgesAndDispose(wing, new THREE.CylinderGeometry(2.55, 2.55, 5.1, 14), M.softEdgeMat, rX, 2.8, rZ);
  addEdgesAndDispose(wing, new THREE.SphereGeometry(2.45, 14, 8, 0, TAU, 0, Math.PI / 2), M.edgeMat, rX, 5.42, rZ);

  // Rear residential apartment block structural frames
  safeAddFrame(H, wing, {
    x: -11.4, z: -104.6, w: 6.4, d: 4.8, colsX: 3, colsZ: 2, floors: 4, floorH: 2.4,
    coreExtra: 0.8, accentMat: M.accentMat, edgeMat: M.edgeMat,
  });
  safeAddFrame(H, wing, {
    x: 11.4, z: -104.6, w: 6.4, d: 4.8, colsX: 3, colsZ: 2, floors: 4, floorH: 2.4,
    coreExtra: 0.8, accentMat: M.accentMat, edgeMat: M.edgeMat,
  });
}

function buildStodaApartmentBlock(parent, x, z, rotY, mats, registerShadow) {
  const { paleGrey, darkCharcoal, glassMat, railMat, timberMat, stoneMat, parkMat } = mats;
  const g = new THREE.Group();
  g.position.set(safeNum(x), 0, safeNum(z));
  g.rotation.y = safeNum(rotY);

  const w = 9.8; const h = 10.2; const d = 5.6;
  // Grounded concrete foundation skirt + perimeter cream stone curb
  addGroundedBox(g, w + 0.8, 0.36, d + 0.8, stoneMat, 0, 0, 0, 0.08, registerShadow);
  addGroundedBox(g, w + 0.3, 0.16, 0.55, parkMat, 0, 0.24, d / 2 + 0.65, 0.04, registerShadow);

  // Pale-grey 5-story inner apartment core (stoda-wc.webp!)
  addGroundedBox(g, w, h, d, paleGrey, 0, 0.32, 0, 0.08, registerShadow);

  // Bold dark-charcoal interlocking structural framing boxes on left, center & right bays
  [-3.8, 3.8].forEach((fx) => {
    addGroundedBox(g, 2.25, h + 0.16, d + 0.52, darkCharcoal, fx, 0.32, 0.12, 0.08, registerShadow);
    // Deep recessed corner balcony niches inside dark end bays
    for (let fl = 0; fl < 4; fl++) {
      const fy = 1.45 + fl * 2.18;
      addBox(g, 1.55, 1.58, 0.28, glassMat, fx, fy + 0.35, d / 2 + 0.30, null, false, true);
      addBox(g, 1.62, 0.62, 0.16, paleGrey, fx, fy - 0.12, d / 2 + 0.36, registerShadow);
      addGuardrail(g, fx - 0.78, d / 2 + 0.38, fx + 0.78, d / 2 + 0.38, fy + 0.16, 0.62, railMat, 'horizontal', registerShadow);
    }
  });

  // Central dark framing tower bay (rising slightly higher with rooftop timber pergola!)
  addBox(g, 3.15, h + 0.78, 0.68, darkCharcoal, 0, (h + 0.78) / 2 + 0.30, d / 2 + 0.22, registerShadow);
  // Central recessed loggia balcony slabs, sliding doors & horizontal guardrails
  for (let fl = 0; fl < 4; fl++) {
    const fy = 1.45 + fl * 2.18;
    // Left-center & right-center wide balcony recesses
    addBox(g, 8.9, 1.62, 0.18, glassMat, 0, fy + 0.36, d / 2 + 0.04, null, false, true);
    // Projecting pale-grey balcony floor slab
    addBox(g, 5.4, 0.26, 0.78, paleGrey, 0, fy - 0.42, d / 2 + 0.34, registerShadow);
    // Alternating solid half-parapet panels
    addBox(g, 1.35, 0.56, 0.14, paleGrey, -1.9, fy - 0.05, d / 2 + 0.66, registerShadow);
    addBox(g, 1.35, 0.56, 0.14, paleGrey, 1.9, fy - 0.05, d / 2 + 0.66, registerShadow);
    // Crisp dark horizontal metal guardrail
    addGuardrail(g, -2.65, d / 2 + 0.66, 2.65, d / 2 + 0.66, fy + 0.20, 0.64, railMat, 'horizontal', registerShadow);
  }

  // Dark cornice frame around roof parapet
  addBox(g, w + 0.36, 0.30, d + 0.42, paleGrey, 0, h + 0.42, 0, registerShadow);
  // Set-back rooftop stair core + dark-framed timber slat pergola
  addGroundedBox(g, 3.2, 1.55, 2.8, paleGrey, -0.4, h + 0.32, -0.5, 0.10, registerShadow);
  addBox(g, 2.9, 0.14, 2.3, darkCharcoal, 1.85, h + 1.62, 0.65, registerShadow);
  // Sturdy pergola corner posts grounded solidly into roof slab!
  [[0.55, -0.35], [3.15, -0.35], [0.55, 1.65], [3.15, 1.65]].forEach(([px, pz]) => {
    addGroundedBox(g, 0.16, 1.32, 0.16, darkCharcoal, px, h + 0.34, pz, 0.06, registerShadow);
  });
  for (let s = 0; s < 7; s++) {
    addBox(g, 0.10, 0.10, 2.25, timberMat, 0.65 + s * 0.40, h + 1.66, 0.65, registerShadow);
  }

  // Rear window punches so 360° orbit stays sharp
  for (let fl = 0; fl < 4; fl++) {
    const fy = 1.65 + fl * 2.18;
    [-3.1, 0, 3.1].forEach((wx) => {
      addBox(g, 1.45, 0.95, 0.14, glassMat, wx, fy + 0.2, -d / 2 - 0.02, null, false, true);
    });
  }

  parent.add(g);
  return g;
}

function buildStodaZone4(wing, ctx) {
  const M = makeMatBundle(ctx);
  const H = ctx?.helpers || {};
  const rs = H.registerShadow;
  const AM = ctx?.archMaps || {};

  const creamStone = makeLimestoneMat(AM, 2.8, 1.4, 0xf1ece2, 0.72, 0.035);
  const paleGrey = makeWireStdMat({ color: 0xbec2c8, roughness: 0.76, metalness: 0.04 });
  const darkCharcoal = makeWireStdMat({ color: 0x383c42, roughness: 0.72, metalness: 0.10 });
  const domeMat = makeWireStdMat({ color: 0x1e252e, roughness: 0.22, metalness: 0.74 });
  const shopGlass = makeWireStdMat({
    color: 0x263544,
    emissive: new THREE.Color(0x1f2d3a),
    emissiveIntensity: 0.22,
    roughness: 0.14,
    metalness: 0.78,
  });
  const grassMat = makeWireStdMat({ color: 0x397549, roughness: 0.88, metalness: 0.02 });
  const compassTex = cloneTexWithRepeat(AM.compassPlazaMap, 1, 1, true);
  const compassMat = makeWireStdMat({
    color: compassTex ? 0xffffff : 0xdad5cc,
    map: compassTex || null,
    roughness: 0.62,
    metalness: 0.06,
  });

  const cx = 0;
  const cz = -177.5;

  // Grounded master site platform & manicured lawn perimeter
  addGroundedBox(wing, 41.2, 0.18, 37.6, M.stoneMat, 0, 0, -182.6, 0.08, rs);
  addGroundedBox(wing, 40.0, 0.08, 36.4, grassMat, 0, 0.16, -182.6, 0.03, rs);
  // Broad paved arrival promenade apron connecting compass plaza to front boulevard
  addGroundedBox(wing, 15.6, 0.12, 12.6, creamStone, 0, 0.16, -171.2, 0.04, rs);

  // ---- SEMICIRCULAR COMPASS-STAR MARBLE PLAZA ----
  const plazaCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(8.55, 8.75, 0.22, 48),
    [M.darkGraniteMat, compassMat, M.darkGraniteMat]
  );
  plazaCyl.position.set(cx, 0.19, cz);
  regShadow(plazaCyl, rs, false, true);
  wing.add(plazaCyl);
  // Outer basalt curb ring flush around plaza rim
  addMesh(wing, useSolidArc(H, 8.32, 8.65, 0.12, 0, TAU - 0.002, 48), M.darkGraniteMat, cx, 0.22, cz, rs, false, true);

  // Twin circular curbed lawn islands flanking the front arrival apron (stoda-ilcazar.jpg!)
  [-4.4, 4.4].forEach((ix) => {
    const iz = -169.8;
    addMesh(wing, new THREE.CylinderGeometry(1.62, 1.72, 0.26, 24), M.darkGraniteMat, ix, 0.26, iz, rs);
    addMesh(wing, new THREE.CylinderGeometry(1.44, 1.44, 0.14, 24), grassMat, ix, 0.36, iz, rs, false, true);
    // Radial stone divider spoke inside each circular island
    for (let s = 0; s < 3; s++) {
      const sp = addBox(wing, 0.20, 0.16, 1.42, creamStone, ix, 0.37, iz, rs);
      sp.rotation.y = (s / 3) * TAU + 0.3;
    }
    addBushCluster(wing, ix, iz, 0.72, 0.40, grassMat, rs);
  });

  // ---- SEAMLESS SEMICIRCULAR 2-STORY COMMERCIAL HORSESHOE ----
  // Start at 0.42*PI so front-right glazed rotunda juts proudly unobstructed on the right shoulder
  const arcStart = Math.PI * 0.42;
  const arcLen = Math.PI * 1.32;
  // Ground floor arcade slab embedded into ground
  addMesh(wing, useSolidArc(H, 8.20, 11.72, 0.36, arcStart, arcLen, 36), creamStone, cx, -0.04, cz, rs);
  // Recessed dark curved storefront curtain glazing
  addMesh(wing, useSolidArc(H, 9.52, 9.74, 2.86, arcStart, arcLen, 36), shopGlass, cx, 0.28, cz, rs, false, true);
  // Back retail shell mass (solid cream limestone)
  addMesh(wing, useSolidArc(H, 9.72, 11.55, 5.28, arcStart, arcLen, 36), creamStone, cx, 0.18, cz, rs);
  // Projecting 2nd-floor overhanging arcade soffit slab
  addMesh(wing, useSolidArc(H, 8.22, 11.72, 0.40, arcStart, arcLen, 36), creamStone, cx, 3.06, cz, rs);
  // Subtle warm soffit light strip tucked under arcade overhang
  addMesh(wing, useSolidArc(H, 8.85, 9.02, 0.06, arcStart + 0.04, arcLen - 0.08, 32), M.warmGlowMat, cx, 3.01, cz, null, false, false);
  // Upper 2nd-story fascia parapet & dark charcoal roof coping
  addMesh(wing, useSolidArc(H, 8.38, 11.62, 1.98, arcStart, arcLen, 36), creamStone, cx, 3.44, cz, rs);
  addMesh(wing, useSolidArc(H, 8.22, 11.78, 0.24, arcStart, arcLen, 36), darkCharcoal, cx, 5.38, cz, rs);

  // Grounded square colonnade piers wrapping inner horseshoe arcade
  const pierCount = 14;
  for (let i = 0; i <= pierCount; i++) {
    const a = arcStart + (i / pierCount) * arcLen;
    const px = cx + Math.sin(a) * 8.62;
    const pz = cz + Math.cos(a) * 8.62;
    const pGrp = new THREE.Group();
    pGrp.position.set(px, 0, pz);
    pGrp.rotation.y = a;
    addGroundedBox(pGrp, 0.48, 0.34, 0.48, darkCharcoal, 0, 0.28, 0, 0.06, rs);
    addGroundedBox(pGrp, 0.38, 2.86, 0.38, creamStone, 0, 0.32, 0, 0.06, rs);
    wing.add(pGrp);

    // Subtle upper fascia recessed framed signage bays between piers
    if (i < pierCount) {
      const am = arcStart + ((i + 0.5) / pierCount) * arcLen;
      const fx = cx + Math.sin(am) * 8.36;
      const fz = cz + Math.cos(am) * 8.36;
      const fGrp = new THREE.Group();
      fGrp.position.set(fx, 4.42, fz);
      fGrp.rotation.y = am;
      addBox(fGrp, 1.48, 0.96, 0.12, darkCharcoal, 0, 0, 0, rs);
      addBox(fGrp, 1.30, 0.78, 0.16, M.stoneMat, 0, 0, 0.02, rs);
      wing.add(fGrp);
    }
  }

  // ---- FLANKING STEPPED RETAIL WINGS ----
  // Left straight retail wing
  addGroundedBox(wing, 6.2, 5.25, 6.2, creamStone, -12.0, 0.18, -171.8, 0.08, rs);
  addBox(wing, 4.4, 3.85, 0.20, shopGlass, -12.0, 2.28, -168.68, null, false, true);
  addBox(wing, 6.42, 0.26, 6.42, darkCharcoal, -12.0, 5.42, -171.8, rs);
  addBox(wing, 3.4, 0.32, 2.8, M.charcoalMat, -12.0, 5.56, -171.8, rs);
  // Right stepped retail wing connecting behind/outboard of rotunda
  addGroundedBox(wing, 5.8, 5.25, 5.8, creamStone, 13.0, 0.18, -175.6, 0.08, rs);
  addBox(wing, 3.8, 3.85, 0.20, shopGlass, 13.0, 2.28, -172.68, null, false, true);
  addBox(wing, 6.02, 0.26, 6.02, darkCharcoal, 13.0, 5.42, -175.6, rs);

  // ---- SIGNATURE CORNER GLAZED ROTUNDA (front-right shoulder, clear of Stop 3 panel!) ----
  const rX = 9.05;
  const rZ = -171.8;
  // Stepped circular stone base plinth & ground knee wall
  addMesh(wing, new THREE.CylinderGeometry(3.06, 3.22, 0.34, 28), creamStone, rX, 0.24, rZ, rs);
  addMesh(wing, new THREE.CylinderGeometry(2.74, 2.80, 0.72, 28), darkCharcoal, rX, 0.72, rZ, rs);
  // Curved reflective curtain-glass drum + vertical mullions + horizontal transom ring
  addMesh(wing, new THREE.CylinderGeometry(2.60, 2.60, 3.92, 28), shopGlass, rX, 3.00, rZ, rs, false, true);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU;
    const mul = addBox(wing, 0.09, 3.96, 0.14, darkCharcoal, rX + Math.sin(a) * 2.64, 3.00, rZ + Math.cos(a) * 2.64, rs);
    mul.rotation.y = a;
  }
  addMesh(wing, useSolidArc(H, 2.54, 2.74, 0.14, 0, TAU - 0.002, 32), darkCharcoal, rX, 2.85, rZ, rs);
  // Thick stone upper drum collar cornice
  addMesh(wing, new THREE.CylinderGeometry(2.90, 2.86, 0.56, 32), creamStone, rX, 5.18, rZ, rs);
  addMesh(wing, new THREE.CylinderGeometry(2.54, 2.62, 0.32, 32), darkCharcoal, rX, 5.54, rZ, rs);

  // Ribbed dark hemisphere dome + 12 true 3D meridional steel ribs + lantern oculus cap
  addMesh(wing, new THREE.SphereGeometry(2.42, 28, 16, 0, TAU, 0, Math.PI / 2), domeMat, rX, 5.58, rZ, rs);
  for (let r = 0; r < 12; r++) {
    const a = (r / 12) * TAU;
    const arcPts = [];
    for (let s = 0; s <= 10; s++) {
      const phi = (s / 10) * (Math.PI / 2 - 0.08);
      const rad = 2.45 * Math.cos(phi);
      arcPts.push(new THREE.Vector3(rX + Math.sin(a) * rad, 5.58 + Math.sin(phi) * 2.45, rZ + Math.cos(a) * rad));
    }
    const ribCurve = new THREE.CatmullRomCurve3(arcPts);
    const ribMesh = new THREE.Mesh(new THREE.TubeGeometry(ribCurve, 14, 0.045, 5, false), M.steelMat);
    regShadow(ribMesh, rs, true, false);
    wing.add(ribMesh);
  }
  addMesh(wing, new THREE.CylinderGeometry(0.42, 0.50, 0.24, 16), darkCharcoal, rX, 8.04, rZ, rs);

  // Monumental angled limestone portal arches framing the rotunda dome (stoda-ilcazar.jpg!)
  const archGroup = new THREE.Group();
  archGroup.position.set(rX, 0, rZ);
  archGroup.rotation.y = 0.42;
  [-3.18, 3.18].forEach((px) => {
    addGroundedBox(archGroup, 0.62, 8.15, 0.62, creamStone, px, 0.18, 0.65, 0.08, rs);
  });
  addBox(archGroup, 7.0, 0.66, 0.68, creamStone, 0, 8.42, 0.65, rs);
  addBox(archGroup, 7.12, 0.10, 0.74, darkCharcoal, 0, 8.80, 0.65, rs);
  // Second perpendicular shoulder frame pier intersecting cleanly
  addGroundedBox(archGroup, 0.62, 8.15, 0.62, creamStone, 0.0, 0.18, 3.25, 0.08, rs);
  addBox(archGroup, 0.66, 0.62, 3.6, creamStone, 0.0, 8.42, 1.85, rs);
  wing.add(archGroup);

  // ---- 4 BEHIND-HORSESHOE 5-STORY RESIDENTIAL APARTMENT BLOCKS (stoda-wc.webp!) ----
  const aptMats = {
    paleGrey, darkCharcoal, glassMat: shopGlass, railMat: darkCharcoal,
    timberMat: M.timberMat, stoneMat: M.stoneMat, parkMat: grassMat,
  };
  buildStodaApartmentBlock(wing, -11.4, -195.0, 0.14, aptMats, rs);
  buildStodaApartmentBlock(wing, 11.4, -195.0, -0.14, aptMats, rs);
  buildStodaApartmentBlock(wing, -16.8, -184.6, Math.PI * 0.48, aptMats, rs);
  buildStodaApartmentBlock(wing, 16.8, -185.0, -Math.PI * 0.48, aptMats, rs);

  // Grounded courtyard palms & perimeter bollards (leaving central sightline clean)
  safeAddPalm(H, wing, -6.8, -173.4, 0.85, 0.28);
  safeAddPalm(H, wing, -5.2, -176.2, 0.80, 0.28);
  safeAddPalm(H, wing, 5.4, -176.8, 0.78, 0.28);
  safeAddPalm(H, wing, -11.2, -168.4, 0.82, 0.22);
  safeAddPalm(H, wing, 13.0, -169.6, 0.82, 0.22);
  [-3.2, 3.2].forEach((bx) => {
    addBollard(wing, bx, -172.6, 0.28, darkCharcoal, M.bollardLampMat, rs);
    addBollard(wing, bx, -182.8, 0.28, darkCharcoal, M.bollardLampMat, rs);
  });
}

/* ============================================================================
   4. THE VIEW HURGHADA (Red Sea Cliffside Resort)
   Photo-faithful organic freeform curved lagoon pools with submerged curved
   steps & white stone coping, royal-blue umbrellas & white loungers, tiered
   natural desert fieldstone retaining walls descending to layered turquoise
   Red Sea & golden sandbar, left 2-story Nubian arched wing with plastered
   domes & thatched parasols, right 4-story apricot-terracotta hillside
   residences with rust-brown corner balconies & timber pergolas, and solid
   stone-pier pedestrian footbridge anchored into both terrace levels.
   ============================================================================ */

function buildTheViewZone2(wing, ctx) {
  const M = makeMatBundle(ctx);
  const H = ctx?.helpers || {};
  const AM = ctx?.archMaps || {};
  const rs = H.registerShadow;
  const rubbleMat = makeRubbleMat(AM, 2.2, 1.0, 0.085);

  // Grounded terraced resort mat
  addGroundedBox(wing, 26.8, 0.24, 15.2, M.podiumMat, 0, 0, -96.5, 0.08, rs);

  // 3 stepped natural desert fieldstone retaining walls descending along left cliff
  [0, 1, 2].forEach((tier) => {
    const th = 1.6 + tier * 1.45;
    const tx = -8.6 - tier * 2.2;
    const td = 10.6 - tier * 0.9;
    addGroundedBox(wing, 2.35, th, td, rubbleMat, tx, 0, -96.4 - tier * 1.0, 0.08, rs);
    addBox(wing, 2.52, 0.16, td + 0.18, M.sandMat, tx, th + 0.06, -96.4 - tier * 1.0, rs);
    addEdgesAndDispose(wing, new THREE.BoxGeometry(2.58, th + 0.14, td + 0.22), M.softEdgeMat, tx, th / 2, -96.4 - tier * 1.0);
  });

  // Left Nubian 2-story structural frame seated on inner terrace
  safeAddFrame(H, wing, {
    x: -6.4, z: -98.8, w: 3.8, d: 6.4, colsX: 2, colsZ: 3, floors: 2, floorH: 2.6,
    coreExtra: 0, accentMat: M.accentMat, edgeMat: M.edgeMat,
  });

  // Right 4-story hillside residence structural frame
  safeAddFrame(H, wing, {
    x: 8.6, z: -96.4, w: 6.2, d: 8.6, colsX: 3, colsZ: 4, floors: 4, floorH: 2.5,
    coreExtra: 1.4, accentMat: M.accentMat, edgeMat: M.edgeMat,
  });

  // Anchored stone-pier pedestrian bridge connecting Left terrace (-7.6) -> center pier (-0.8) -> Right frame (5.5)
  addGroundedBox(wing, 1.4, 5.55, 1.9, rubbleMat, -7.6, 0, -95.4, 0.08, rs);
  addGroundedBox(wing, 1.1, 5.55, 1.7, rubbleMat, -0.8, 0, -95.4, 0.08, rs);
  addBox(wing, 14.2, 0.38, 1.85, M.steelMat, -0.95, 5.66, -95.4, rs);
  addEdgesAndDispose(wing, new THREE.BoxGeometry(14.3, 1.05, 1.92), M.edgeMat, -0.95, 6.32, -95.4);

  // Organic curved freeform pool shell excavation seated clearly on deck
  const shellPts = sampleClosedOrganicLoop([
    [-2.4, -1.6], [0.2, -2.0], [2.4, -1.0], [2.0, 1.2], [0.0, 1.6], [-2.2, 1.1],
  ], 36, 1.0);
  const shellGeo = new THREE.ExtrudeGeometry(buildValidatedShape(shellPts), { depth: 0.24, bevelEnabled: false });
  shellGeo.rotateX(-Math.PI / 2);
  addMesh(wing, shellGeo, M.concreteMat, -1.2, 0.14, -99.8, rs);
  addEdgesAndDispose(wing, shellGeo.clone(), M.edgeMat, -1.2, 0.22, -99.8);
}

function buildTheViewZone4(wing, ctx) {
  const M = makeMatBundle(ctx);
  const H = ctx?.helpers || {};
  const AM = ctx?.archMaps || {};
  const rs = H.registerShadow;

  const deckSandMat = makeWireStdMat({ color: 0xd9c2a2, roughness: 0.84, metalness: 0.02 });
  const whiteCoping = makeWireStdMat({ color: 0xf1ece3, roughness: 0.66, metalness: 0.04 });
  const nubianStucco = makeWireStdMat({ color: 0xd5b38c, roughness: 0.82, metalness: 0.03 });
  const apricotStucco = makeWireStdMat({ color: 0xc9936d, roughness: 0.78, metalness: 0.04 });
  const rustBalcMat = makeWireStdMat({ color: 0x7a4435, roughness: 0.76, metalness: 0.06 });
  const thatchMat = makeWireStdMat({ color: 0x8b6e49, roughness: 0.94, metalness: 0.01 });
  const umbrellaBlue = makeWireStdMat({ color: 0x1068c4, roughness: 0.60, metalness: 0.06 });
  const loungerWhite = makeWireStdMat({ color: 0xebeef2, roughness: 0.56, metalness: 0.08 });
  const poolAzure = makeWireStdMat({
    color: 0x12a4dc,
    emissive: new THREE.Color(0x0b5878),
    emissiveIntensity: 0.42,
    roughness: 0.08,
    metalness: 0.62,
  });
  const reefTurquoise = makeWireStdMat({
    color: 0x169db8,
    emissive: new THREE.Color(0x09485e),
    emissiveIntensity: 0.30,
    roughness: 0.14,
    metalness: 0.66,
  });
  const deepRedSea = makeWireStdMat({
    color: 0x0e4f7d,
    emissive: new THREE.Color(0x062540),
    emissiveIntensity: 0.25,
    roughness: 0.16,
    metalness: 0.70,
  });
  const resortLawn = makeWireStdMat({ color: 0x3b7b43, roughness: 0.88, metalness: 0.02 });
  const cypressMat = makeWireStdMat({ color: 0x264b2e, roughness: 0.86, metalness: 0.02 });
  const rubbleMatLong = makeRubbleMat(AM, 4.6, 1.3, 0.09);
  const rubbleMatShort = makeRubbleMat(AM, 2.2, 1.1, 0.085);

  // ---- LAYERED RED SEA BACKDROP & GOLDEN ABU MINQAR SANDBAR (-Z side!) ----
  addGroundedBox(wing, 44.0, 0.14, 7.6, reefTurquoise, 0, 0, -195.8, 0.08, null, false, true);
  addGroundedBox(wing, 44.0, 0.14, 6.4, deepRedSea, 0, 0, -202.2, 0.08, null, false, true);
  // Golden sandbar island strip on far horizon
  const barShape = buildValidatedShape(sampleClosedOrganicLoop([
    [-19.0, -0.7], [-8.0, -1.2], [4.0, -0.9], [16.5, -1.1], [20.5, 0.0],
    [13.0, 1.1], [0.0, 1.0], [-14.0, 1.0], [-20.0, 0.2],
  ], 40, 1.0));
  const barGeo = new THREE.ExtrudeGeometry(barShape, { depth: 0.34, bevelEnabled: false });
  barGeo.rotateX(-Math.PI / 2);
  addMesh(wing, barGeo, M.sandMat, 0, 0.06, -200.4, rs, false, true);

  // ---- MAIN RESORT TERRACED SANDSTONE DECK & LAWN STRIPS ----
  addGroundedBox(wing, 31.6, 0.36, 25.0, deckSandMat, 0.4, 0, -179.4, 0.08, rs);
  // Subtle curved manicured emerald lawn ribbons flanking bare sandstone pool apron (zero overlap with pool!)
  const lawnL = new THREE.ExtrudeGeometry(buildValidatedShape(sampleClosedOrganicLoop([
    [-7.8, -169.4], [-6.1, -169.6], [-5.9, -176.2], [-7.4, -179.0], [-7.9, -175.4],
  ], 28, 1.0)), { depth: 0.09, bevelEnabled: false });
  lawnL.rotateX(Math.PI / 2);
  addMesh(wing, lawnL, resortLawn, 0, 0.41, 0, rs, false, true);

  const lawnR = new THREE.ExtrudeGeometry(buildValidatedShape(sampleClosedOrganicLoop([
    [4.9, -170.2], [7.2, -171.0], [7.2, -178.4], [4.8, -178.2], [4.5, -173.8],
  ], 28, 1.0)), { depth: 0.09, bevelEnabled: false });
  lawnR.rotateX(Math.PI / 2);
  addMesh(wing, lawnR, resortLawn, 0, 0.41, 0, rs, false, true);

  // ---- MAIN ORGANIC FREEFORM KIDNEY LAGOON POOL (the-view-hurghada-b.webp!) ----
  const pX = -1.1;
  const pZ = -173.8;
  const poolCtrl = [
    [-3.8, -1.7], [-1.4, -2.5], [1.4, -2.3], [3.8, -1.0],
    [3.9, 1.0], [1.8, 2.2], [-0.4, 1.5], [-2.5, 2.3], [-4.4, 0.8],
  ];
  const innerLoop = sampleClosedOrganicLoop(poolCtrl, 52, 0.96);
  const outerLoop = sampleClosedOrganicLoop(poolCtrl, 52, 1.06);

  // Raised white stone coping ring (outer shape minus inner hole)
  const copingShape = buildValidatedShape(outerLoop);
  const holePath = new THREE.Path();
  if (innerLoop.length >= 3) {
    holePath.moveTo(innerLoop[0].x, innerLoop[0].y);
    for (let i = 1; i < innerLoop.length; i++) holePath.lineTo(innerLoop[i].x, innerLoop[i].y);
    holePath.closePath();
    copingShape.holes.push(holePath);
  }
  const copingGeo = new THREE.ExtrudeGeometry(copingShape, { depth: 0.14, bevelEnabled: false });
  copingGeo.rotateX(-Math.PI / 2);
  addMesh(wing, copingGeo, whiteCoping, pX, 0.31, pZ, rs, false, true);

  // Pool water plane seated cleanly inside coping lip
  const waterGeo = new THREE.ExtrudeGeometry(buildValidatedShape(innerLoop), { depth: 0.08, bevelEnabled: false });
  waterGeo.rotateX(-Math.PI / 2);
  addMesh(wing, waterGeo, poolAzure, pX, 0.33, pZ, null, false, true);

  // Submerged concentric curved mosaic entry steps + raised circular shallow alcove (zero Z-fighting with water top y=0.410)
  const stepBaseYs = [0.398, 0.343, 0.328, 0.313]; // tops: 0.430 (dry lip), 0.375 (-3.5cm), 0.360, 0.345
  stepBaseYs.forEach((stepY, step) => {
    const rad = 0.38 + step * 0.22;
    const stepGeo = useSolidArc(H, 0.06, rad, 0.032, -Math.PI * 0.15, Math.PI * 1.1, 18);
    addMesh(wing, stepGeo, whiteCoping, pX - 2.65, stepY, pZ - 0.10, null, false, true);
  });
  // Opposite side shallow submerged ring ledge (just like Hurghada photo!)
  addMesh(wing, useSolidArc(H, 0.68, 0.96, 0.06, Math.PI * 0.4, Math.PI * 1.45, 22), whiteCoping, pX + 2.15, 0.365, pZ - 0.35, null, false, true);

  // ---- SECOND REAR CROSS-SHAPED NUBIAN LAGOON POOL (the-view-hurghada-nubian.jpg!) ----
  const npX = -2.2;
  const npZ = -185.2;
  addGroundedBox(wing, 8.0, 0.10, 4.4, rustBalcMat, npX, 0.33, npZ, 0.04, rs);
  addGroundedBox(wing, 4.8, 0.10, 6.2, rustBalcMat, npX, 0.33, npZ, 0.04, rs);
  addBox(wing, 7.36, 0.09, 3.76, poolAzure, npX, 0.39, npZ, null, false, true);
  addBox(wing, 4.16, 0.09, 5.56, poolAzure, npX, 0.39, npZ, null, false, true);
  // Chrome pool ladder rails at Nubian pool edge
  [-0.3, 0.3].forEach((ox) => {
    addMesh(wing, new THREE.CylinderGeometry(0.025, 0.025, 0.65, 6), M.steelMat, npX + ox, 0.66, npZ + 2.86, null, false, false);
  });

  // ---- TIERED NATURAL DESERT FIELDSTONE RETAINING WALLS (rubbleStoneMap + Bump!) ----
  // Left cliff descending flank
  [0, 1, 2].forEach((tier) => {
    const th = 2.0 + tier * 1.25;
    const tx = -14.0 - tier * 2.25;
    const td = 24.4 - tier * 2.6;
    addGroundedBox(wing, 2.35, th, td, rubbleMatLong, tx, 0, -180.2, 0.08, rs);
    addBox(wing, 2.52, 0.18, td + 0.18, deckSandMat, tx, th + 0.08, -180.2, rs);
  });
  // Sea-facing stepped retaining cliff wall descending toward turquoise Red Sea
  addGroundedBox(wing, 31.2, 1.35, 1.45, rubbleMatLong, 0.2, 0, -191.8, 0.08, rs);
  addBox(wing, 31.4, 0.16, 1.62, deckSandMat, 0.2, 1.42, -191.8, rs);

  // ---- LEFT 2-STORY NUBIAN ARCHED COURTYARD WING (the-view-hurghada-nubian.jpg!) ----
  const nX = -10.2;
  const nZ = -179.0;
  const nW = 4.6;
  const nH = 5.75;
  const nD = 18.0;
  addGroundedBox(wing, nW - 0.90, nH, nD, nubianStucco, nX - 0.35, 0.32, nZ, 0.08, rs);
  // Dark bronze glazed interior wall recessed cleanly inside 0.44m deep Nubian colonnade loggia
  addBox(wing, 0.16, nH - 0.7, nD - 1.2, M.villaGlassMat, nX + 1.56, 3.05, nZ, null, false, true);
  // True extruded semicircular arched colonnade bays along courtyard-facing +X facade
  const bayW = 3.2;
  const archWallGeo = createArchedWallGeo(bayW, 2.68, 0.42, 1.88, 0.86, 1.56, 12);
  for (let bz = -6.4; bz <= 6.4; bz += bayW) {
    // Ground floor arcade arch bay
    const gBay = addMesh(wing, archWallGeo, nubianStucco, nX + 2.02, 0.34, nZ + bz, rs);
    gBay.rotation.y = Math.PI / 2;
    // Upper floor loggia arch bay + dark wrought-iron railing
    const uBay = addMesh(wing, archWallGeo, nubianStucco, nX + 2.02, 3.02, nZ + bz, rs);
    uBay.rotation.y = Math.PI / 2;
    addGuardrail(wing, nX + 1.98, nZ + bz - 0.88, nX + 1.98, nZ + bz + 0.88, 3.06, 0.68, M.charcoalMat, 'horizontal', rs);
  }
  // Flat Nubian roof parapet slab & plastered Nubian domes seated solidly on roof!
  addBox(wing, nW + 0.25, 0.32, nD + 0.3, nubianStucco, nX + 0.04, nH + 0.46, nZ, rs);
  [-6.4, -2.1, 2.1, 6.4].forEach((dz) => {
    addMesh(wing, new THREE.CylinderGeometry(1.16, 1.24, 0.34, 18), nubianStucco, nX - 0.1, nH + 0.64, nZ + dz, rs);
    addMesh(wing, new THREE.SphereGeometry(1.12, 18, 12, 0, TAU, 0, Math.PI / 2), nubianStucco, nX - 0.1, nH + 0.78, nZ + dz, rs);
  });

  // Thatched conical straw parasols around the Nubian pool edge!
  [[-6.8, -184.0], [-6.8, -187.4], [2.4, -185.4]].forEach(([tx, tz]) => {
    addResortUmbrella(wing, tx, tz, 0.36, thatchMat, M.timberMat, M.sandMat, true, 0.96, rs);
  });

  // ---- RIGHT 4-STORY APRICOT-TERRACOTTA ARCHED HILLSIDE RESIDENCES ----
  const resSpecs = [
    { x: 11.4, z: -175.6, h: 11.6, d: 9.8, floors: 4 },
    { x: 11.0, z: -186.2, h: 9.2, d: 9.2, floors: 3 },
  ];
  resSpecs.forEach(({ x: rx, z: rz, h: rh, d: rd, floors }) => {
    const bGrp = new THREE.Group();
    bGrp.position.set(rx, 0.32, rz);
    const bw = 7.4;

    addGroundedBox(bGrp, bw - 0.26, rh, rd, apricotStucco, 0.13, 0, 0, 0.08, rs);
    const flH = rh / floors;
    const faceArchGeo = createArchedWallGeo(3.0, flH - 0.12, 0.38, 1.85, 0.74, flH * 0.56, 10);

    for (let fl = 0; fl < floors; fl++) {
      const fy = fl * flH;
      // Arched recessed balcony bays along courtyard (-X) & sea (+Z) faces
      [-2.1, 2.1].forEach((oz) => {
        // Glass sits cleanly proud of backing wall (-bw/2 + 0.26) inside deep arched loggia (-bw/2 - 0.16)
        addBox(bGrp, 0.14, flH * 0.78, 2.2, M.villaGlassMat, -bw / 2 + 0.22, fy + flH * 0.45, oz, null, false, true);
        const aW = addMesh(bGrp, faceArchGeo, apricotStucco, -bw / 2 - 0.18, fy, oz, rs);
        aW.rotation.y = Math.PI / 2;
        addGuardrail(bGrp, -bw / 2 - 0.20, oz - 0.88, -bw / 2 - 0.20, oz + 0.88, fy + 0.04, 0.72, M.charcoalMat, 'horizontal', rs);
      });
      // Projecting rust-brown corner balconies with wrought-iron railings!
      [-rd / 2 + 1.0, rd / 2 - 1.0].forEach((bz) => {
        addBox(bGrp, 1.45, 0.24, 2.6, rustBalcMat, -bw / 2 - 0.72, fy + 0.08, bz, rs);
        addBox(bGrp, 0.22, 0.58, 2.6, rustBalcMat, -bw / 2 - 1.35, fy + 0.42, bz, rs);
        addGuardrail(bGrp, -bw / 2 - 1.35, bz - 1.24, -bw / 2 - 1.35, bz + 1.24, fy + 0.70, 0.46, M.charcoalMat, 'horizontal', rs);
      });
      // Decorative 2x2 breeze-block ventilation recess cluster (icon straight from Hurghada photo!)
      [-0.2, 0.2].forEach((dx) => {
        [-0.22, 0.22].forEach((dy) => {
          addBox(bGrp, 0.10, 0.16, 0.16, M.charcoalMat, -bw / 2 + 0.24, fy + flH * 0.54 + dy, dx, null, false, false);
        });
      });
      // Front (+Z) punched windows
      [-1.8, 1.8].forEach((wx) => {
        addBox(bGrp, 1.65, flH * 0.62, 0.16, M.villaGlassMat, wx, fy + flH * 0.48, rd / 2 + 0.05, null, false, true);
      });
    }

    // Rooftop dark timber slat pergola anchored on sturdy corner posts into roof slab!
    addBox(bGrp, bw + 0.35, 0.26, rd + 0.35, apricotStucco, 0, rh + 0.12, 0, rs);
    const pY = rh + 1.46;
    [[-bw / 2 + 0.4, -rd / 2 + 0.6], [-bw / 2 + 0.4, rd / 2 - 0.6], [0.2, -rd / 2 + 0.6], [0.2, rd / 2 - 0.6]].forEach(([px, pz]) => {
      addGroundedBox(bGrp, 0.20, 1.36, 0.20, rustBalcMat, px, rh + 0.20, pz, 0.06, rs);
    });
    for (let s = 0; s < 9; s++) {
      addBox(bGrp, 4.2, 0.12, 0.18, M.timberMat, -bw / 2 + 2.1, pY, -rd / 2 + 0.7 + s * ((rd - 1.4) / 8), rs);
    }

    wing.add(bGrp);
  });

  // ---- SOLID STONE-PIER HILLSIDE PEDESTRIAN FOOTBRIDGE ----
  // Anchored cleanly between Left Nubian roof terrace (x=-8.0, y=6.05) and Right hillside 2nd-floor portal (x=7.6, y=6.05)
  const bZ = -180.6;
  const bY = 6.18;
  // Grounded stone canyon abutment piers embedded cleanly into decks/terraces
  addGroundedBox(wing, 1.5, 6.24, 2.2, rubbleMatShort, -7.8, 0.28, bZ, 0.12, rs);
  addGroundedBox(wing, 1.25, 6.24, 1.9, rubbleMatShort, -0.4, 0.28, bZ, 0.12, rs);
  addGroundedBox(wing, 1.5, 6.24, 2.2, rubbleMatShort, 7.6, 0.28, bZ, 0.12, rs);
  // Subtle raised stone plinth island cradling center pier clearly between both pools
  addGroundedBox(wing, 2.6, 0.26, 3.0, deckSandMat, -0.4, 0.24, bZ, 0.06, rs);
  // Main stone-faced arched bridge deck + terracotta trim
  addBox(wing, 16.8, 0.44, 2.15, apricotStucco, -0.1, bY, bZ, rs);
  addBox(wing, 16.9, 0.16, 2.28, M.sandMat, -0.1, bY + 0.28, bZ, rs);
  // Wrought-iron bridge guardrails on both sides
  addGuardrail(wing, -8.3, bZ + 1.0, 8.1, bZ + 1.0, bY + 0.34, 0.84, M.charcoalMat, 'horizontal', rs);
  addGuardrail(wing, -8.3, bZ - 1.0, 8.1, bZ - 1.0, bY + 0.34, 0.84, M.charcoalMat, 'horizontal', rs);

  // ---- ROYAL-BLUE RESORT UMBRELLAS & WHITE LOUNGERS (seated cleanly on bare sandstone deck!) ----
  const umbConfigs = [
    { x: -5.4, z: -171.4, open: true, rot: 0.4 },
    { x: 3.6, z: -171.6, open: true, rot: -2.4 },
    { x: -5.2, z: -176.2, open: false, rot: 0.2 },
    { x: 3.4, z: -176.4, open: false, rot: -1.8 },
  ];
  umbConfigs.forEach(({ x: ux, z: uz, open, rot }) => {
    addResortUmbrella(wing, ux, uz, 0.36, umbrellaBlue, loungerWhite, M.sandMat, open, 0.94, rs);
    addPoolLounger(wing, ux + (ux < 0 ? 0.95 : -0.95), uz + 0.42, rot, 0.36, loungerWhite, umbrellaBlue, rs);
  });
  addPoolLounger(wing, -2.6, -170.0, 0.1, 0.36, loungerWhite, umbrellaBlue, rs);
  addPoolLounger(wing, -1.6, -170.0, 0.1, 0.36, loungerWhite, umbrellaBlue, rs);

  // ---- SLENDER ITALIAN CYPRESSES & COASTAL PALMS ----
  [[-6.8, -173.4, 0.92], [-6.6, -177.8, 0.85], [5.8, -171.4, 0.86], [6.2, -177.2, 0.90], [2.4, -182.8, 0.78]].forEach(([cx, cz, s]) => {
    addItalianCypress(wing, cx, cz, s, 0.38, M.timberMat, cypressMat, rs);
  });
  safeAddPalm(H, wing, -6.2, -170.4, 0.92, 0.38);
  safeAddPalm(H, wing, 5.4, -174.4, 0.96, 0.38);
  safeAddPalm(H, wing, -16.8, -174.0, 0.88, 0.14);
  safeAddPalm(H, wing, -16.8, -185.0, 0.85, 0.14);
  safeAddPalm(H, wing, 6.2, -188.6, 0.90, 0.36);
}

/* ============================================================================
   PUBLIC MODULE EXPORTS
   ============================================================================ */

export function buildCivicZone2(id, wing, ctx) {
  if (!wing) return;
  if (id === 'hospital') {
    buildHospitalZone2(wing, ctx);
  } else if (id === 'benisuef') {
    buildBeniSuefZone2(wing, ctx);
  } else if (id === 'stoda') {
    buildStodaZone2(wing, ctx);
  } else if (id === 'theview') {
    buildTheViewZone2(wing, ctx);
  }
}

export function buildCivicZone4(id, wing, ctx) {
  if (!wing) return;
  if (id === 'hospital') {
    buildHospitalZone4(wing, ctx);
  } else if (id === 'benisuef') {
    buildBeniSuefZone4(wing, ctx);
  } else if (id === 'stoda') {
    buildStodaZone4(wing, ctx);
  } else if (id === 'theview') {
    buildTheViewZone4(wing, ctx);
  }
}
