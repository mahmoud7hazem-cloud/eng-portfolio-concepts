import * as THREE from 'three';

const Z2 = -96.0;
const Z4 = -182.0;

/* Shared Bureau 58 courtyard elevation datum (local space, ground plane y = 0) */
const PIAZZA_TOP = 0.28;
const EMBED_BASE = -0.08;
const FLOOR_1_BOT = 3.18;
const FLOOR_1_TOP = 3.60;
const FLOOR_2_BOT = 5.95;
const FLOOR_2_TOP = 6.36;
const ROOF_BOT = 8.68;
const ROOF_TOP = 9.10;
const CORE_TOP = 12.45;

/* Shared footprint coordinates (centered at x = 0, relative to center z) */
const LEFT_X0 = -12.20;
const LEFT_X1 = -7.20;
const RIGHT_X0 = 7.20;
const RIGHT_X1 = 12.20;
const WING_FRONT_Z = 5.60;    /* local z offset: -182 + 5.6 = -176.4 */
const WING_BACK_Z = -6.60;    /* -188.6 */
const REAR_BACK_Z = -10.20;   /* -192.2 */
const REAR_CURVE_EDGE_Z = -3.85; /* -185.85 at inner wing corners */
const REAR_CURVE_CORE_Z = -4.75; /* -186.75 beside central core tower */
const CORE_HALF_W = 2.45;
const CORE_FRONT_Z = -0.20;   /* -182.20 */
const CORE_BACK_Z = -7.60;    /* -189.60 */

/* ---------- Utility Helpers ---------- */

function createDummy() {
  return new THREE.Object3D();
}

function addEdgesDisposed(parent, tempGeo, mat, x, y, z, ry = 0) {
  const edges = new THREE.EdgesGeometry(tempGeo);
  tempGeo.dispose();
  const lines = new THREE.LineSegments(edges, mat);
  lines.position.set(x, y, z);
  lines.rotation.y = ry;
  parent.add(lines);
  return lines;
}

function registerIf(helpers, obj) {
  if (helpers && typeof helpers.registerShadow === 'function') {
    helpers.registerShadow(obj);
  }
  return obj;
}

function cloneRepeatTex(tex, rx = 1, ry = 1) {
  if (!tex) return null;
  const c = tex.clone();
  c.wrapS = THREE.RepeatWrapping;
  c.wrapT = THREE.RepeatWrapping;
  c.repeat.set(rx, ry);
  if (tex.colorSpace) c.colorSpace = tex.colorSpace;
  if (tex.anisotropy) c.anisotropy = tex.anisotropy;
  c.needsUpdate = true;
  return c;
}

/**
 * Scales BoxGeometry face UVs into physical meters so one material
 * wraps every wing wall without stretching regardless of box size.
 */
function createMeterUVBox(w, h, d, tileW = 6.0, tileH = 2.55) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (ny > 0.5) {
      uv.setXY(i, (x + w * 0.5) / tileW, (z + d * 0.5) / tileW);
    } else if (nx > 0.5) {
      uv.setXY(i, (z + d * 0.5) / tileW, (y + h * 0.5) / tileH);
    } else {
      uv.setXY(i, (x + w * 0.5) / tileW, (y + h * 0.5) / tileH);
    }
  }
  uv.needsUpdate = true;
  return geo;
}

function sampleConcaveRearZ(x) {
  /* Symmetrical gentle concave sweep from wing inner corner to core flank */
  const ax = Math.abs(x);
  const t = Math.max(0, Math.min(1, (RIGHT_X0 - ax) / (RIGHT_X0 - CORE_HALF_W)));
  const ease = Math.sin(t * Math.PI * 0.5);
  return REAR_CURVE_EDGE_Z + (REAR_CURVE_CORE_Z - REAR_CURVE_EDGE_Z) * ease;
}

function sampleConcaveRearNormal(x) {
  const eps = 0.08;
  const z0 = sampleConcaveRearZ(x - eps);
  const z1 = sampleConcaveRearZ(x + eps);
  const dx = eps * 2;
  const dz = z1 - z0;
  /* Tangent is (dx, dz); outward +Z courtyard normal is (-dz, dx) */
  const len = Math.hypot(dz, dx) || 1;
  return { nx: -dz / len, nz: dx / len, yaw: Math.atan2(-dz, dx) };
}

/**
 * Builds an extruded horizontal floor slab matching a concave rear bay footprint.
 */
function createCurvedBaySlabGeo(x0, x1, backZ, thickness, segs = 12) {
  const shape = new THREE.Shape();
  /* Note: rotateX(-PI/2) maps (x, y) -> (x, 0, -y), so use y = -z */
  shape.moveTo(x0, -backZ);
  shape.lineTo(x1, -backZ);
  for (let i = segs; i >= 0; i--) {
    const t = i / segs;
    const x = x0 + (x1 - x0) * t;
    shape.lineTo(x, -sampleConcaveRearZ(x));
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
  geo.rotateX(-Math.PI / 2);
  /* Shift so bottom rests at local y = 0, top at local y = thickness */
  return geo;
}

/**
 * Builds an undistorted arc-length UV curved vertical wall strip facing +Z.
 */
function createCurvedWallStripGeo(x0, x1, yBot, yTop, zInset = 0, tileW = 6.0, v0 = 0, v1 = 1, segs = 14) {
  const positions = [];
  const uvs = [];
  const indices = [];
  let s = 0;
  let prevX = x0;
  let prevZ = sampleConcaveRearZ(x0) - zInset;

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const x = x0 + (x1 - x0) * t;
    const z = sampleConcaveRearZ(x) - zInset;
    if (i > 0) s += Math.hypot(x - prevX, z - prevZ);
    prevX = x;
    prevZ = z;
    const u = s / tileW;
    positions.push(x, yBot, z, x, yTop, z);
    uvs.push(u, v0, u, v1);
  }
  for (let i = 0; i < segs; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    /* CCW winding facing +Z toward courtyard */
    indices.push(a, c, d, a, d, b);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Scales BoxGeometry side UVs to a specific [v0, v1] vertical band of a stacked
 * facade texture so Floor 1 and Floor 2 each display a distinct full-height barcode row.
 */
function createStoryBarcodeBox(w, h, d, tileW = 6.2, v0 = 0.01, v1 = 0.425) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (ny > 0.5) {
      uv.setXY(i, 0.05, 0.02);
    } else {
      const uCoord = nx > 0.5 ? (z + d * 0.5) / tileW : (x + w * 0.5) / tileW;
      const tY = (y + h * 0.5) / h;
      uv.setXY(i, uCoord, v0 + (v1 - v0) * tY);
    }
  }
  uv.needsUpdate = true;
  return geo;
}

/**
 * Builds a single feathered arched cycad palm frond BufferGeometry with
 * vertex colors (dark olive crown base -> fresh palm green -> sunlit chartreuse tip)
 * so 1 InstancedMesh renders thousands of crisp leaflets at minimal draw calls.
 */
function createCycadFrondGeo() {
  const positions = [];
  const colors = [];
  const indices = [];

  const pushTri = (ax, ay, az, bx, by, bz, cx, cy, cz, c0, c1, c2) => {
    const base = positions.length / 3;
    positions.push(ax, ay, az, bx, by, bz, cx, cy, cz);
    colors.push(
      c0[0], c0[1], c0[2],
      c1[0], c1[1], c1[2],
      c2[0], c2[1], c2[2]
    );
    indices.push(base, base + 1, base + 2);
  };

  const stemBase = [0.16, 0.24, 0.11];
  const leafMid = [0.23, 0.40, 0.14];
  const leafTip = [0.40, 0.56, 0.19];
  const leafDark = [0.14, 0.28, 0.10];

  const len = 0.96;
  const pairs = 9;
  for (let i = 0; i < pairs; i++) {
    const t0 = i / pairs;
    const t1 = (i + 1) / pairs;
    /* Graceful arching rachis along +Z with gentle upward lift then soft droop */
    const z0 = t0 * len;
    const y0 = Math.sin(t0 * Math.PI * 0.78) * 0.22 - t0 * t0 * 0.08;
    const z1 = t1 * len;
    const y1 = Math.sin(t1 * Math.PI * 0.78) * 0.22 - t1 * t1 * 0.08;

    /* Central narrow rachis spine segment */
    const rw = 0.014 * (1 - t0 * 0.55);
    pushTri(-rw, y0, z0, rw, y0, z0, 0, y1, z1, stemBase, stemBase, leafMid);

    /* Left & right angled pinnate needle-leaflets in a realistic V-trough */
    const env = Math.sin(Math.pow(Math.max(t0, 0.08), 0.72) * Math.PI * 0.92);
    const bladeLen = 0.14 + 0.19 * env;
    const bladeLift = 0.06 + 0.05 * env;
    const forward = 0.11 + 0.05 * t0;
    const bw = 0.022 * (0.7 + 0.35 * env);

    const cInner = t0 < 0.35 ? leafDark : leafMid;
    const cTip = [
      leafMid[0] + (leafTip[0] - leafMid[0]) * t0,
      leafMid[1] + (leafTip[1] - leafMid[1]) * t0,
      leafMid[2] + (leafTip[2] - leafMid[2]) * t0,
    ];

    /* Right leaflet */
    pushTri(
      0.004, y0, z0,
      0.004, y0, z0 + bw * 1.4,
      bladeLen, y0 + bladeLift, z0 + forward,
      cInner, cInner, cTip
    );
    /* Left leaflet */
    pushTri(
      -0.004, y0, z0 + bw * 1.4,
      -0.004, y0, z0,
      -bladeLen, y0 + bladeLift, z0 + forward,
      cInner, cInner, cTip
    );
  }

  /* Terminal crown tip spear */
  const zEnd = len;
  const yEnd = Math.sin(Math.PI * 0.78) * 0.22 - 0.08;
  pushTri(-0.022, yEnd, zEnd - 0.06, 0.022, yEnd, zEnd - 0.06, 0, yEnd - 0.02, zEnd + 0.12, leafMid, leafMid, leafTip);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Helper to collect instanced box segments (railings, mullions, struts, slats)
 * so thousands of crisp architectural elements compile into just 1 draw call per material.
 */
function createBoxCollector() {
  const items = [];
  return {
    add(x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0, colorHex = null) {
      items.push({ x, y, z, sx, sy, sz, rx, ry, rz, colorHex });
    },
    build(parent, mat, { castShadow = true, receiveShadow = true, helpers = null, useColors = false } = {}) {
      if (items.length === 0) return null;
      const geo = new THREE.BoxGeometry(1, 1, 1);
      const inst = new THREE.InstancedMesh(geo, mat, items.length);
      const dummy = createDummy();
      const tmpColor = useColors ? new THREE.Color() : null;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        dummy.position.set(it.x, it.y, it.z);
        dummy.rotation.set(it.rx, it.ry, it.rz);
        dummy.scale.set(it.sx, it.sy, it.sz);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
        if (useColors && it.colorHex !== null) {
          tmpColor.setHex(it.colorHex);
          inst.setColorAt(i, tmpColor);
        }
      }
      inst.instanceMatrix.needsUpdate = true;
      if (useColors && inst.instanceColor) inst.instanceColor.needsUpdate = true;
      inst.castShadow = castShadow;
      inst.receiveShadow = receiveShadow;
      inst.computeBoundingSphere();
      if (helpers && (castShadow || receiveShadow)) registerIf(helpers, inst);
      parent.add(inst);
      return inst;
    },
  };
}

function addRailingRun(pickets, rails, x0, z0, x1, z1, yDeck, height = 0.86, spacing = 0.19) {
  const dx = x1 - x0;
  const dz = z1 - z0;
  const len = Math.hypot(dx, dz);
  if (len < 0.12) return;
  const yaw = Math.atan2(dx, dz); /* local +Z runs along segment */
  const ry = Math.atan2(dx, dz);
  const mx = (x0 + x1) * 0.5;
  const mz = (z0 + z1) * 0.5;

  /* Bottom shoe slightly embedded into slab (-0.02) + top handrail */
  rails.add(mx, yDeck + 0.04, mz, 0.042, 0.055, len + 0.04, 0, ry, 0);
  rails.add(mx, yDeck + height, mz, 0.056, 0.042, len + 0.05, 0, ry, 0);

  /* End & intermediate structural posts */
  const postCount = Math.max(2, Math.round(len / 1.95) + 1);
  for (let i = 0; i < postCount; i++) {
    const t = i / (postCount - 1);
    const px = x0 + dx * t;
    const pz = z0 + dz * t;
    rails.add(px, yDeck + height * 0.5 - 0.015, pz, 0.048, height + 0.04, 0.048, 0, yaw, 0);
  }

  /* Evenly spaced slender vertical pickets */
  const count = Math.max(2, Math.floor(len / spacing));
  for (let i = 1; i < count; i++) {
    const t = i / count;
    const px = x0 + dx * t;
    const pz = z0 + dz * t;
    pickets.add(px, yDeck + height * 0.5 + 0.01, pz, 0.018, height - 0.05, 0.018, 0, yaw, 0);
  }
}

function addCylinderBetween(parent, p0, p1, rTop, rBot, mat, segs = 8) {
  const dir = new THREE.Vector3().subVectors(p1, p0);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(rTop, rBot, len, segs);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.addVectors(p0, p1).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  parent.add(mesh);
  return mesh;
}

function createMaterialSet(ctx) {
  const m = ctx.mats;
  const maps = ctx.archMaps || {};

  const mark = (mat) => {
    mat.userData = mat.userData || {};
    mat.userData.wireSwitchable = true;
    return mat;
  };

  /* 1. Checkered mosaic stone piazza */
  const piazzaMat = maps.piazzaTileMap
    ? mark(new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: cloneRepeatTex(maps.piazzaTileMap, 6.2, 5.4),
        bumpMap: cloneRepeatTex(maps.piazzaTileBump, 6.2, 5.4),
        bumpScale: 0.035,
        roughness: 0.56,
        metalness: 0.08,
      }))
    : m.stoneMat;

  /* 2. Signature staggered barcode facade (meter-scaled via UVs on geometry) */
  const facadeMat = maps.bureau58FacadeMap
    ? mark(new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: cloneRepeatTex(maps.bureau58FacadeMap, 1, 1),
        roughnessMap: cloneRepeatTex(maps.bureau58FacadeRough, 1, 1),
        bumpMap: cloneRepeatTex(maps.bureau58FacadeBump, 1, 1),
        bumpScale: 0.045,
        roughness: 1.0,
        metalness: 0.24,
      }))
    : m.charcoalMat;

  /* 3. Staggered panel entrance core tower */
  const coreMat = maps.bureau58CoreMap
    ? mark(new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: cloneRepeatTex(maps.bureau58CoreMap, 1, 1),
        bumpMap: cloneRepeatTex(maps.bureau58CoreBump, 1, 1),
        bumpScale: 0.03,
        roughness: 0.62,
        metalness: 0.18,
      }))
    : m.whiteCladMat;

  /* 4. Architectural "BUREAU 58" entrance plaque */
  const plaqueMat = maps.bureau58PlaqueMap
    ? mark(new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: maps.bureau58PlaqueMap,
        roughness: 0.48,
        metalness: 0.35,
      }))
    : m.darkGraniteMat;

  /* 5. Satin aluminum fins & fascia trim (matches real Bureau 58 light silver-grey) */
  const alumMat = mark(new THREE.MeshStandardMaterial({
    color: 0xc2c6cc,
    roughness: 0.38,
    metalness: 0.44,
  }));

  /* 6. Deep recessed bronze storefront glazing */
  const storefrontGlassMat = mark(new THREE.MeshStandardMaterial({
    color: 0x161b22,
    roughness: 0.14,
    metalness: 0.78,
  }));

  /* 7. Pale raked gravel, cream inlay court, planter bowl glaze, soil */
  const gravelMat = mark(new THREE.MeshStandardMaterial({
    color: 0xbbb6ac,
    roughness: 0.96,
    metalness: 0.02,
  }));
  const creamStoneMat = mark(new THREE.MeshStandardMaterial({
    color: 0xcfc9bd,
    roughness: 0.66,
    metalness: 0.04,
  }));
  const bowlMat = mark(new THREE.MeshStandardMaterial({
    color: 0x26292e,
    roughness: 0.34,
    metalness: 0.24,
  }));
  const soilMat = mark(new THREE.MeshStandardMaterial({
    color: 0x2b231d,
    roughness: 0.98,
    metalness: 0.0,
  }));
  const reliefPanelMat = mark(new THREE.MeshStandardMaterial({
    color: 0xffffff, /* driven per-instance via setColorAt */
    roughness: 0.54,
    metalness: 0.22,
  }));
  const cycadMat = mark(new THREE.MeshStandardMaterial({
    color: 0xffffff, /* driven by vertex colors */
    vertexColors: true,
    roughness: 0.68,
    metalness: 0.04,
    side: THREE.DoubleSide,
  }));
  const dishMat = mark(new THREE.MeshStandardMaterial({
    color: 0xd9dce0,
    roughness: 0.44,
    metalness: 0.26,
  }));
  const beaconMat = m.beaconMat || new THREE.MeshBasicMaterial({ color: 0xff4c4c });
  const awningGlassMat = mark(new THREE.MeshStandardMaterial({
    color: 0x2a3b52,
    roughness: 0.14,
    metalness: 0.72,
  }));

  return {
    piazzaMat,
    facadeMat,
    coreMat,
    plaqueMat,
    alumMat,
    storefrontGlassMat,
    gravelMat,
    creamStoneMat,
    bowlMat,
    soilMat,
    reliefPanelMat,
    cycadMat,
    dishMat,
    beaconMat,
    awningGlassMat,
    darkMetalMat: m.charcoalMat,
    basaltMat: m.darkGraniteMat || m.charcoalMat,
    bronzeMat: m.bronzeMat || m.charcoalMat,
    concreteMat: m.concreteMat,
    podiumMat: m.podiumMat,
    stoneMat: m.stoneMat,
    whiteCladMat: m.whiteCladMat,
    steelMat: m.steelMat,
    timberMat: m.timberMat,
    warmGlowMat: m.warmGlowMat,
    worklightMat: m.worklightMat,
    parkMat: m.parkMat,
    foliageMat: m.foliageMat,
  };
}

/* ============================================================================
 * ZONE 2 (z = -96): GROUNDED U-SHAPED CONCRETE STRUCTURAL STAGE
 * ============================================================================ */
export function buildBureau58Zone2(wing, ctx) {
  const m = ctx.mats;
  const lm = ctx.lineMats;
  const helpers = ctx.helpers || {};
  const g = new THREE.Group();
  g.name = 'bureau58-zone2';
  g.position.set(0, 0, Z2);

  /* Grounded foundation mat matching true U-shaped footprint (embedded -0.08..0.24) */
  const z2Podium = createBoxCollector();
  const z2Concrete = createBoxCollector();
  z2Podium.add(-9.7, 0.08, -0.5, 5.8, 0.32, 13.0);
  z2Podium.add(9.7, 0.08, -0.5, 5.8, 0.32, 13.0);
  z2Podium.add(0, 0.08, -7.0, 25.2, 0.32, 7.2);
  z2Podium.add(0, 0.10, -3.9, 5.9, 0.36, 8.2);

  const shoringCollector = createBoxCollector();
  const railCollector = createBoxCollector();

  const floorLevels = [3.35, 6.10, 8.85];
  const baseY = 0.24;

  const addGridCols = (xs, zs, topY, size = 0.38) => {
    const h = topY - baseY + 0.04;
    xs.forEach((x) => {
      zs.forEach((z) => {
        z2Concrete.add(x, baseY + h * 0.5 - 0.02, z, size, h, size);
      });
    });
  };

  /* Left wing structural frame + slabs */
  addGridCols([-11.9, -9.7, -7.5], [5.2, 2.2, -0.8, -3.8, -6.2], 8.95);
  floorLevels.forEach((fy, idx) => {
    z2Concrete.add(-9.7, fy, -0.5, 5.0, 0.26, 12.2);
    addEdgesDisposed(g, new THREE.BoxGeometry(5.05, 0.28, 12.25), lm.edgeMat, -9.7, fy, -0.5);

    /* Construction safety perimeter rails on exposed edges */
    if (idx >= 1) {
      railCollector.add(-7.28, fy + 0.62, -0.5, 0.05, 0.05, 12.1);
      railCollector.add(-7.28, fy + 1.04, -0.5, 0.05, 0.05, 12.1);
      railCollector.add(-9.7, fy + 1.04, 5.52, 4.9, 0.05, 0.05);
      for (let pz = -6.2; pz <= 5.4; pz += 2.3) {
        railCollector.add(-7.28, fy + 0.56, pz, 0.05, 1.0, 0.05);
      }
    }
    if (idx < 2) {
      const wl = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.07, 0.12), m.worklightMat);
      wl.position.set(-9.7, fy - 0.16, 4.9);
      g.add(wl);
    }
  });

  /* Right open-loggia wing structural frame + slabs */
  addGridCols([7.5, 9.7, 11.9], [5.2, 2.2, -0.8, -3.8, -6.2], 8.95, 0.42);
  floorLevels.forEach((fy, idx) => {
    z2Concrete.add(9.7, fy, -0.4, 5.0, 0.26, 12.4);
    addEdgesDisposed(g, new THREE.BoxGeometry(5.05, 0.28, 12.45), lm.edgeMat, 9.7, fy, -0.4);
    if (idx >= 1) {
      railCollector.add(7.28, fy + 0.62, -0.4, 0.05, 0.05, 12.3);
      railCollector.add(7.28, fy + 1.04, -0.4, 0.05, 0.05, 12.3);
      railCollector.add(9.7, fy + 1.04, 5.72, 4.9, 0.05, 0.05);
      for (let pz = -6.2; pz <= 5.5; pz += 2.3) {
        railCollector.add(7.28, fy + 0.56, pz, 0.05, 1.0, 0.05);
      }
    }
    if (idx < 2) {
      const wl = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.07, 0.12), m.worklightMat);
      wl.position.set(9.7, fy - 0.16, 5.0);
      g.add(wl);
    }
  });

  /* Rear curved connecting structural bays */
  [-5.6, -4.0, 4.0, 5.6].forEach((rx) => {
    const rz = sampleConcaveRearZ(rx);
    addGridCols([rx], [rz - 0.25, -7.2, -9.9], 8.95, 0.36);
  });
  floorLevels.forEach((fy) => {
    [[-7.25, -2.4], [2.4, 7.25]].forEach(([bx0, bx1]) => {
      const curvedSlab = new THREE.Mesh(createCurvedBaySlabGeo(bx0, bx1, REAR_BACK_Z, 0.26, 10), m.concreteMat);
      curvedSlab.position.y = fy - 0.13;
      registerIf(helpers, curvedSlab);
      g.add(curvedSlab);
    });
    z2Concrete.add(0, fy, -8.8, 24.4, 0.26, 2.8);
  });

  /* Central taller shear-wall concrete core tower (y = 0.24..12.40) */
  const coreH = 12.16;
  z2Concrete.add(-2.24, baseY + coreH * 0.5, -3.9, 0.42, coreH, 7.4);
  z2Concrete.add(2.24, baseY + coreH * 0.5, -3.9, 0.42, coreH, 7.4);
  z2Concrete.add(0, baseY + coreH * 0.5, -7.38, 4.9, coreH, 0.44);
  z2Concrete.add(0, baseY + 3.35 + (coreH - 3.35) * 0.5, -0.41, 4.9, coreH - 3.35, 0.42);
  z2Concrete.add(-1.86, baseY + 1.675, -0.41, 1.18, 3.35, 0.42);
  z2Concrete.add(1.86, baseY + 1.675, -0.41, 1.18, 3.35, 0.42);
  z2Concrete.add(0, 12.25, -3.9, 5.05, 0.34, 7.55);
  addEdgesDisposed(g, new THREE.BoxGeometry(5.1, coreH + 0.08, 7.6), lm.accentMat, 0, baseY + coreH * 0.5, -3.9);

  /* Interior core slab ledges + formwork rebar starter bars at roof */
  [3.35, 6.10, 8.85].forEach((fy) => {
    z2Concrete.add(0, fy, -4.0, 4.2, 0.24, 6.6);
  });
  [[-1.9, -1.2], [1.9, -1.2], [-1.9, -6.5], [1.9, -6.5]].forEach(([rx, rz]) => {
    for (let k = -1; k <= 1; k++) {
      shoringCollector.add(rx + k * 0.14, 12.82, rz, 0.032, 0.92, 0.032);
    }
  });

  /* Temporary steel shoring props under ground-to-1st and 1st-to-2nd slabs */
  const propH1 = floorLevels[0] - 0.13 - baseY;
  [[-10.8, 3.8], [-8.6, 3.8], [-10.8, 0.6], [-8.6, 0.6], [8.6, 3.8], [10.8, 3.8], [8.6, 0.6], [10.8, 0.6]].forEach(([px, pz]) => {
    shoringCollector.add(px, baseY + propH1 * 0.5, pz, 0.075, propH1, 0.075);
    shoringCollector.add(px, baseY + 0.025, pz, 0.24, 0.05, 0.24);
    shoringCollector.add(px, floorLevels[0] - 0.15, pz, 0.24, 0.05, 0.24);
  });
  const propH2 = floorLevels[1] - floorLevels[0] - 0.26;
  [[-8.5, 4.4], [-10.9, 2.0], [8.5, 4.4], [10.9, 2.0]].forEach(([px, pz]) => {
    shoringCollector.add(px, floorLevels[0] + 0.13 + propH2 * 0.5, pz, 0.075, propH2, 0.075);
  });

  /* Formwork datum perimeter coping strips around core roof (concrete center stays open) */
  railCollector.add(0, 12.48, -0.195, 5.16, 0.12, 0.14);
  railCollector.add(0, 12.48, -7.605, 5.16, 0.12, 0.14);
  railCollector.add(-2.51, 12.48, -3.9, 0.14, 0.12, 7.55);
  railCollector.add(2.51, 12.48, -3.9, 0.14, 0.12, 7.55);

  z2Podium.build(g, m.podiumMat, { castShadow: true, receiveShadow: true, helpers });
  z2Concrete.build(g, m.concreteMat, { castShadow: true, receiveShadow: true, helpers });
  shoringCollector.build(g, m.steelMat, { castShadow: true, receiveShadow: false, helpers });
  railCollector.build(g, lm.accentMat, { castShadow: false, receiveShadow: false });

  wing.add(g);
  return g;
}

/* ============================================================================
 * ZONE 4 (z = -182): PHOTO-FORENSIC GROUNDED BUREAU 58 MASTERWORK
 * ============================================================================ */
export function buildBureau58Zone4(wing, ctx) {
  const helpers = ctx.helpers || {};
  const ms = createMaterialSet(ctx);

  const g = new THREE.Group();
  g.name = 'bureau58-zone4';
  g.position.set(0, 0, Z4);

  /* Instanced collectors across the entire ensemble for ultra-lean draw calls */
  const fins = createBoxCollector();
  const mullions = createBoxCollector();
  const pickets = createBoxCollector();
  const rails = createBoxCollector();
  const reliefPanels = createBoxCollector();
  const mastStruts = createBoxCollector();
  const benchSlats = createBoxCollector();
  const benchBases = createBoxCollector();
  const loggiaCols = createBoxCollector();
  const arcadePiers = createBoxCollector();
  const soffitLights = createBoxCollector();
  const basaltBoxes = createBoxCollector();
  const darkMetalBoxes = createBoxCollector();
  const alumBoxes = createBoxCollector();
  const steelBoxes = createBoxCollector();
  const soilBoxes = createBoxCollector();
  const awningBoxes = createBoxCollector();
  const glassCores = createBoxCollector();

  /* ==================== 1. CHECKERED MOSAIC STONE PIAZZA ==================== */
  const piazzaW = 27.6;
  const piazzaD = 23.6;
  const piazza = new THREE.Mesh(new THREE.BoxGeometry(piazzaW, 0.36, piazzaD), ms.piazzaMat);
  piazza.position.set(0, 0.10, 0.0); /* spans y = -0.08..0.28, z = -193.8..-170.2 */
  registerIf(helpers, piazza);
  g.add(piazza);

  /* Honed dark-basalt perimeter curbs wrapping Left, Right, Rear edges */
  basaltBoxes.add(-piazzaW * 0.5 - 0.02, 0.125, 0, 0.30, 0.41, piazzaD + 0.30);
  basaltBoxes.add(piazzaW * 0.5 + 0.02, 0.125, 0, 0.30, 0.41, piazzaD + 0.30);
  basaltBoxes.add(0, 0.125, -piazzaD * 0.5 - 0.02, piazzaW + 0.34, 0.41, 0.30);

  /* Cream stone center court inlay echoing Bureau 58's courtyard focal square */
  basaltBoxes.add(0.35, PIAZZA_TOP - 0.016, 4.1, 8.6, 0.06, 7.6);
  const courtInlay = new THREE.Mesh(new THREE.BoxGeometry(7.9, 0.066, 6.9), ms.creamStoneMat);
  courtInlay.position.set(0.35, PIAZZA_TOP - 0.016, 4.1);
  courtInlay.receiveShadow = true;
  g.add(courtInlay);

  /* Stepped front entry apron descending smoothly to ground plane y = 0 */
  const apron1 = new THREE.Mesh(new THREE.BoxGeometry(25.4, 0.21, 0.90), ms.creamStoneMat);
  apron1.position.set(0, 0.045, 12.22); /* y = -0.06..0.15 */
  basaltBoxes.add(0, 0.00, 12.92, 25.8, 0.12, 0.72); /* y = -0.06..0.06 */
  registerIf(helpers, apron1);
  g.add(apron1);

  /* Subtle recessed step-edge warm architectural LED lighting */
  soffitLights.add(0, 0.23, 11.81, 18.0, 0.03, 0.04);
  soffitLights.add(0, 0.10, 12.68, 18.0, 0.03, 0.04);

  /* ==================== 2. CRESCENT GRAVEL PLANTER + 5 CYCAD BOWLS ==================== */
  const buildCrescentPlanter = () => {
    const outerPts = [
      new THREE.Vector2(-8.1, -9.85),
      new THREE.Vector2(-6.7, -10.45),
      new THREE.Vector2(-4.4, -10.65),
      new THREE.Vector2(-2.0, -10.25),
      new THREE.Vector2(-0.1, -9.35),
      new THREE.Vector2(0.15, -8.55),
      new THREE.Vector2(-1.3, -7.85),
      new THREE.Vector2(-3.8, -7.35),
      new THREE.Vector2(-6.1, -7.75),
      new THREE.Vector2(-7.8, -8.65),
    ];
    const outerCurve = new THREE.SplineCurve(outerPts);
    const outerSample = outerCurve.getPoints(48);

    const cx = -4.0;
    const cy = -9.05;
    const innerSample = outerSample.map((p) => {
      const dx = p.x - cx;
      const dy = p.y - cy;
      const l = Math.hypot(dx, dy) || 1;
      return new THREE.Vector2(p.x - (dx / l) * 0.22, p.y - (dy / l) * 0.22);
    });

    /* Basalt curved outer curb ring (seated y = 0.24..0.46) */
    const curbShape = new THREE.Shape(outerSample);
    curbShape.closePath();
    const curbHole = new THREE.Path(innerSample.slice().reverse());
    curbHole.closePath();
    curbShape.holes.push(curbHole);
    const curbGeo = new THREE.ExtrudeGeometry(curbShape, { depth: 0.22, bevelEnabled: false });
    curbGeo.rotateX(-Math.PI / 2);
    const curbMesh = new THREE.Mesh(curbGeo, ms.basaltMat);
    curbMesh.position.y = PIAZZA_TOP - 0.04;
    registerIf(helpers, curbMesh);
    g.add(curbMesh);

    /* Pale raked gravel bed inside curb (seated y = 0.24..0.41) */
    const gravelShape = new THREE.Shape(innerSample);
    gravelShape.closePath();
    const gravelGeo = new THREE.ExtrudeGeometry(gravelShape, { depth: 0.17, bevelEnabled: false });
    gravelGeo.rotateX(-Math.PI / 2);
    const gravelMesh = new THREE.Mesh(gravelGeo, ms.gravelMat);
    gravelMesh.position.y = PIAZZA_TOP - 0.04;
    gravelMesh.receiveShadow = true;
    g.add(gravelMesh);

    /* Oblate ribbed charcoal spherical planter bowl profile (LatheGeometry with solid base foot) */
    const bowlProfile = [
      new THREE.Vector2(0.00, 0.00),
      new THREE.Vector2(0.28, 0.00),
      new THREE.Vector2(0.30, 0.06),
      new THREE.Vector2(0.42, 0.16),
      new THREE.Vector2(0.49, 0.27),
      new THREE.Vector2(0.50, 0.31),
      new THREE.Vector2(0.48, 0.34),
      new THREE.Vector2(0.49, 0.39),
      new THREE.Vector2(0.45, 0.49),
      new THREE.Vector2(0.39, 0.56),
      new THREE.Vector2(0.36, 0.56),
      new THREE.Vector2(0.34, 0.48),
      new THREE.Vector2(0.00, 0.48),
    ];
    const bowlGeo = new THREE.LatheGeometry(bowlProfile, 26);
    const soilGeo = new THREE.CylinderGeometry(0.36, 0.34, 0.08, 18);
    const trunkGeo = new THREE.CylinderGeometry(0.075, 0.115, 0.24, 9);
    const frondGeo = createCycadFrondGeo();

    /* Exact placement inside crescent island (world z = -182 + lz ≈ -173) */
    const mainBowls = [
      { x: -6.7, z: 9.05, s: 0.88, rot: 0.4 },
      { x: -5.2, z: 8.20, s: 1.06, rot: 1.2 },
      { x: -3.6, z: 8.95, s: 1.02, rot: 2.3 },
      { x: -2.0, z: 9.35, s: 0.94, rot: 0.9 },
      { x: -0.7, z: 8.55, s: 0.82, rot: 1.8 },
    ];

    const frondTransforms = [];
    const dummy = createDummy();
    const GRAVEL_TOP = PIAZZA_TOP + 0.13;

    const bowlInst = new THREE.InstancedMesh(bowlGeo, ms.bowlMat, mainBowls.length);
    const soilInst = new THREE.InstancedMesh(soilGeo, ms.soilMat, mainBowls.length);
    const trunkInst = new THREE.InstancedMesh(trunkGeo, ms.timberMat, mainBowls.length);

    mainBowls.forEach((b, bIdx) => {
      const baseY = GRAVEL_TOP - 0.07; /* firmly embedded into gravel */
      dummy.position.set(b.x, baseY, b.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(b.s, b.s * 0.96, b.s);
      dummy.updateMatrix();
      bowlInst.setMatrixAt(bIdx, dummy.matrix);

      const soilTopY = baseY + 0.51 * b.s * 0.96;
      dummy.position.set(b.x, soilTopY - 0.04, b.z);
      dummy.scale.setScalar(b.s);
      dummy.updateMatrix();
      soilInst.setMatrixAt(bIdx, dummy.matrix);

      dummy.position.set(b.x, soilTopY + 0.06 * b.s, b.z);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(bIdx, dummy.matrix);

      /* 3 spiral rosette tiers of arched pinnate fronds per cycad */
      const crownY = soilTopY + 0.15 * b.s;
      const tiers = [
        { count: 7, pitch: -0.88, scale: 0.72 * b.s, offset: 0.0 },
        { count: 9, pitch: -0.52, scale: 0.96 * b.s, offset: 0.35 },
        { count: 8, pitch: -0.22, scale: 1.06 * b.s, offset: 0.72 },
      ];
      tiers.forEach((tier, tIdx) => {
        for (let i = 0; i < tier.count; i++) {
          const az = b.rot + tier.offset + (i / tier.count) * Math.PI * 2 + (bIdx * 0.21);
          const jitter = Math.sin(i * 3.7 + bIdx * 1.9 + tIdx) * 0.06;
          dummy.position.set(b.x, crownY, b.z);
          dummy.rotation.set(0, az, 0);
          dummy.rotateX(tier.pitch + jitter);
          dummy.scale.set(tier.scale * 0.95, tier.scale, tier.scale * (0.94 + Math.abs(jitter)));
          dummy.updateMatrix();
          frondTransforms.push(dummy.matrix.clone());
        }
      });
    });

    [bowlInst, soilInst, trunkInst].forEach((inst) => {
      inst.instanceMatrix.needsUpdate = true;
      inst.computeBoundingSphere();
    });
    registerIf(helpers, bowlInst);
    g.add(bowlInst, soilInst, trunkInst);

    /* InstancedMesh for ALL 120 cycad fronds (thousands of leaflets in 1 draw call!) */
    const frondInst = new THREE.InstancedMesh(frondGeo, ms.cycadMat, frondTransforms.length);
    for (let i = 0; i < frondTransforms.length; i++) {
      frondInst.setMatrixAt(i, frondTransforms[i]);
    }
    frondInst.instanceMatrix.needsUpdate = true;
    frondInst.castShadow = true;
    frondInst.receiveShadow = true;
    frondInst.computeBoundingSphere();
    registerIf(helpers, frondInst);
    g.add(frondInst);

    /* 4 small nested stone accent bowls tucked inside the gravel bed (photo A detail) */
    const miniBowls = [
      { x: -6.0, z: 9.48, s: 0.48 },
      { x: -4.4, z: 9.62, s: 0.44 },
      { x: -2.85, z: 8.35, s: 0.46 },
      { x: -1.45, z: 8.48, s: 0.42 },
    ];
    const miniBowlInst = new THREE.InstancedMesh(bowlGeo, ms.stoneMat, miniBowls.length);
    const tuftGeo = new THREE.IcosahedronGeometry(0.24, 1);
    const tuftInst = new THREE.InstancedMesh(tuftGeo, ms.foliageMat, miniBowls.length * 3);
    let tIdx = 0;
    miniBowls.forEach((mb, idx) => {
      dummy.position.set(mb.x, GRAVEL_TOP - 0.05, mb.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(mb.s, mb.s * 0.85, mb.s);
      dummy.updateMatrix();
      miniBowlInst.setMatrixAt(idx, dummy.matrix);

      for (let k = 0; k < 3; k++) {
        const a = idx * 1.4 + k * 2.1;
        dummy.position.set(
          mb.x + Math.cos(a) * 0.08 * mb.s,
          GRAVEL_TOP + 0.24 * mb.s + (k === 0 ? 0.04 : 0),
          mb.z + Math.sin(a) * 0.08 * mb.s
        );
        dummy.rotation.set(k * 0.4, a, k * 0.3);
        dummy.scale.set(0.68 * mb.s, 0.56 * mb.s, 0.68 * mb.s);
        dummy.updateMatrix();
        tuftInst.setMatrixAt(tIdx++, dummy.matrix);
      }
    });
    miniBowlInst.instanceMatrix.needsUpdate = true;
    miniBowlInst.computeBoundingSphere();
    registerIf(helpers, miniBowlInst);
    tuftInst.instanceMatrix.needsUpdate = true;
    tuftInst.castShadow = true;
    tuftInst.receiveShadow = true;
    tuftInst.computeBoundingSphere();
    g.add(miniBowlInst, tuftInst);
  };
  buildCrescentPlanter();

  /* Helper for placing barcode relief fins along a straight facade face */
  const addBarcodeFinsLine = (x0, z0, x1, z1, yBot, yTop, normalX, normalZ, step = 1.08, seed = 0) => {
    const dx = x1 - x0;
    const dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    const ry = Math.atan2(normalX, normalZ);
    const h = yTop - yBot;
    const yc = (yBot + yTop) * 0.5;
    let dist = 0.55;
    let i = 0;
    while (dist < len - 0.35) {
      const t = dist / len;
      const px = x0 + dx * t + normalX * 0.075;
      const pz = z0 + dz * t + normalZ * 0.075;
      const width = (i + seed) % 3 === 0 ? 0.14 : 0.08;
      fins.add(px, yc, pz, width, h, 0.15, 0, ry, 0);
      dist += step * (0.72 + ((i * 7 + seed * 3) % 5) * 0.15);
      i++;
    }
  };

  /* Helper for instanced glass mullions along a ground/loggia storefront */
  const addMullionsLine = (x0, z0, x1, z1, yBot, yTop, spacing = 1.25, normalX = 0, normalZ = 1) => {
    const dx = x1 - x0;
    const dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    const ry = Math.atan2(normalX, normalZ);
    const count = Math.max(2, Math.round(len / spacing));
    const h = yTop - yBot;
    const yc = (yBot + yTop) * 0.5;
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      mullions.add(x0 + dx * t + normalX * 0.04, yc, z0 + dz * t + normalZ * 0.04, 0.055, h, 0.09, 0, ry, 0);
    }
    /* Mid horizontal transom bar */
    mullions.add((x0 + x1) * 0.5 + normalX * 0.04, yBot + h * 0.72, (z0 + z1) * 0.5 + normalZ * 0.04, len, 0.055, 0.09, 0, ry, 0);
  };

  /* ==================== 3. LEFT FACADE WING (STEPPED G+2 BARCODE) ==================== */
  const lwW = LEFT_X1 - LEFT_X0;   /* 5.0m */
  const lwD = WING_FRONT_Z - WING_BACK_Z; /* 12.2m */
  const lwCx = (LEFT_X0 + LEFT_X1) * 0.5; /* -9.7 */
  const lwCz = (WING_FRONT_Z + WING_BACK_Z) * 0.5; /* -0.5 */

  /* Ground recessed storefront core (y = 0.22..3.22) */
  glassCores.add(lwCx - 0.42, 1.72, lwCz - 0.44, lwW - 0.92, 3.00, lwD - 0.96);
  addMullionsLine(LEFT_X1 - 0.90, -4.4, LEFT_X1 - 0.90, WING_FRONT_Z - 0.92, 0.26, FLOOR_1_BOT + 0.02, 1.25, 1, 0);
  addMullionsLine(LEFT_X0 + 0.12, WING_FRONT_Z - 0.92, LEFT_X1 - 0.90, WING_FRONT_Z - 0.92, 0.26, FLOOR_1_BOT + 0.02, 1.22, 0, 1);

  /* Crisp square ground colonnade piers descending firmly from transfer fascia into piazza */
  [[LEFT_X1 - 0.21, WING_FRONT_Z - 0.21], [LEFT_X1 - 0.21, 2.75], [LEFT_X1 - 0.21, -0.25], [LEFT_X1 - 0.21, -3.25],
   [-9.65, WING_FRONT_Z - 0.21], [LEFT_X0 + 0.21, WING_FRONT_Z - 0.21],
   [LEFT_X0 + 0.21, 2.2], [LEFT_X0 + 0.21, -1.6], [LEFT_X0 + 0.21, -5.6]].forEach(([px, pz]) => {
    arcadePiers.add(px, (FLOOR_1_BOT + 0.08 + PIAZZA_TOP - 0.04) * 0.5, pz, 0.42, FLOOR_1_BOT - PIAZZA_TOP + 0.12, 0.42);
  });
  /* Warm recessed ground arcade ceiling soffit strips */
  soffitLights.add(LEFT_X1 - 0.48, FLOOR_1_BOT - 0.02, 0.6, 0.10, 0.03, 9.2);
  soffitLights.add(lwCx, FLOOR_1_BOT - 0.02, WING_FRONT_Z - 0.48, 3.8, 0.03, 0.10);

  /* Floor 1 projecting slab fascia + Floor 1 full barcode block */
  alumBoxes.add(lwCx, (FLOOR_1_BOT + FLOOR_1_TOP) * 0.5, lwCz, lwW + 0.14, FLOOR_1_TOP - FLOOR_1_BOT, lwD + 0.14);
  const lwFloor1 = new THREE.Mesh(createStoryBarcodeBox(lwW, FLOOR_2_BOT - FLOOR_1_TOP + 0.04, lwD, 6.4, 0.51, 0.925), ms.facadeMat);
  lwFloor1.position.set(lwCx, (FLOOR_1_TOP + FLOOR_2_BOT) * 0.5, lwCz);
  registerIf(helpers, lwFloor1);
  g.add(lwFloor1);

  /* Floor 1 dark charcoal bottom reveal lip */
  darkMetalBoxes.add(lwCx, FLOOR_1_TOP - 0.06, lwCz, lwW + 0.16, 0.09, lwD + 0.16);

  /* Floor 2 slab fascia (projects out to terrace edge!) + stepped-back Floor 2 block */
  darkMetalBoxes.add(lwCx, (FLOOR_2_BOT + FLOOR_2_TOP) * 0.5, lwCz, lwW + 0.14, FLOOR_2_TOP - FLOOR_2_BOT, lwD + 0.14);
  const lwStepBack = 1.25;
  const lwF2W = lwW - lwStepBack;
  const lwF2Cx = LEFT_X0 + lwF2W * 0.5;
  const lwFloor2 = new THREE.Mesh(createStoryBarcodeBox(lwF2W, ROOF_BOT - FLOOR_2_TOP + 0.04, lwD - 0.35, 6.4, 0.01, 0.425), ms.facadeMat);
  lwFloor2.position.set(lwF2Cx, (FLOOR_2_TOP + ROOF_BOT) * 0.5, lwCz - 0.175);
  registerIf(helpers, lwFloor2);
  g.add(lwFloor2);
  darkMetalBoxes.add(lwF2Cx, (ROOF_BOT + ROOF_TOP) * 0.5, lwCz - 0.175, lwF2W + 0.18, ROOF_TOP - ROOF_BOT, lwD - 0.18);
  const lwRoofCap = new THREE.Mesh(new THREE.BoxGeometry(lwF2W - 0.16, 0.06, lwD - 0.55), ms.gravelMat);
  lwRoofCap.position.set(lwF2Cx, ROOF_TOP + 0.02, lwCz - 0.175);
  lwRoofCap.receiveShadow = true;
  g.add(lwRoofCap);

  /* Left wing barcode 3D vertical satin-aluminum relief fins */
  addBarcodeFinsLine(LEFT_X1, -3.7, LEFT_X1, WING_FRONT_Z - 0.12, FLOOR_1_TOP, FLOOR_2_BOT, 1, 0, 1.05, 1);
  addBarcodeFinsLine(LEFT_X0 + 0.12, WING_FRONT_Z, LEFT_X1 - 0.12, WING_FRONT_Z, FLOOR_1_TOP, FLOOR_2_BOT, 0, 1, 1.02, 2);
  addBarcodeFinsLine(LEFT_X1 - lwStepBack, -3.7, LEFT_X1 - lwStepBack, WING_FRONT_Z - 0.42, FLOOR_2_TOP, ROOF_BOT, 1, 0, 1.08, 3);
  addBarcodeFinsLine(LEFT_X0 + 0.12, WING_FRONT_Z - 0.35, LEFT_X1 - lwStepBack - 0.1, WING_FRONT_Z - 0.35, FLOOR_2_TOP, ROOF_BOT, 0, 1, 1.04, 4);
  addBarcodeFinsLine(LEFT_X0, WING_BACK_Z + 0.15, LEFT_X0, WING_FRONT_Z - 0.15, FLOOR_1_TOP, FLOOR_2_BOT, -1, 0, 1.25, 0);

  /* Left wing stepped 2nd-floor terrace picket guardrail + full roofline parapet picket guardrail */
  addRailingRun(pickets, rails, LEFT_X1 - 0.11, -3.65, LEFT_X1 - 0.11, WING_FRONT_Z - 0.11, FLOOR_2_TOP - 0.02, 0.88, 0.19);
  addRailingRun(pickets, rails, LEFT_X1 - lwStepBack + 0.04, WING_FRONT_Z - 0.11, LEFT_X1 - 0.11, WING_FRONT_Z - 0.11, FLOOR_2_TOP - 0.02, 0.88, 0.19);
  addRailingRun(pickets, rails, LEFT_X1 - lwStepBack - 0.09, -3.75, LEFT_X1 - lwStepBack - 0.09, WING_FRONT_Z - 0.42, ROOF_TOP - 0.02, 0.84, 0.19);
  addRailingRun(pickets, rails, LEFT_X0 + 0.09, WING_FRONT_Z - 0.42, LEFT_X1 - lwStepBack - 0.09, WING_FRONT_Z - 0.42, ROOF_TOP - 0.02, 0.84, 0.19);
  addRailingRun(pickets, rails, LEFT_X0 + 0.09, WING_BACK_Z + 0.15, LEFT_X0 + 0.09, WING_FRONT_Z - 0.42, ROOF_TOP - 0.02, 0.84, 0.22);

  /* Subtle rooftop mechanical condenser screen peeking above left wing (photo A detail) */
  const lwMech = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.92, 3.0), ms.stoneMat);
  lwMech.position.set(-10.4, ROOF_TOP + 0.44, -0.6);
  registerIf(helpers, lwMech);
  g.add(lwMech);

  /* ==================== 4. REAR CONNECTING CURVED BARCODE WING ==================== */
  /* Solid rear structural spine connecting Left and Right wings continuously */
  const rearSpanW = RIGHT_X1 - LEFT_X0;
  /* Inset X by 0.03m per side & Y/Z offsets so zero coplanar Z-fighting occurs against Left/Right wings */
  glassCores.add(0, (FLOOR_1_BOT + PIAZZA_TOP) * 0.5, REAR_BACK_Z + 2.46, rearSpanW - 0.06, FLOOR_1_BOT - PIAZZA_TOP, 4.86);
  const rearBackSolid = new THREE.Mesh(createMeterUVBox(rearSpanW - 0.06, ROOF_BOT - FLOOR_1_TOP - 0.06, 4.86, 6.4, 5.20), ms.facadeMat);
  rearBackSolid.position.set(0, (ROOF_BOT + FLOOR_1_TOP) * 0.5, REAR_BACK_Z + 2.46);
  registerIf(helpers, rearBackSolid);
  g.add(rearBackSolid);
  darkMetalBoxes.add(0, (FLOOR_1_BOT + FLOOR_1_TOP) * 0.5, REAR_BACK_Z + 1.87, rearSpanW + 0.08, FLOOR_1_TOP - FLOOR_1_BOT - 0.06, 3.74);
  darkMetalBoxes.add(0, (FLOOR_2_BOT + FLOOR_2_TOP) * 0.5, REAR_BACK_Z + 1.87, rearSpanW + 0.08, FLOOR_2_TOP - FLOOR_2_BOT - 0.06, 3.74);
  darkMetalBoxes.add(0, (ROOF_BOT + ROOF_TOP) * 0.5, REAR_BACK_Z + 1.87, rearSpanW + 0.08, ROOF_TOP - ROOF_BOT - 0.06, 3.74);

  /* Sweeping concave left & right courtyard barcode bays flanking the central core tower */
  [
    { x0: LEFT_X1 - 0.15, x1: -CORE_HALF_W + 0.15, side: -1 },
    { x0: CORE_HALF_W - 0.15, x1: RIGHT_X0 + 0.15, side: 1 },
  ].forEach(({ x0, x1, side }) => {
    /* Recessed curved ground glazing wall */
    const glStrip = new THREE.Mesh(
      createCurvedWallStripGeo(x0, x1, PIAZZA_TOP - 0.04, FLOOR_1_BOT + 0.04, 0.90, 5.8, 0, 1, 10),
      ms.storefrontGlassMat
    );
    g.add(glStrip);

    /* Curved solid floor slabs (inset 0.015m top/bottom vs wings & spine to prevent coplanar Z-fighting) */
    [
      [FLOOR_1_BOT + 0.015, FLOOR_1_TOP - FLOOR_1_BOT - 0.03, ms.darkMetalMat],
      [FLOOR_2_BOT + 0.015, FLOOR_2_TOP - FLOOR_2_BOT - 0.03, ms.darkMetalMat],
      [ROOF_BOT + 0.015, ROOF_TOP - ROOF_BOT - 0.03, ms.darkMetalMat],
    ].forEach(([yBase, th, mat]) => {
      const slab = new THREE.Mesh(createCurvedBaySlabGeo(x0, x1, REAR_BACK_Z + 2.8, th, 12), mat);
      slab.position.y = yBase;
      registerIf(helpers, slab);
      g.add(slab);
    });

    /* Curved barcode facade skins — distinct bottom & top barcode stories from textures.js */
    const f1Wall = new THREE.Mesh(createCurvedWallStripGeo(x0, x1, FLOOR_1_TOP - 0.02, FLOOR_2_BOT + 0.02, 0.02, 6.2, 0.51, 0.925, 12), ms.facadeMat);
    const f2Wall = new THREE.Mesh(createCurvedWallStripGeo(x0, x1, FLOOR_2_TOP - 0.02, ROOF_BOT + 0.02, 0.02, 6.2, 0.01, 0.425, 12), ms.facadeMat);
    registerIf(helpers, f1Wall);
    registerIf(helpers, f2Wall);
    g.add(f1Wall, f2Wall);

    /* Ground colonnade arcade piers + mullions + soffit strip + curved fins + rooftop railing */
    const baySamples = 4;
    for (let i = 1; i < baySamples; i++) {
      const tx = x0 + (x1 - x0) * (i / baySamples);
      const tz = sampleConcaveRearZ(tx) - 0.22;
      arcadePiers.add(tx, (FLOOR_1_BOT + PIAZZA_TOP) * 0.5, tz, 0.40, FLOOR_1_BOT - PIAZZA_TOP + 0.10, 0.40);
    }
    const segs = 5;
    for (let i = 0; i < segs; i++) {
      const sx0 = x0 + (x1 - x0) * (i / segs);
      const sx1 = x0 + (x1 - x0) * ((i + 1) / segs);
      const sz0 = sampleConcaveRearZ(sx0);
      const sz1 = sampleConcaveRearZ(sx1);
      const mx = (sx0 + sx1) * 0.5;
      const nrm = sampleConcaveRearNormal(mx);

      /* Recessed ground mullions */
      addMullionsLine(sx0, sz0 - 0.88, sx1, sz1 - 0.88, 0.26, FLOOR_1_BOT + 0.02, 1.0, nrm.nx, nrm.nz);
      /* Warm ground soffit strip */
      soffitLights.add(mx + nrm.nx * -0.45, FLOOR_1_BOT - 0.02, (sz0 + sz1) * 0.5 - 0.45, Math.hypot(sx1 - sx0, sz1 - sz0) * 0.9, 0.03, 0.08, 0, nrm.yaw, 0);
      /* Protruding vertical satin-aluminum fins following curved normals */
      [FLOOR_1_TOP, FLOOR_2_TOP].forEach((yb, fIdx) => {
        const fh = (fIdx === 0 ? FLOOR_2_BOT : ROOF_BOT) - yb;
        fins.add(
          mx + nrm.nx * 0.06,
          yb + fh * 0.5,
          (sz0 + sz1) * 0.5 + nrm.nz * 0.06,
          (i + fIdx + side + 10) % 2 === 0 ? 0.13 : 0.08,
          fh,
          0.14,
          0,
          nrm.yaw,
          0
        );
      });
      /* Continuous rooftop parapet dark metal vertical-picket guardrail */
      addRailingRun(pickets, rails, sx0, sz0 - 0.11, sx1, sz1 - 0.11, ROOF_TOP - 0.02, 0.84, 0.19);
    }
  });

  /* Subtle tilted awning window sashes inspired by photo A & B (instanced -> 1 draw call) */
  [
    { x: -7.17, y: 4.55, z: 2.0, ry: Math.PI * 0.5 },
    { x: -7.17, y: 7.35, z: -0.6, ry: Math.PI * 0.5 },
    { x: -4.95, y: 4.55, z: sampleConcaveRearZ(-4.95) + 0.04, ry: 0.12 },
    { x: 4.75, y: 4.55, z: sampleConcaveRearZ(4.75) + 0.04, ry: -0.12 },
  ].forEach((aw) => {
    awningBoxes.add(aw.x, aw.y, aw.z, 0.68, 1.38, 0.04, -0.22, aw.ry, 0);
  });

  /* Rear parapet guardrail along back face for 360° polish */
  addRailingRun(pickets, rails, LEFT_X0 + 0.1, REAR_BACK_Z + 0.12, RIGHT_X1 - 0.1, REAR_BACK_Z + 0.12, ROOF_TOP - 0.02, 0.84, 0.28);

  /* ==================== 5. RIGHT OPEN-LOGGIA OFFICE WING ==================== */
  const rwW = RIGHT_X1 - RIGHT_X0; /* 5.0m */
  const rwD = WING_FRONT_Z + 0.2 - WING_BACK_Z; /* 12.4m */
  const rwCx = (RIGHT_X0 + RIGHT_X1) * 0.5; /* 9.7 */
  const rwCz = (WING_FRONT_Z + 0.2 + WING_BACK_Z) * 0.5; /* -0.4 */

  /* Deeply recessed inner dark-glazed office core creating open shaded loggias */
  glassCores.add(rwCx + 0.72, (ROOF_BOT + PIAZZA_TOP) * 0.5, rwCz - 0.90, rwW - 1.95, ROOF_BOT - PIAZZA_TOP + 0.08, rwD - 2.3);

  /* Mullions on recessed office core across all 3 levels */
  [PIAZZA_TOP, FLOOR_1_TOP, FLOOR_2_TOP].forEach((yb, idx) => {
    const yt = idx === 0 ? FLOOR_1_BOT : idx === 1 ? FLOOR_2_BOT : ROOF_BOT;
    addMullionsLine(RIGHT_X0 + 1.66, -4.4, RIGHT_X0 + 1.66, WING_FRONT_Z - 1.85, yb, yt, 1.35, -1, 0);
    addMullionsLine(RIGHT_X0 + 1.68, WING_FRONT_Z - 1.85, RIGHT_X1 - 0.35, WING_FRONT_Z - 1.85, yb, yt, 1.25, 0, 1);
  });

  /* Thick projecting charcoal horizontal gallery slabs & crisp light-grey underside soffits */
  [
    [FLOOR_1_BOT, FLOOR_1_TOP],
    [FLOOR_2_BOT, FLOOR_2_TOP],
    [ROOF_BOT, ROOF_TOP],
  ].forEach(([yb, yt]) => {
    darkMetalBoxes.add(rwCx, (yb + yt) * 0.5, rwCz, rwW + 0.16, yt - yb, rwD + 0.16);
    alumBoxes.add(rwCx, yb - 0.01, rwCz, rwW + 0.04, 0.04, rwD + 0.04);

    /* Warm recessed gallery soffit LED strips tucked under overhangs */
    soffitLights.add(RIGHT_X0 + 0.85, yb - 0.035, 0.3, 0.10, 0.03, 9.8);
    soffitLights.add(rwCx, yb - 0.035, WING_FRONT_Z - 0.72, 3.8, 0.03, 0.10);
  });

  const rwRoofCap = new THREE.Mesh(new THREE.BoxGeometry(rwW - 0.2, 0.06, rwD - 0.2), ms.gravelMat);
  rwRoofCap.position.set(rwCx, ROOF_TOP + 0.02, rwCz);
  rwRoofCap.receiveShadow = true;
  g.add(rwRoofCap);

  /* Crisp square light-grey monumental structural columns descending straight into piazza */
  const colH = ROOF_TOP - PIAZZA_TOP + 0.02;
  const colY = PIAZZA_TOP - 0.04 + colH * 0.5;
  [
    [RIGHT_X0 + 0.23, WING_FRONT_Z - 0.03],
    [RIGHT_X0 + 0.23, 2.55],
    [RIGHT_X0 + 0.23, -0.55],
    [RIGHT_X0 + 0.23, -3.65],
    [9.72, WING_FRONT_Z - 0.03],
    [RIGHT_X1 - 0.23, WING_FRONT_Z - 0.03],
    [RIGHT_X1 - 0.23, 2.55],
    [RIGHT_X1 - 0.23, -0.55],
    [RIGHT_X1 - 0.23, -3.65],
  ].forEach(([cx, cz]) => {
    loggiaCols.add(cx, colY, cz, 0.46, colH, 0.46);
  });

  /* Continuous dark vertical-picket guardrails on Floor 1, Floor 2 loggia decks AND Roof parapet */
  [FLOOR_1_TOP - 0.02, FLOOR_2_TOP - 0.02, ROOF_TOP - 0.02].forEach((gy) => {
    addRailingRun(pickets, rails, RIGHT_X0 + 0.12, -3.72, RIGHT_X0 + 0.12, WING_FRONT_Z + 0.10, gy, 0.86, 0.19);
    addRailingRun(pickets, rails, RIGHT_X0 + 0.12, WING_FRONT_Z + 0.10, RIGHT_X1 - 0.12, WING_FRONT_Z + 0.10, gy, 0.86, 0.19);
    addRailingRun(pickets, rails, RIGHT_X1 - 0.12, WING_BACK_Z + 0.14, RIGHT_X1 - 0.12, WING_FRONT_Z + 0.10, gy, 0.86, 0.22);
  });

  /* Right wing rooftop stair bulkhead (photo B detail) */
  alumBoxes.add(10.5, ROOF_TOP + 0.54, -1.6, 2.3, 1.15, 2.9);

  /* ==================== 6. CENTRAL TALL STAGGERED-PANEL CORE TOWER ==================== */
  const coreW = CORE_HALF_W * 2; /* 4.9m */
  const coreD = CORE_FRONT_Z - CORE_BACK_Z; /* 7.4m */
  const coreCz = (CORE_FRONT_Z + CORE_BACK_Z) * 0.5; /* -3.9 */
  const coreH = CORE_TOP - (PIAZZA_TOP - 0.06); /* 12.23m */

  const coreTower = new THREE.Mesh(createMeterUVBox(coreW, coreH, coreD, 4.9, 6.2), ms.coreMat);
  coreTower.position.set(0, PIAZZA_TOP - 0.06 + coreH * 0.5, coreCz);
  registerIf(helpers, coreTower);
  g.add(coreTower);

  /* Physical 3D dark horizontal recessed joint reveal bands wrapping all 4 faces */
  [3.38, 6.14, 8.92, 11.42].forEach((jy) => {
    darkMetalBoxes.add(0, jy, coreCz, coreW + 0.06, 0.07, coreD + 0.06);
  });
  darkMetalBoxes.add(0, CORE_TOP - 0.04, coreCz, coreW + 0.14, 0.24, coreD + 0.14);

  /* Real protruding staggered multi-tone composite relief panels (setColorAt -> 1 draw call!) */
  const panelTones = [0xd4d7dc, 0xbec2c8, 0xa8aeb6, 0xc9c6bf];
  const rows = [
    { y0: 5.18, y1: 6.08 },
    { y0: 6.20, y1: 8.86 },
    { y0: 8.98, y1: 11.36 },
    { y0: 11.48, y1: 12.28 },
  ];
  rows.forEach((row, rIdx) => {
    let px = -CORE_HALF_W + 0.08;
    let cIdx = 0;
    while (px < CORE_HALF_W - 0.15) {
      const pw = 0.42 + ((cIdx * 5 + rIdx * 3) % 4) * 0.22;
      const wFit = Math.min(pw, CORE_HALF_W - 0.06 - px);
      if (wFit > 0.20) {
        const tone = panelTones[(cIdx + rIdx * 2) % panelTones.length];
        reliefPanels.add(px + wFit * 0.5, (row.y0 + row.y1) * 0.5, CORE_FRONT_Z + 0.032, wFit - 0.03, row.y1 - row.y0 - 0.02, 0.055, 0, 0, 0, tone);
      }
      px += pw + 0.04;
      cIdx++;
    }
  });
  /* Side relief accents for crisp oblique grazing light */
  [-CORE_HALF_W - 0.025, CORE_HALF_W + 0.025].forEach((sx, sIdx) => {
    [7.5, 10.1].forEach((py, pIdx) => {
      reliefPanels.add(sx, py, -1.6 - pIdx * 1.4, 0.05, 2.25, 1.15, 0, 0, 0, panelTones[(sIdx + pIdx) % panelTones.length]);
    });
  });

  /* Deep recessed dark-bronze entrance gateway portal (y = 0.24..3.48) */
  const portalRecess = new THREE.Mesh(new THREE.BoxGeometry(2.74, 3.24, 0.96), ms.bronzeMat);
  portalRecess.position.set(0, 1.86, CORE_FRONT_Z - 0.14);
  glassCores.add(0, 1.79, CORE_FRONT_Z - 0.48, 2.38, 2.98, 0.08);
  const lobbyGlow = new THREE.Mesh(new THREE.BoxGeometry(2.26, 2.38, 0.04), ms.warmGlowMat);
  lobbyGlow.position.set(0, 1.60, CORE_FRONT_Z - 0.56);
  basaltBoxes.add(0, PIAZZA_TOP + 0.005, CORE_FRONT_Z + 0.45, 3.2, 0.09, 1.45);
  registerIf(helpers, portalRecess);
  g.add(portalRecess, lobbyGlow);

  /* Door framing mullions & satin vertical pull handles */
  mullions.add(0, 1.78, CORE_FRONT_Z - 0.42, 0.06, 2.96, 0.08);
  mullions.add(-0.62, 1.78, CORE_FRONT_Z - 0.42, 0.05, 2.96, 0.08);
  mullions.add(0.62, 1.78, CORE_FRONT_Z - 0.42, 0.05, 2.96, 0.08);
  mullions.add(0, 2.48, CORE_FRONT_Z - 0.42, 2.38, 0.06, 0.08);
  [-0.14, 0.14].forEach((hx) => {
    alumBoxes.add(hx, 1.32, CORE_FRONT_Z - 0.36, 0.036, 0.72, 0.036);
  });

  /* Twin dark-granite slotted security piers flanking entrance apron (photo B!) */
  [-2.02, 2.02].forEach((px) => {
    basaltBoxes.add(px, PIAZZA_TOP - 0.04 + 1.24, 1.48, 0.76, 2.48, 0.76); /* z = -180.52 */
    alumBoxes.add(px, PIAZZA_TOP + 2.48, 1.48, 0.82, 0.08, 0.82);
    /* Crisp staggered vertical slot reveals matching photo B security piers */
    [[-0.22, 1.05, 0.62], [0.02, 1.62, 0.86], [0.22, 1.24, 0.56], [-0.08, 0.68, 0.38]].forEach(([ox, sy, sh]) => {
      alumBoxes.add(px + ox, PIAZZA_TOP + sy, 1.87, 0.055, sh, 0.03);
    });
  });

  /* Deep cantilevered charcoal entrance canopy — physically braced with tension rods & side cheeks */
  darkMetalBoxes.add(0, 3.66, CORE_FRONT_Z + 1.12, 4.24, 0.30, 2.42);
  alumBoxes.add(0, 3.82, CORE_FRONT_Z + 1.12, 4.30, 0.06, 2.48);
  soffitLights.add(0, 3.495, CORE_FRONT_Z + 1.35, 3.1, 0.03, 0.14);

  [-1.68, 1.68].forEach((tx) => {
    /* Diagonal steel tension rods anchored cleanly into core tower wall */
    addCylinderBetween(
      g,
      new THREE.Vector3(tx, 3.80, CORE_FRONT_Z + 1.88),
      new THREE.Vector3(tx, 5.28, CORE_FRONT_Z + 0.02),
      0.028,
      0.028,
      ms.steelMat,
      8
    );
    /* Wall clevis anchor plate */
    steelBoxes.add(tx, 5.28, CORE_FRONT_Z + 0.04, 0.18, 0.22, 0.08);
    /* Structural rear side bracket cheeks descending into portal jambs */
    darkMetalBoxes.add(tx, 3.30, CORE_FRONT_Z + 0.45, 0.10, 0.54, 1.05);
  });

  /* Crisp matte "BUREAU 58" architectural plaque (exact 1024x384 = 2.667:1 ratio) */
  darkMetalBoxes.add(0, 4.54, CORE_FRONT_Z + 0.05, 2.70, 1.10, 0.08);
  const plaqueFace = new THREE.Mesh(new THREE.PlaneGeometry(2.56, 0.96), ms.plaqueMat);
  plaqueFace.position.set(0, 4.54, CORE_FRONT_Z + 0.095);
  g.add(plaqueFace);

  /* Rooftop louvered mechanical screen & satellite dishes (photo B details) */
  darkMetalBoxes.add(-0.55, CORE_TOP + 0.50, -4.6, 3.2, 1.08, 2.4);
  for (let ly = 0.22; ly <= 0.88; ly += 0.22) {
    alumBoxes.add(-0.55, CORE_TOP + ly, -3.39, 3.26, 0.04, 0.08);
  }

  [[-1.55, -1.65], [-0.55, -1.45]].forEach(([dx, dz]) => {
    const tripod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.16, 0.42, 6), ms.steelMat);
    tripod.position.set(dx, CORE_TOP + 0.19, dz);
    const sat = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.06, 0.18, 16), ms.dishMat);
    sat.position.set(dx, CORE_TOP + 0.56, dz + 0.08);
    sat.rotation.x = 0.92;
    sat.rotation.z = -0.2;
    g.add(tripod, sat);
  });

  /* 4-leg tapered steel lattice telecom mast + microwave drum dish (y = 12.38..17.05) */
  const mastX = 1.20;
  const mastZ = -4.25;
  const mastPad = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.28, 1.56), ms.concreteMat);
  mastPad.position.set(mastX, CORE_TOP + 0.07, mastZ); /* bottom 12.38 embedded into core roof */
  registerIf(helpers, mastPad);
  g.add(mastPad);

  const mBaseY = CORE_TOP + 0.21;
  const mTopY = CORE_TOP + 3.74; /* 16.19 */
  const bOff = 0.52;
  const tOff = 0.15;
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const legPos = (tierT, sx, sz) => {
    const off = bOff + (tOff - bOff) * tierT;
    return new THREE.Vector3(mastX + sx * off, mBaseY + (mTopY - mBaseY) * tierT, mastZ + sz * off);
  };

  /* Horizontal tie-rings + X-cross lattice bracing struts (instanced) */
  const tierTs = [0.22, 0.45, 0.68, 0.90, 1.0];
  let prevT = 0;
  const tmpDir = new THREE.Vector3();
  const addStrut = (a, b, thick = 0.022) => {
    tmpDir.subVectors(b, a);
    const len = tmpDir.length();
    const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tmpDir.normalize());
    const e = new THREE.Euler().setFromQuaternion(q);
    mastStruts.add(mid.x, mid.y, mid.z, thick, len, thick, e.x, e.y, e.z);
  };
  corners.forEach(([sx, sz]) => {
    const p0 = legPos(0, sx, sz);
    const p1 = legPos(1, sx, sz);
    addStrut(p0, p1, 0.072);
    darkMetalBoxes.add(p0.x, mBaseY + 0.01, p0.z, 0.18, 0.06, 0.18);
  });
  tierTs.forEach((t) => {
    for (let i = 0; i < 4; i++) {
      const c0 = corners[i];
      const c1 = corners[(i + 1) % 4];
      const a0 = legPos(prevT, c0[0], c0[1]);
      const a1 = legPos(prevT, c1[0], c1[1]);
      const b0 = legPos(t, c0[0], c0[1]);
      const b1 = legPos(t, c1[0], c1[1]);
      addStrut(b0, b1, 0.026);
      addStrut(a0, b1, 0.018);
      addStrut(a1, b0, 0.018);
    }
    prevT = t;
  });

  /* Central finial mast + microwave drum dish + subtle aviation beacon tip */
  const mastPole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.044, 1.25, 8), ms.steelMat);
  mastPole.position.set(mastX, mTopY + 0.44, mastZ);
  steelBoxes.add(mastX, mTopY - 0.56, mastZ + 0.24, 0.08, 0.08, 0.42);
  const mwDish = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.14, 20), ms.dishMat);
  mwDish.position.set(mastX, mTopY - 0.56, mastZ + 0.44);
  mwDish.rotation.x = Math.PI * 0.5;
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), ms.beaconMat);
  beacon.position.set(mastX, mTopY + 1.08, mastZ);
  g.add(mastPole, mwDish, beacon);

  /* ==================== 7. 6 SIGNATURE Y-FORK SAUCER LAMP STANDARDS ==================== */
  const lampCoords = [
    [-9.2, 10.2], [9.2, 10.2],     /* outer courtyard entry pair */
    [-5.6, 5.8],  [5.6, 5.8],      /* mid courtyard framing pair */
    [-4.8, -0.6], [4.8, -0.6],     /* inner plaza pair flanking core tower */
  ];
  const flangeGeo = new THREE.CylinderGeometry(0.22, 0.25, 0.07, 12);
  const mastGeo = new THREE.CylinderGeometry(0.065, 0.102, 4.35, 10);
  const forkGeo = new THREE.CylinderGeometry(0.032, 0.042, 0.72, 8);
  const saucerGeo = new THREE.CylinderGeometry(0.64, 0.44, 0.09, 24);
  const diffuserGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.025, 18);

  const lFlangeInst = new THREE.InstancedMesh(flangeGeo, ms.basaltMat, lampCoords.length);
  const lMastInst = new THREE.InstancedMesh(mastGeo, ms.darkMetalMat, lampCoords.length);
  const lForkInst = new THREE.InstancedMesh(forkGeo, ms.darkMetalMat, lampCoords.length * 2);
  const lSaucerInst = new THREE.InstancedMesh(saucerGeo, ms.alumMat, lampCoords.length);
  const lGlowInst = new THREE.InstancedMesh(diffuserGeo, ms.warmGlowMat, lampCoords.length);

  const dummy = createDummy();
  lampCoords.forEach(([lx, lz], i) => {
    const baseY = PIAZZA_TOP - 0.02;
    dummy.position.set(lx, baseY + 0.035, lz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    lFlangeInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(lx, baseY + 0.04 + 2.175, lz);
    dummy.updateMatrix();
    lMastInst.setMatrixAt(i, dummy.matrix);

    /* Twin angled V-fork arms (±28° outward) welded from collar straight into saucer rim */
    [-1, 1].forEach((s, fIdx) => {
      dummy.position.set(lx + s * 0.16, baseY + 4.46, lz);
      dummy.rotation.set(0, 0, -s * 0.49); /* ~28 deg */
      dummy.updateMatrix();
      lForkInst.setMatrixAt(i * 2 + fIdx, dummy.matrix);
    });

    dummy.position.set(lx, baseY + 4.78, lz);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    lSaucerInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(lx, baseY + 4.725, lz);
    dummy.updateMatrix();
    lGlowInst.setMatrixAt(i, dummy.matrix);
  });

  [lFlangeInst, lMastInst, lForkInst, lSaucerInst, lGlowInst].forEach((inst) => {
    inst.instanceMatrix.needsUpdate = true;
    inst.computeBoundingSphere();
  });
  registerIf(helpers, lMastInst);
  registerIf(helpers, lSaucerInst);
  g.add(lFlangeInst, lMastInst, lForkInst, lSaucerInst, lGlowInst);

  /* ==================== 8. COURTYARD BENCHES, BINS, HEDGES & FLANKING PALMS ==================== */
  const benchDefs = [
    { x: -6.35, z: 2.2, ry: Math.PI * 0.5 },
    { x: 6.35, z: 2.2, ry: Math.PI * 0.5 },
    { x: -10.35, z: 7.45, ry: 0 },
    { x: 10.35, z: 7.45, ry: 0 },
  ];
  benchDefs.forEach(({ x, z, ry }) => {
    const cos = Math.cos(ry);
    const sin = Math.sin(ry);
    /* Two solid basalt monolith end legs seated at y = 0.24..0.68 */
    [-0.78, 0.78].forEach((off) => {
      benchBases.add(x + off * cos, PIAZZA_TOP + 0.19, z - off * sin, 0.18, 0.44, 0.54, 0, ry, 0);
    });
    /* 4 slatted warm timber seat planks bolted across the basalt legs */
    [-0.18, -0.06, 0.06, 0.18].forEach((soff) => {
      benchSlats.add(x + soff * sin, PIAZZA_TOP + 0.43, z + soff * cos, 1.88, 0.055, 0.10, 0, ry, 0);
    });
  });

  /* Twin sleek dark-bronze courtyard litter bins (photo A right foreground prop) */
  [[-9.5, 8.6], [9.5, 8.6]].forEach(([bx, bz]) => {
    const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.88, 16), ms.bronzeMat);
    bin.position.set(bx, PIAZZA_TOP + 0.42, bz);
    const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.25, 0.10, 16), ms.darkMetalMat);
    hood.position.set(bx, PIAZZA_TOP + 0.88, bz);
    registerIf(helpers, bin);
    g.add(bin, hood);
  });

  /* Clipped dark-boxwood border hedges in basalt planter strips along outer flanks */
  const hedgeBoxes = createBoxCollector();
  [-13.05, 13.05].forEach((hx) => {
    basaltBoxes.add(hx, PIAZZA_TOP + 0.11, 1.0, 1.06, 0.30, 15.2);
    hedgeBoxes.add(hx, PIAZZA_TOP + 0.52, 1.0, 0.84, 0.58, 14.8);
  });

  /* Rear flank palm beds strictly behind building corners (sightline clear!) */
  if (typeof helpers.addPalmTree === 'function') {
    [-13.0, 13.0].forEach((px) => {
      basaltBoxes.add(px, PIAZZA_TOP + 0.13, -8.4, 1.25, 0.34, 1.25);
      soilBoxes.add(px, PIAZZA_TOP + 0.29, -8.4, 1.02, 0.06, 1.02);
      helpers.addPalmTree(g, px, -8.4, 0.86, PIAZZA_TOP + 0.26);
    });
  }

  /* ==================== 9. FINALIZE ALL INSTANCED BATCHES ==================== */
  fins.build(g, ms.alumMat, { castShadow: true, receiveShadow: true, helpers });
  mullions.build(g, ms.bronzeMat, { castShadow: false, receiveShadow: true });
  pickets.build(g, ms.darkMetalMat, { castShadow: true, receiveShadow: true, helpers });
  rails.build(g, ms.darkMetalMat, { castShadow: true, receiveShadow: true, helpers });
  reliefPanels.build(g, ms.reliefPanelMat, { castShadow: true, receiveShadow: true, helpers, useColors: true });
  mastStruts.build(g, ms.steelMat, { castShadow: true, receiveShadow: false, helpers });
  benchBases.build(g, ms.basaltMat, { castShadow: true, receiveShadow: true, helpers });
  benchSlats.build(g, ms.timberMat, { castShadow: true, receiveShadow: true, helpers });
  loggiaCols.build(g, ms.alumMat, { castShadow: true, receiveShadow: true, helpers });
  arcadePiers.build(g, ms.alumMat, { castShadow: true, receiveShadow: true, helpers });
  soffitLights.build(g, ms.warmGlowMat, { castShadow: false, receiveShadow: false });
  basaltBoxes.build(g, ms.basaltMat, { castShadow: true, receiveShadow: true, helpers });
  darkMetalBoxes.build(g, ms.darkMetalMat, { castShadow: true, receiveShadow: true, helpers });
  alumBoxes.build(g, ms.alumMat, { castShadow: true, receiveShadow: true, helpers });
  steelBoxes.build(g, ms.steelMat, { castShadow: true, receiveShadow: false, helpers });
  soilBoxes.build(g, ms.soilMat, { castShadow: false, receiveShadow: true });
  awningBoxes.build(g, ms.awningGlassMat, { castShadow: true, receiveShadow: false });
  glassCores.build(g, ms.storefrontGlassMat, { castShadow: true, receiveShadow: true, helpers });
  hedgeBoxes.build(g, ms.foliageMat, { castShadow: true, receiveShadow: true, helpers });

  wing.add(g);
  return g;
}
